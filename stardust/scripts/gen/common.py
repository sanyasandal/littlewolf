"""Shared helpers for the littlewolf DA content generators (replica Phase 5 encoders).

Every page is written as a DA body fragment under content/<path>.html. Editorial images are
rehosted: downloaded from the source CDN into stardust/current/assets/media/<scope>/ and
authored as https://content.da.live/sanyasandal/littlewolf/media/<scope>/<file>
(da-media-upload.mjs uploads the folder). Links are localized: source-host links become
root-relative, app-routed commerce paths point at the Shopify storefront host (interim tier).
"""
import html
import json
import os
import re
import subprocess
import urllib.parse

ORG, REPO = 'sanyasandal', 'littlewolf'
DA_MEDIA = f'https://content.da.live/{ORG}/{REPO}/media'
SHOP = 'https://little-wolf-coffee-roasters.myshopify.com'
SOURCE_HOSTS = ('littlewolf.coffee', 'www.littlewolf.coffee')
APP_PATHS = ('/cart', '/account', '/a/account', '/search', '/apps/', '/checkout', '/blogs/blog.atom')
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
MEDIA_ROOT = 'stardust/current/assets/media'
MANIFEST = 'stardust/deploy/media-manifest.json'
_manifest = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}


def esc(s):
    return html.escape(s or '', quote=True)


def media(url, scope, name=None):
    """Download a source image once and return its DA content URL."""
    if url.startswith('//'):
        url = 'https:' + url
    clean = url.split('?')[0]
    base = name or os.path.basename(clean)
    base = re.sub(r'_(\d+x\d*|\d*x\d+|grande|large|medium|compact|master)(?=\.)', '', base)
    base = re.sub(r'[^a-z0-9.\-]+', '-', base.lower()).strip('-')
    if '.' not in base:
        base += '.jpg'
    src = re.sub(r'_(\d+x\d*|\d*x\d+|grande|large|medium|compact)(?=\.[a-z]+$)', '', clean)
    folder = os.path.join(MEDIA_ROOT, scope)
    os.makedirs(folder, exist_ok=True)
    dst = os.path.join(folder, base)
    if not os.path.exists(dst):
        r = subprocess.run(['curl', '-sfL', '-A', UA, src, '-o', dst])
        if r.returncode != 0:
            subprocess.run(['curl', '-sfL', '-A', UA, url, '-o', dst])
    _manifest[f'{scope}/{base}'] = src
    return f'{DA_MEDIA}/{scope}/{base}'


def save_manifest():
    os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
    json.dump(_manifest, open(MANIFEST, 'w'), indent=1, sort_keys=True)


def link(href):
    """Localize a source href (root-relative EDS path, or the Shopify host for app routes)."""
    if not href:
        return href
    h = href.strip()
    if h.startswith('//'):
        h = 'https:' + h
    u = urllib.parse.urlparse(h)
    if u.scheme in ('mailto', 'tel'):
        return h
    if u.netloc and u.netloc not in SOURCE_HOSTS:
        return h
    path = u.path or '/'
    m = re.match(r'^/collections/[^/]+/products/(.+)$', path)
    if m:
        path = f'/products/{m.group(1)}'
    query = urllib.parse.parse_qs(u.query)
    keep = {k: v for k, v in query.items() if not k.startswith('pr_') and k not in ('variant', '_pos', '_sid', '_ss')}
    qs = urllib.parse.urlencode(keep, doseq=True)
    if path.startswith(APP_PATHS):
        return f'{SHOP}{path}' + (f'?{qs}' if qs else '')
    return path + (f'?{qs}' if qs else '') + (f'#{u.fragment}' if u.fragment else '')


def block(name, rows):
    """rows: list of lists of cell html."""
    out = [f'<div class="{name}">']
    for r in rows:
        out.append('  <div>' + ''.join(f'<div>{c}</div>' for c in r) + '</div>')
    out.append('</div>')
    return '\n'.join(out)


def section_meta(style):
    # EDS section styles are comma-separated (each becomes one class on the section)
    return block('section-metadata', [['style', ', '.join(style.split())]])


def page(sections, title, description):
    meta = block('metadata', [['Title', esc(title)], ['Description', esc(description)]])
    body = '\n'.join(f'    <div>\n{s}\n    </div>' for s in sections + [meta])
    return f'<body>\n  <header></header>\n  <main>\n{body}\n  </main>\n  <footer></footer>\n</body>\n'


def write(path, doc):
    dst = os.path.join('content', path.strip('/') + '.html') if path != '/' else 'content/index.html'
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    open(dst, 'w').write(doc)
    return dst


def page_meta(slug):
    p = json.load(open(f'stardust/current/pages/{slug}.json'))
    return p.get('title') or '', p.get('description') or ''
