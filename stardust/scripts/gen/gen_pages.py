"""Static and form pages (/pages/*): page body (rich text) + the shared FAQ fragment."""
import re
import json
from bs4 import BeautifulSoup
from common import block, section_meta, page, write, page_meta, esc, link, media, save_manifest
from rte import clean

STATIC = ['pages-about-us', 'pages-cafe', 'pages-contact', 'pages-faq', 'pages-good-coffee-companions',
          'pages-privacy', 'pages-wholesale', 'pages-careers']


def page_body(slug):
    h = open(f'stardust/current/pages/{slug}.html').read()
    i = h.find('<div class="content page')
    j = h.find('<div class="content faq')
    m = re.search(r'<div class="rte">(.*)', h[i:j], re.S)
    raw = m.group(1) if m else ''
    soup = BeautifulSoup(raw, 'html.parser')
    pieces = []  # (kind, html)
    styles = set()
    # two-column helpers → columns block; hubspot → widget link; iframes → embed block
    for div in soup.find_all('div', class_='two-column'):
        cols = []
        for col in div.find_all('div', recursive=False):
            c, _ = clean(str(col), slug)
            cols.append(c)
        if any(re.sub(r'<[^>]+>', '', c).strip() or '<img' in c for c in cols):
            div.replace_with(BeautifulSoup(f'<!--BLOCK:{len(pieces)}-->', 'html.parser'))
            pieces.append(block('columns two-column', [cols]))
        else:
            div.decompose()
    for div in soup.find_all('div', class_='hbspt-form'):
        div.replace_with(BeautifulSoup(f'<!--BLOCK:{len(pieces)}-->', 'html.parser'))
        pieces.append('<p><a href="/widgets/hubspot-form?region=na1&amp;portal=39763236&amp;form=fb8bec93-aeaf-43b5-8e98-0011dc542e22">HubSpot form: wholesale inquiry</a></p>')
    for fr in soup.find_all('iframe'):
        src = fr.get('src', '').replace('&amp;', '&')
        fr.replace_with(BeautifulSoup(f'<!--BLOCK:{len(pieces)}-->', 'html.parser'))
        pieces.append(block('embed', [[f'<a href="{esc(src)}">{esc(src)}</a>']]))
    for div in soup.find_all('div', class_='multi-column'):
        styles.add('multi-column')
        div.unwrap()
    for div in soup.find_all('div', class_='center-col'):
        styles.add('center-col')
        div.unwrap()
    body, st = clean(str(soup).replace('<!--BLOCK:', '[[BLOCK:').replace('-->', ']]'), slug)
    body = re.sub(r'\[\[BLOCK:(\d+)\]\]', lambda mm: '</p>' * 0 + '\n' + pieces[int(mm.group(1))] + '\n', body)
    body = re.sub(r'<p>\s*(\n<div class=)', r'\1', body)
    body = re.sub(r'(</div>\n)\s*</p>', r'\1', body)
    if st['paras'] and st['centered'] * 2 >= st['paras']:
        styles.add('centered')
    return body, styles


def faq_fragment():
    items = json.load(open('stardust/replica/capture/pages-about-us/faq.json'))
    rows = []
    for t, r in items:
        ans, _ = clean(r, 'fragments-faq')
        rows.append([f'<h3>{t}</h3>', ans])
    sec = '<h2>FAQ</h2>\n' + block('accordion', rows) + '\n' + section_meta('faq')
    doc = page([sec], 'FAQ – Little Wolf Coffee', 'Frequently asked questions')
    return write('/fragments/faq', doc)


def main():
    written = [faq_fragment()]
    for slug in STATIC:
        body, styles = page_body(slug)
        if slug == 'pages-about-us':
            styles.add('big-title')
        title, desc = page_meta(slug)
        sections = []
        if re.sub(r'<[^>]+>|&nbsp;', '', body).strip() or '<img' in body or 'class=' in body:
            sections.append(body + '\n' + section_meta(' '.join(['page-body'] + sorted(styles))))
        sections.append(block('fragment', [['<a href="/fragments/faq">/fragments/faq</a>']]))
        path = '/pages/' + slug[len('pages-'):]
        written.append(write(path, page(sections, title, desc)))
    save_manifest()
    print('\n'.join(written))


if __name__ == '__main__':
    main()
