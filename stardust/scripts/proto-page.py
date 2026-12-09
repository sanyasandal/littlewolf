"""Assemble a prototype page: the gated chrome (everything outside <main> in index-proposed.html)
around a page's own <main> markup. Usage: python3 stardust/scripts/proto-page.py <slug> <title> <main.html> [extra-css...]"""
import sys, re, html
args = sys.argv[1:]
active = None
if '--active' in args:
    k = args.index('--active'); active = args[k + 1]; del args[k:k + 2]
slug, title, main_file, *css = args
tpl = open('stardust/prototypes/index-proposed.html').read()
main = open(main_file).read()
tpl = re.sub(r'<main class="main" id="MainContent">.*?</main>', f'<main class="main" id="MainContent">\n    <div class="layout">\n{main}\n    </div>\n  </main>', tpl, flags=re.S)
tpl = re.sub(r'<title>.*?</title>', f'<title>{html.escape(title)}</title>', tpl)
tpl = re.sub(r'\s*<meta name="description"[^>]*>', '', tpl)
links = ''.join(f'\n  <link rel="stylesheet" href="{c}">' for c in css) + f'\n  <link rel="stylesheet" href="{slug}-proposed.css">'
tpl = tpl.replace('\n  <link rel="stylesheet" href="index-proposed.css">', links)
js = f'\n  <script src="{slug}-proposed.js" defer></script>' if len(sys.argv) and __import__('os').path.exists(f'stardust/prototypes/{slug}-proposed.js') else ''
tpl = tpl.replace('\n  <script src="index-proposed.js" defer></script>', js)
if active:
    nav = re.search(r'<nav class="main-nav".*?</nav>', tpl, re.S).group(0)
    tpl = tpl.replace(nav, nav.replace(f'<a href="{active}">', f'<a class="active" href="{active}">'))
open(f'stardust/prototypes/{slug}-proposed.html', 'w').write(tpl)
print(f'stardust/prototypes/{slug}-proposed.html')
