"""Puts assets/lang.js in the pages that need it, with their Dutch texts (tools/lang_nl.json). Run again after a change:
python -X utf8 tools/lang_pages.py   (reports English texts that have no Dutch yet)"""
import glob, html, json, os, re
from html.parser import HTMLParser
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
V = "1"
PAIRS = {  # English article: Dutch article (next to the ones that say so themselves with hreflang)
    "digital-work-order-with-customer-signature": "digitale-werkbon-met-handtekening-klant",
    "track-hours-per-job-and-invoice": "urenregistratie-zzp-bouw-uren-factureren",
    "payment-qr-code-on-invoices": "betaal-qr-code-op-factuur",
    "phone-spirit-level-accuracy": "waterpas-app-hoe-nauwkeurig",
    "recurring-invoices-maintenance-contracts": "onderhoudscontract-terugkerende-facturen-opzetten",
    "send-quotes-invoices-whatsapp": "offerte-versturen-via-whatsapp",
    "how-much-concrete-do-i-need": "hoeveel-m3-beton-berekenen",
    "from-measurement-to-invoice-5-minutes": "van-meting-tot-factuur-in-5-minuten",
}
LISTS = ["buildexact-changelog.html", "freshgarant-changelog.html", "privacy.html", "delete-data-circuittrace.html",
         "blog/buildexact.html", "blog/freshgarant.html", "blog/circuit-trace.html"]
OWN = re.compile(r"const savedLang=localStorage\.getItem\('gs-lang'\);.*?(?=\n</script>)", re.S)

def read(f): return open(f, encoding="utf8", newline="").read()
def write(f, s): open(f, "w", encoding="utf8", newline="").write(s)
def head(s, attrs=""):
    s = re.sub(r'\s*<script src="/assets/lang\.js[^>]*></script>', "", s)
    return s.replace('<meta charset="UTF-8">', f'<meta charset="UTF-8">\n    <script src="/assets/lang.js?v={V}"{attrs}></script>', 1) \
        if '<meta charset="UTF-8">' in s else re.sub(r'(<meta charset="[^"]*"\s*/?>)', rf'\1\n<script src="/assets/lang.js?v={V}"{attrs}></script>', s, count=1, flags=re.I)

lang = {os.path.basename(f)[:-5]: re.search(r'<html[^>]*lang="(\w+)', read(f)).group(1) for f in glob.glob("blog/*.html")}
for f in glob.glob("blog/*.html"):
    s, me = read(f), os.path.basename(f)[:-5]
    m = re.search(r'hreflang="nl" href="https://grounded-studio\.app/blog/([\w-]+)\.html"', s)
    if m and lang[me] == "en" and m.group(1) != me: PAIRS[me] = m.group(1)
back = {}
for e, n in PAIRS.items(): back.setdefault(n, e)
for e, n in PAIRS.items():
    assert lang[e] == "en" and lang[n] == "nl", (e, n)
    write(f"blog/{e}.html", head(read(f"blog/{e}.html"), f' data-nl="{n}.html"'))
for n, e in back.items(): write(f"blog/{n}.html", head(read(f"blog/{n}.html"), f' data-en="{e}.html"'))

T = json.load(open("tools/lang_nl.json", encoding="utf8"))
norm = lambda s: re.sub(r"\s+", " ", s).strip()
for f in LISTS:
    s = read(f)
    if f.startswith("blog/"):   # which language is every card?
        s = re.sub(r'<a href="([\w-]+)\.html" class="article-card"(?! data-lang)', lambda m: m.group(0) + f' data-lang="{lang[m.group(1)]}"', s)
    s = re.sub(r"<script>GS_LANG\(.*?\)</script>\n?", "", s, flags=re.S)
    s = OWN.sub("", s)
    flat = lambda x: re.sub(r"\s+", "", html.unescape(re.sub(r"<[^>]+>", "", x)))
    text = flat(re.sub(r"<!-- xp:start.*?xp:end -->|<script.*?</script>", "", s, flags=re.S))
    use = {html.unescape(k) if k in s[:s.find("</title>") + 9] else k: v for k, v in T.items() if flat(k) in text or f'"{k}"' in s}
    s = head(s)
    s = s.replace("</body>", "<script>GS_LANG(" + json.dumps(use, ensure_ascii=False).replace("</", "<\\/") + ")</script>\n</body>", 1)
    # before the scripts that wait for the page (brand.js) see the text
    write(f, s)
    print(f, len(use), "texts")
print(len(PAIRS), "article pairs")
