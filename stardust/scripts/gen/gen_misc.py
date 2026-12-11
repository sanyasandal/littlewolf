"""Blog index + articles, merch, subscribe (Smartrr), subscriptions-1 (Quiz Kit)."""
import json
import re
from bs4 import BeautifulSoup
from common import block, section_meta, page, write, esc, link, media, save_manifest, page_meta, SHOP
from rte import clean

BLOG_HEAD = ('<h2><a href="/blogs/blog">Blog</a></h2>\n'
             '<p><a href="https://littlewolf.coffee/blogs/blog.atom">:rss: RSS</a></p>\n' + section_meta('blog-header'))


def blog_index():
    h = open('stardust/current/pages/blogs-blog.html').read()
    s = h[h.find('class="excerpts"'):h.find('id="shopify-section-footer"')]
    rows = []
    for b in s.split('<div class="post col-')[1:]:
        g = lambda p: (re.search(p, b, re.S) or [None, None])[1]
        href = g(r'<h1>\s*<a href="([^"]+)"')
        excerpt, _ = clean(g(r'<div class="rte">\s*(.*?)\s*</div>') or '', 'blogs')
        meta = []
        if g(r'class="number">([^<]*)'):
            meta.append(f'<a href="{href}#comments">:comment: {g(r"class=\"number\">([^<]*)")}</a>')
        meta.append(f':tag: <a href="{g(r"href=\"(/blogs/blog/tagged/[^\"]+)\"")}">{g(r"href=\"/blogs/blog/tagged/[^\"]+\"[^>]*>([^<]*)")}</a>')
        post_title = g(r'<h1>\s*<a[^>]*>([^<]*)')
        post_date = g(r'<time[^>]*>([^<]*)')
        rows.append([f'<h2><a href="{href}">{post_title}</a></h2><h3>Posted on {post_date}</h3>',
                     excerpt + f'<p><em><a href="{href}">read entire article</a></em></p>', '<p>' + ' '.join(meta) + '</p>'])
    title, desc = page_meta('blogs-blog')
    return write('/blogs/blog', page([BLOG_HEAD, block('posts', rows) + '\n' + section_meta('blog-list')], title, desc))


def article(slug):
    h = open(f'stardust/current/pages/{slug}.html').read()
    s = h[h.find('<div class="article">'):h.find('id="shopify-section-footer"')]
    title = re.search(r'<h1>\s*<a[^>]*>([^<]*)', s).group(1)
    date = re.search(r'<time[^>]*>([^<]*)', s).group(1)
    body, _ = clean(re.search(r'<div class="rte">(.*?)</div>\s*<div class="extra"', s, re.S).group(1), 'blogs')
    tag = re.search(r'href="(/blogs/blog/tagged/[^"]+)"[^>]*>([^<]*)', s)
    count = re.search(r'class="number">\s*([^<]*?)\s*<', s)
    comments = []
    for c in re.findall(r'<div class="comment"[^>]*>(.*?)</div>\s*</div>', s, re.S):
        who = re.search(r'<h4>(.*?)</h4>', c, re.S)
        when = re.search(r'<h5>\s*(.*?)\s*</h5>', c, re.S)
        text, _ = clean(re.search(r'<div class="rte">(.*)', c, re.S).group(1), 'blogs')
        comments.append(f'<h4>{re.sub(r"<[^>]+>", "", who.group(1)).strip()}</h4>\n<h5>{when.group(1).strip()}</h5>\n{text}')
    pag = re.findall(r'<a href="([^"]+)">\s*<h2>([^<]*)</h2>', s[s.find('class="pagination"'):])
    href_self = '/blogs/blog/' + slug.split('blogs-blog-')[1]
    art = (f'<h1><a href="{href_self}">{esc(title)}</a></h1>\n<h3>Posted on {esc(date)}</h3>\n{body}\n'
           + (f'<p><a href="/blogs/blog/{slug.split("blogs-blog-")[1]}#comments">:comment: {count.group(1)}</a> ' if count else '<p>')
           + f':tag: <a href="{tag.group(1)}">{tag.group(2)}</a></p>\n'
           '<p><a href="/widgets/share">Share</a></p>\n'
           + ''.join(c + '\n' for c in comments) +
           f'<p><a href="/widgets/comment-form?article={slug.split("blogs-blog-")[1]}">Leave a comment</a></p>\n'
           + ' <h2 class="divider">/</h2> '.join(f'<h2><a href="{link(u)}">{esc(t)}</a></h2>' for u, t in pag)
           + '\n' + section_meta('article'))
    t, d = page_meta(slug)
    return write('/blogs/blog/' + slug.split('blogs-blog-')[1], page([BLOG_HEAD, art], t, d))


