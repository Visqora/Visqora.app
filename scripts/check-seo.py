import json
from urllib.parse import urlsplit
from xml.etree import ElementTree
from playwright.sync_api import sync_playwright

base = 'http://127.0.0.1:3194'
site = 'https://www.visqora.app'
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(viewport={'width': 375, 'height': 812}, java_script_enabled=False)
    get = page.request.get
    xml = ElementTree.fromstring(get(base + '/sitemap.xml').body())
    urls = [node.text for node in xml.findall('.//{*}loc')]
    assert len(urls) == len(set(urls)) and all(u.startswith(site + '/') for u in urls)
    paths = {urlsplit(u).path for u in urls}
    assert '/work/dorf-brewhouse-concept' not in paths
    links, images, titles, descriptions = set(), set(), set(), set()
    errors = []
    for path in sorted(paths):
        response = page.goto(base + path, wait_until='domcontentloaded')
        if response.status != 200 or page.url != base + path:
            errors.append((path, response.status))
        for selector in ['h1', 'main', 'title', 'link[rel=canonical]', 'meta[name=description]', 'meta[name=robots]', 'meta[property="og:title"]', 'meta[property="og:image"]', 'meta[name="twitter:image"]']:
            count = page.locator(selector).count()
            if count != 1:
                errors.append((path, selector, count))
        titles.add(page.title())
        descriptions.add(page.locator('meta[name=description]').first.get_attribute('content'))
        assert page.locator('link[rel=canonical]').first.get_attribute('href').rstrip('/') == (site + path).rstrip('/')
        assert 'noindex' not in page.locator('meta[name=robots]').first.get_attribute('content')
        data = page.locator('script[type="application/ld+json"]').all_text_contents()
        assert data
        for script in data:
            assert json.loads(script)['@graph']
        links.update(page.eval_on_selector_all('a[href]', 'a => a.map(x=>x.pathname).filter((_,i)=>a[i].origin===location.origin)'))
        images.update(page.eval_on_selector_all('meta[property="og:image"]', 'a=>a.map(x=>x.content)'))
        page.evaluate('document.fonts.ready')
        if page.evaluate('document.documentElement.scrollWidth > innerWidth'):
            errors.append((path, 'overflow'))
    print(len(paths), len(titles), len(descriptions), 'unlinked', paths - links, flush=True)
    for path in links - paths:
        if get(base + path).status != 200:
            errors.append(('link', path))
    for image in images:
        r = get(base + urlsplit(image).path)
        if not r.ok or not r.headers['content-type'].startswith('image/'):
            errors.append(('image', image))
    for path in ['/work/dorf-brewhouse-concept', '/concepts/dorf-brewhouse.html']:
        assert 'noindex' in get(base + path).text()
    for path in ['/missing', '/work/missing', '/services/missing', '/blog/missing']:
        assert get(base + path).status == 404, path
    print(len(images), 'social cards', len(links), 'links', errors)
    browser.close()
    assert not errors and len(paths) == len(titles) == len(descriptions)
