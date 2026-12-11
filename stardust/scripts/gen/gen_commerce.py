"""Product pages (/products/*) and collection grids (/collections/*) from the live capture."""
import json
import re
from common import block, section_meta, page, write, esc, link, media, save_manifest, SHOP
from rte import clean

ICONS = {'Farm Info': 'leaf', 'Shipping and Fulfilment': 'box'}


def money(cents):
    return f'${cents / 100:,.2f}'


def cart(vid, plan=None):
    u = f'{SHOP}/cart/add?id={vid}&quantity=1'
    return u + (f'&selling_plan={plan}' if plan else '')


IMAGES = json.load(open('stardust/replica/capture/products/products-images.json'))


def opt_li(v, label=None):
    a = f'<a href="{esc(cart(v["id"]))}">{esc(label or v["title"])}</a>'
    if not v['available']:
        a = f'<s>{a}</s>'
    return f'<li>{a} – {money(v["price"])}</li>'


def product_doc(h, d, rail):
    rows = []
    if d['timerVisible'] and d['timerPrefix']:
        rows.append(['Delivery', esc(d['timerPrefix'])])
    # products without a featured image show Shopify's placeholder on the source
    srcs = IMAGES.get(h, {}).get('images') or []
    if srcs:
        cell = ''.join(f'<p><img src="{media(u, f"products/{h}")}" alt="{esc(d["imageAlt"])}"></p>' for u in srcs)
    else:
        img = media('https://littlewolf.coffee/cdn/shopifycloud/storefront/assets/no-image-2048-a2addb12.gif', f'products/{h}', 'no-image.gif')
        cell = f'<img src="{img}" alt="{esc(d["imageAlt"])}">'
    rows.append([cell])
    rows.append([f'<h1>{esc(d["title"])}</h1>'])
    rows.append(['Price', esc(d['price'] or money(d['variants'][0]['price']))])
    if d.get('compare'):
        rows.append(['Compare at', esc(d['compare'])])
    opts = [o for o in d['options'] if not (o['name'] == 'Title' and o['values'] == ['Default Title'])]
    labels = d['optionLabels']
    if len(opts) == 1 and len(labels) == 1:
        lis = []
        avail = {v['id']: v['available'] for v in IMAGES.get(h, {}).get('variants', [])}
        for v in d['variants']:
            lis.append(opt_li({**v, 'available': avail.get(v['id'], v['available'])}))
        rows.append([esc(labels[0]), '<ul>' + ''.join(lis) + '</ul>'])
    elif len(labels) > 1:
        for n, o in enumerate(opts):
            rows.append([esc(labels[n] if n < len(labels) else o['name']), '<ul>' + ''.join(f'<li>{esc(v)}</li>' for v in o['values']) + '</ul>'])
        lis = [f'<li><a href="{esc(cart(v["id"]))}">{esc(v["title"])}</a> – {money(v["price"])}</li>' for v in d['variants']]
        rows.append(['Variants', '<ul>' + ''.join(lis) + '</ul>'])
    else:
        v = d['variants'][0]
        rows.append(['Variants', f'<ul><li><a href="{esc(cart(v["id"]))}">{esc(v["title"])}</a> – {money(v["price"])}</li></ul>'])
    if d.get('skio') and d['plans']:
        groups = d['skio']['groups']
        lis = [f'<li>{esc(groups[0].rsplit(" $", 1)[0])}</li>']
        for g in groups[1:]:
            label = re.split(r' \$', g)[0]
            m = re.search(r'Save (\d+)%', label)
            price = re.search(r'\$[\d,.]+', g)
            # prepaid plans show a fixed total; percentage plans scale with the selected variant
            saving = price.group(0) if 'Prepay' in label or not m else f'{m.group(1)}%'
            freq = [p for p in d['plans']]
            plan_items = ''.join(f'<li><a href="{esc(cart(d["variants"][0]["id"], p["id"]))}">{esc(freq_label(p["name"]))}</a></li>' for p in freq)
            lis.append(f'<li><a href="{esc(cart(d["variants"][0]["id"], freq[0]["id"]))}">{esc(label)}</a> – {saving}<ul>{plan_items}</ul></li>')
            break
        how = d['skio'].get('how')
        manage = f'<p><a href="{esc(link(how["href"]))}">{esc(how["text"])}</a></p>' if how else ''
        rows.append(['Subscription', '<ul>' + ''.join(lis) + '</ul>' + manage])
    if not d['available']:
        rows.append(['Availability', esc(d['button'] or 'Unavailable')])
    desc, _ = clean(d['description'], f'products/{h}')
    rows.append(['Description', desc])
    for t in d['tabs']:
        body, _ = clean(t['html'] or '', f'products/{h}')
        rows.append([f'<h3>:{ICONS.get(t["title"], "leaf")}: {esc(t["title"])}</h3>', body])
    sections = [block('product', rows)]
    if rail:
        sections.append('<h2>You may also like</h2>\n' + block('product-cards', rail) + '\n' + section_meta('related'))
    return page(sections, d['pageTitle'], d['descriptionMeta'])


def freq_label(name):
    # the Skio select reads "Delivery every week" for the plan named "Every Week"
    n = name.strip()
    return 'Delivery ' + n.lower() if n.lower().startswith('every') else n


def card_rows(cards, scope):
    rows = []
    for c in cards:
        if not c.get('src'):
            continue
        src = re.sub(r'_(\d+x\d*)(?=\.)', '', c['src'].split('?')[0])
        img = media(src, scope)
        title = c.get('title') or c.get('alt') or ''
        # the theme's hidden card text, in its order: price, title, vendor
        cell = f'<p>{esc(c["price"])}</p>' if c.get('price') else ''
        cell += f'<p><a href="{esc(link(c["href"]))}">{esc(title)}</a></p><p>Little Wolf Coffee</p>'
        row = [f'<img src="{img}" alt="{esc(c.get("alt") or "")}">', cell]
        if c.get('tag'):
            row.append(f'<p>{c["tag"]}</p>')
        rows.append(row)
    return rows


def main():
    prods = json.load(open('stardust/replica/capture/products/products-full.json'))
    cols = json.load(open('stardust/replica/capture/collections.json'))
    coffee = cols['https://littlewolf.coffee/collections/coffee']['cards']
    written = []
    for h, d in prods.items():
        rail_cards = [c for c in coffee if not c['href'].endswith(f'/{h}')][:4]
        rail = card_rows(rail_cards, 'collections')
        written.append(write(f'/products/{h}', product_doc(h, d, rail)))
    for url, c in cols.items():
        handle = url.rstrip('/').split('/')[-1]
        cards = list(c['cards'])
        try:
            cards += json.load(open(f'stardust/replica/capture/collections-{handle}-p2.json'))['cards']
        except FileNotFoundError:
            pass
        rows = card_rows(cards, 'collections')
        style = 'collection paged' if c['pagination'] else 'collection'
        if rows:
            sec = block('product-cards' + (' paged' if c['pagination'] else ''), rows) + '\n' + section_meta(style)
        else:
            sec = f'<p>{esc(c["empty"])}</p>\n' + section_meta('collection empty')
        written.append(write(f'/collections/{handle}', page([sec], c['title'], c['description'])))
    save_manifest()
    print(len(written), 'written')


if __name__ == '__main__':
    main()