def merch():
    rows_live = json.load(open('stardust/replica/capture/pages-merch/rows.json'))
    rows = []
    for r in rows_live:
        img = media(r['bg'], 'pages-merch')
        rows.append([f'<img src="{img}" alt="">', f'<p>{esc(r["title"])}</p><p>{esc(r["price"])}</p><p><a href="{r["href"]}">Shop<br>now</a></p>'])
    t, d = page_meta('pages-merch')
    return write('/pages/merch', page([block('featured merch', rows)], t, d))


def subscribe():
    imgs = {'Recurring': media('https://cdn.shopify.com/s/files/1/1633/8209/files/Subscription_recurring_800x800.png', 'pages-subscribe'),
            'Gift/Prepaid': media('https://cdn.shopify.com/s/files/1/1633/8209/files/Subscription_giftprepaid_800x800.png', 'pages-subscribe')}
    steps = [('Choose Your Frequency', 'Coffees are roasted every Monday and shipped Tuesday.'),
             ('Select Your Size', "Choose your subscription's bag size - 8oz is our standard retail bag. Need coffee for an office or an army? Size up to 2lb or 5lb!"),
             ("What's Your Type?", 'Choose your type of coffee!'),
             ("Here's Your Matched Coffee(s)", 'Choose Your Coffee(s)')]
    rows = [['<h1>Subscription<br>Options</h1>'],
            ['<h2>Choose Your Subscription Type</h2><p>Craft your subscription just the way you like it and enjoy freshly roasted coffee delivered directly to your door weekly or monthly. Already a subscriber? Manage your subscription at https://littlewolf.coffee/account</p>',
             f'<p><img src="{imgs["Recurring"]}" alt=""></p><p>Recurring</p>',
             f'<p><a href="/products/gift-subscription"><img src="{imgs["Gift/Prepaid"]}" alt=""></a></p><p><a href="/products/gift-subscription">Gift/Prepaid</a></p>']]
    rows += [[f'<h2>{esc(h)}</h2><p>{esc(p)}</p>'] for h, p in steps]
    t, d = page_meta('pages-subscribe')
    return write('/pages/subscribe', page([block('subscription-options', rows)], t, d))


def quiz():
    big = media('https://d33x1o3gj9io8i.cloudfront.net/images/4752/glc7fMGUTvCVPTlN5mBh', 'pages-subscriptions-1', 'quiz-hero.jpg')
    sm = media('https://d33x1o3gj9io8i.cloudfront.net/images/4752/sm_glc7fMGUTvCVPTlN5mBh', 'pages-subscriptions-1', 'quiz-hero-sm.jpg')
    rows = [[f'<img src="{big}" alt="">', f'<img src="{sm}" alt="">'],
            ['<h1>Your favorite coffee, on your schedule.</h1><p>Commitment is a big deal so let us help you create the perfect subscription just for you. <br><br>Already a subscriber? Log in here: <a href="https://little-wolf-coffee-roasters.myshopify.com/account/login">here</a></p>'
             f'<p><strong><a href="{SHOP}/pages/subscriptions-1">Get started</a></strong></p>']]
    t, d = page_meta('pages-subscriptions-1')
    return write('/pages/subscriptions-1', page([block('split-hero', rows)], t, d))


def main():
    out = [blog_index()] + [article(f'blogs-blog-{s}') for s in ['lorem-ipsum', 'lorem-ipsum-1', 'lorem-ipsum-2', 'lorem-ipsum-3']]
    out += [merch(), subscribe(), quiz()]
    save_manifest()
    print('\n'.join(out))


if __name__ == '__main__':
    main()
