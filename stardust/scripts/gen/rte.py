"""Shopify rich text → DA default content (verbatim text; markup reduced to the authorable set)."""
import re
from bs4 import BeautifulSoup, NavigableString, Comment
from common import media, link, esc, block

KEEP = {'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'u', 'a', 'br',
        'img', 'table', 'tr', 'td', 'th', 'thead', 'tbody'}
RENAME = {'b': 'strong', 'i': 'em'}


def clean(html, scope, keep_center=False):
    """Return (html, stats). Tables become a `table` block; div wrappers are unwrapped."""
    soup = BeautifulSoup(html, 'html.parser')
    for t in soup.find_all(['script', 'style', 'meta', 'noscript', 'svg', 'iframe', 'form', 'input']):
        t.decompose()
    for c in soup.find_all(string=lambda s: isinstance(s, Comment)):
        c.extract()
    centered = 0
    paras = 0
    for t in list(soup.find_all(True)):
        if t.name in RENAME:
            t.name = RENAME[t.name]
        if t.name == 'p':
            paras += 1
            style = (t.get('style') or '') + ' ' + (t.get('align') or '')
            if 'center' in style:
                centered += 1
        if t.name == 'img':
            src = t.get('src') or ''
            alt = t.get('alt') or ''
            t.attrs = {'src': media(src, scope), 'alt': alt}
            continue
        if t.name == 'a':
            href = link(t.get('href'))
            t.attrs = {'href': href} if href else {}
            continue
        if t.name not in KEEP:
            t.unwrap()
            continue
        t.attrs = {}
    # images must not sit inside inline wrappers like <em>; lift them into their own <p>
    for img in soup.find_all('img'):
        if img.parent and img.parent.name in ('em', 'strong', 'u'):
            img.parent.unwrap()
        if img.parent is None or img.parent.name not in ('p', 'td', 'th', 'li', 'a'):
            p = soup.new_tag('p')
            img.wrap(p)
    # tables → table block rows
    for table in soup.find_all('table'):
        rows = []
        for tr in table.find_all('tr'):
            rows.append([''.join(str(x) for x in cell.contents).strip() for cell in tr.find_all(['td', 'th'])])
        repl = BeautifulSoup(block('table', rows), 'html.parser')
        table.replace_with(repl)
    # bare <br> between blocks: fold into the start of the next paragraph (keeps the extra line)
    trailing = 0
    for br in list(soup.find_all('br', recursive=False)):
        nxt = br.find_next_sibling()
        if nxt is not None and nxt.name == 'p':
            # the pipeline strips a leading <br>; a zero-width space before it keeps the line
            nxt.insert(0, br.extract())
            nxt.insert(0, '\u200b')
        else:
            br.extract()
            trailing += 1
    if trailing:
        # a run of line breaks closing the text: one paragraph holding the same number of lines
        tail = BeautifulSoup('<p>' + '&#8203;<br>' * (trailing - 1) + '&#8203;</p>', 'html.parser')
        soup.append(tail)
    # stray top-level text → paragraphs
    for node in list(soup.contents):
        if isinstance(node, NavigableString) and node.strip():
            p = soup.new_tag('p')
            node.wrap(p)
    out = str(soup).replace('\xa0', '&nbsp;').replace('\u200b', '&#8203;')
    # the delivery pipeline drops whitespace-only paragraphs; a zero-width space keeps the author's
    # blank line (one line box, as on the source)
    out = re.sub(r'<p>(?:\s|&nbsp;)*</p>', '<p>&#8203;</p>', out)
    out = re.sub(r'[ \t\r\n]+', ' ', out)
    out = re.sub(r'>\s+<', '><', out).strip()
    return out, {'paras': paras, 'centered': centered}
