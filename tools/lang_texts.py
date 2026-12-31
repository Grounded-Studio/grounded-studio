"""Writes tools/lang_nl.json: every English innerHTML of the pages in lang_pages.py with its Dutch."""
import json, os, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
norm = lambda s: re.sub(r"\s+", " ", s).strip()
T = {}
def parts(p):
    h = open(p, encoding="utf8").read()
    return [norm(x[1]) for x in re.findall(r"<(li|h2|h3)[^>]*>(.*?)</\1>", h[h.find("<body"):], re.S)]
for a, b in zip(parts("C:/buildexact/updates/index.html"), parts("C:/buildexact/nl/updates/index.html")):
    if a != b and "href" not in a: T[a] = b; T["✨ " + a] = "✨ " + b
def add(txt):
    for l in txt.strip().splitlines():
        a, b = l.split(" ||| "); T[a.strip()] = b.strip()
add("""
About ||| Over ons
👋 About ||| 👋 Over ons
Latest ||| Nieuwste
December 2026 ||| december 2026
November 2026 ||| november 2026
October 2026 ||| oktober 2026
✨ What's new ||| ✨ Wat is er nieuw
🏗️ BuildExact · Changelog ||| 🏗️ BuildExact · Wijzigingen
🌿 FreshGarant · Changelog ||| 🌿 FreshGarant · Wijzigingen
What's new in BuildExact ||| Nieuw in BuildExact
What's new in FreshGarant ||| Nieuw in FreshGarant
Every version, every change. We ship updates continuously — features, refinements and fixes. ||| Elke versie, elke wijziging. We blijven de app verbeteren: nieuwe functies, verfijningen en oplossingen.
Also on <a href="https://buildexact.app/updates/">buildexact.app/updates</a>. ||| Ook op <a href="https://buildexact.app/nl/updates/">buildexact.app/nl/updates</a>.
Get BuildExact on Google Play → ||| Download BuildExact op Google Play →
Get FreshGarant on Google Play → ||| Download FreshGarant op Google Play →
All links ||| Alle links
🎨 New product screen: days left at a glance, with photo and freshness bar ||| 🎨 Nieuw productscherm: in één oogopslag hoeveel dagen je nog hebt, met foto en versheidsbalk
🧃 Juice is now filed as a drink (it was sometimes seen as a vegetable) ||| 🧃 Sap staat nu bij de dranken (het werd soms als groente gezien)
⭐ Rate FreshGarant from Settings, and the Share app link is fixed ||| ⭐ Beoordeel FreshGarant vanuit Instellingen, en de link om de app te delen werkt weer
👆 Easier start: tap what's in your fridge, or tap Get started ||| 👆 Makkelijker beginnen: tik aan wat er in je koelkast ligt, of tik op Aan de slag
📲 Home-screen widget fixed: it now shows what to use first, in your language ||| 📲 Widget op je beginscherm hersteld: hij laat zien wat eerst op moet, in je eigen taal
✨ New users get a few extra free AI tries on day one ||| ✨ Nieuwe gebruikers krijgen op de eerste dag een paar extra gratis AI-pogingen
🍽️ A dinner idea in the evening, based on what you have ||| 🍽️ 's Avonds een idee voor het eten, met wat je in huis hebt
⏳ New: shelf life filled in for you, also without a date ||| ⏳ Nieuw: de houdbaarheid wordt voor je ingevuld, ook zonder datum
🥛 Opened something? The date moves along by itself ||| 🥛 Iets opengemaakt? De datum schuift vanzelf mee
❄️ Expires today? Freeze it with one tap ||| ❄️ Vandaag over de datum? Met één tik in de vriezer
📖 How long does it keep? Now on every product ||| 📖 Hoe lang blijft het goed? Nu bij elk product
🥡 Save leftovers from your dinner in one tap ||| 🥡 Restjes van het avondeten bewaren met één tik
🎨 A fresh new app icon ||| 🎨 Een fris nieuw app-icoon
📊 New: your week in review every Sunday ||| 📊 Nieuw: elke zondag een overzicht van je week
💾 Back up your data and restore it on a new phone ||| 💾 Maak een back-up van je gegevens en zet ze terug op een nieuwe telefoon
🧾 Scan your first 3 receipts for free ||| 🧾 Scan je eerste 3 kassabonnen gratis
🔔 Reminders now follow the app language ||| 🔔 Herinneringen zijn nu in de taal van de app
🍽️ What's for dinner? One fridge photo → 3 dinners ||| 🍽️ Wat eet ik vanavond? Eén koelkastfoto → 3 gerechten
🍽️ New: What's for dinner? One fridge photo → 3 dinners ||| 🍽️ Nieuw: Wat eet ik vanavond? Eén koelkastfoto → 3 gerechten
📸 Products on the photo go into your stock in one tap ||| 📸 Producten op de foto gaan met één tik in je voorraad
➕ The + menu now scrolls, also with large text ||| ➕ Het +-menu kan nu scrollen, ook met grote letters
⚡ Faster, smarter AI for recipes, weekly plan and fridge scan ||| ⚡ Snellere, slimmere AI voor recepten, weekmenu en koelkastscan
📤 Share any recipe as a card, now in your own language ||| 📤 Deel elk recept als kaart, nu in je eigen taal
🧊 My kitchen: your fridge, freezer and pantry at a glance ||| 🧊 Mijn keuken: je koelkast, vriezer en voorraadkast in één oogopslag
✨ AI recipes, weekly plan and fridge scan are much more reliable ||| ✨ AI-recepten, weekmenu en koelkastscan zijn veel betrouwbaarder
🧊 My kitchen — see your fridge, freezer and pantry at a glance ||| 🧊 Mijn keuken: zie je koelkast, vriezer en voorraadkast in één oogopslag
🎨 Fresh, lighter look on every screen ||| 🎨 Frissere, lichtere stijl op elk scherm
🍳 Cook is now a real tab in the bottom bar ||| 🍳 Koken is nu een echt tabblad in de onderste balk
⚡ Quick add: tap Milk, Bread, Eggs… straight from the + menu ||| ⚡ Snel toevoegen: tik op Melk, Brood, Eieren… direct vanuit het +-menu
❓ New Help &amp; FAQ with search ||| ❓ Nieuwe Hulp &amp; veelgestelde vragen, met zoekfunctie
🧊 New: My kitchen — see your fridge, freezer and pantry at a glance ||| 🧊 Nieuw: Mijn keuken, met je koelkast, vriezer en voorraadkast in één oogopslag
✨ Fresh, lighter look on every screen ||| ✨ Frissere, lichtere stijl op elk scherm
🧾 Receipt scan reads far more receipts correctly ||| 🧾 De bonscan leest veel meer kassabonnen goed
✨ Save AI recipes and add missing ingredients to your list ||| ✨ Bewaar AI-recepten en zet ontbrekende ingrediënten op je lijst
📅 Your AI weekly plan is kept — also for 1 person ||| 📅 Je AI-weekmenu blijft bewaard, ook voor 1 persoon
✏️ Fridge scan: adjust products before adding them ||| ✏️ Koelkastscan: pas producten aan voordat je ze toevoegt
⚡ Smaller, faster app that uses less memory ||| ⚡ Kleinere, snellere app die minder geheugen gebruikt
🥛 New: add everyday items in one tap when you start ||| 🥛 Nieuw: voeg bij de start dagelijkse producten toe met één tik
🔒 Delete all your data anytime from Settings ||| 🔒 Wis al je gegevens wanneer je wilt via Instellingen
📊 You choose whether to share usage statistics ||| 📊 Jij kiest of je gebruiksstatistieken deelt
🚪 Back button now asks before closing the app ||| 🚪 De terugknop vraagt het nu eerst voordat de app sluit
❄️ Morning digest suggests freezing items about to expire ||| ❄️ Het ochtendoverzicht stelt voor om eten dat bijna over de datum is in te vriezen
🎯 Bottom navigation sits tight to the system bar now ||| 🎯 De onderste balk sluit nu netjes aan op de systeembalk
🐛 Fixed AI free trial saying "0/0" when 1 was available ||| 🐛 Opgelost: de gratis AI-proef toonde "0/0" terwijl er 1 beschikbaar was
🧊 Shopping list shows "X in fridge" to skip duplicates ||| 🧊 De boodschappenlijst toont "X in koelkast", zodat je niets dubbel koopt
✨ Share app auto-includes your monthly savings ||| ✨ Bij het delen van de app staat je besparing van deze maand er vanzelf bij
🐛 Fixed AI free trial saying "0/0" when you had one available ||| 🐛 Opgelost: de gratis AI-proef toonde "0/0" terwijl je er nog één had
❄️ Morning digest now suggests freezing items about to expire ||| ❄️ Het ochtendoverzicht stelt nu voor om eten dat bijna over de datum is in te vriezen
🧊 Shopping list shows "X in fridge" so you skip duplicates ||| 🧊 De boodschappenlijst toont "X in koelkast", zodat je niets dubbel koopt
🎉 What's new popup now shows on fresh install with version ||| 🎉 De melding Wat is er nieuw verschijnt nu ook na een nieuwe installatie, met versienummer
Fixed grey screen on "How does FreshGarant work?" ||| Grijs scherm bij "Hoe werkt FreshGarant?" opgelost
Share app now opens WhatsApp/Gmail with your savings baked in ||| App delen opent nu WhatsApp of Gmail, met je besparing er al in
After setting home location we ask about nearby-store alerts ||| Na het instellen van je thuislocatie vragen we of je meldingen van winkels in de buurt wilt
Long tile labels no longer get chopped mid-word ||| Lange namen op tegels worden niet meer midden in een woord afgekapt
New home dashboard: Use these first + Cook tab ||| Nieuw startscherm: Eerst opmaken en een tabblad Koken
One free trial for every AI feature ||| Elke AI-functie één keer gratis proberen
Instant reward when you use food in time — see savings ||| Direct een beloning als je eten op tijd gebruikt: zie wat je bespaart
Free tier grows to 40 products ||| De gratis versie gaat naar 40 producten
Cleaner scan flows for barcodes, receipts, fridge ||| Rustiger scannen van barcodes, kassabonnen en je koelkast
Nearby-store alerts toggleable from Supermarkets ||| Meldingen van winkels in de buurt zet je aan of uit bij Supermarkten
Subscribe via RSS ||| Volg via RSS
Download BuildExact for free — materials, costs and projects always at hand. ||| Download BuildExact gratis: materiaal, kosten en projecten altijd bij de hand.
Download FreshGarant for free — scan barcodes, get notifications and stop wasting food. ||| Download FreshGarant gratis: scan barcodes, krijg op tijd een melding en gooi minder eten weg.
700+ puzzles, 9 game modes, a daily challenge and a Puzzle Editor to build and share your own. Free on Google Play. ||| 700+ puzzels, 9 spelmodi, een dagpuzzel en een puzzel-editor om zelf puzzels te maken en te delen. Gratis op Google Play.
🧩 About the game ||| 🧩 Over het spel
▶ Get it on Google Play ||| ▶ Download op Google Play
Calculate everything in one app? ||| Alles uitrekenen in één app?
Track everything automatically? ||| Alles vanzelf bijhouden?
Play Circuit Trace ||| Speel Circuit Trace
Download free on ||| Gratis downloaden via
Search articles by title, topic or keyword… ||| Zoek op titel, onderwerp of trefwoord…
All ||| Alles
Material Calculations,<br>Costs &amp; Building Tips ||| Materiaal berekenen,<br>kosten &amp; bouwtips
Food Waste Tips &amp;<br>Expiry Date Guides ||| Minder weggooien &amp;<br>alles over houdbaarheid
Notes from the circuit board ||| Nieuws van de printplaat
Release notes, design decisions and the thinking behind a calm one-finger logic puzzle. New levels, new mechanics and how the puzzles get made. ||| Updates, ontwerpkeuzes en de gedachte achter een rustige logische puzzel die je met één vinger speelt. Nieuwe levels, nieuwe spelregels en hoe de puzzels gemaakt worden.
Our apps ||| Onze apps
Each app has its own privacy policy, kept on the app's own website: ||| Elke app heeft een eigen privacybeleid, op de website van die app:
This website (grounded-studio.app) ||| Deze website (grounded-studio.app)
Questions ||| Vragen
<strong>Visitor statistics without cookies.</strong> We always count visits with <strong>Cloudflare Web Analytics</strong>, without cookies: which page was viewed, the site you came from, browser, device type, country and how fast the page loaded. Cloudflare does not use cookies or fingerprinting and does not build a profile of you; we only see totals. This needs no consent. ||| <strong>Bezoekcijfers zonder cookies.</strong> We tellen bezoeken altijd met <strong>Cloudflare Web Analytics</strong>, zonder cookies: welke pagina is bekeken, van welke site je kwam, browser, soort apparaat, land en hoe snel de pagina laadde. Cloudflare gebruikt geen cookies of fingerprinting en maakt geen profiel van je; wij zien alleen totalen. Hiervoor is geen toestemming nodig.
<strong>No tracking cookies, no advertising pixels.</strong> This website does not use Google Analytics, the Meta Pixel or any other tracking cookies, so there is no cookie banner. (Until 21 November 2026 we loaded Google Analytics 4 and the Meta Pixel, but only after you clicked "Accept"; both have been removed.) ||| <strong>Geen volgcookies, geen advertentiepixels.</strong> Deze website gebruikt geen Google Analytics, Meta Pixel of andere volgcookies, dus er is geen cookiemelding. (Tot 21 november 2026 laadden we Google Analytics 4 en de Meta Pixel, maar alleen nadat je op "Accepteren" had geklikt; beide zijn verwijderd.)
<strong>Contact form.</strong> Your name, email address, topic and message are sent through our own server (hosted by STRATO in Germany) to our inbox. We use them only to reply. ||| <strong>Contactformulier.</strong> Je naam, e-mailadres, onderwerp en bericht gaan via onze eigen server (bij STRATO in Duitsland) naar onze mailbox. We gebruiken ze alleen om te antwoorden.
Grounded Studio, the Netherlands · <a href="mailto:contact@grounded-studio.app">contact@grounded-studio.app</a> ||| Grounded Studio, Nederland · <a href="mailto:contact@grounded-studio.app">contact@grounded-studio.app</a>
Email <a href="mailto:contact@grounded-studio.app">contact@grounded-studio.app</a> with "Privacy request" in the subject. ||| Mail naar <a href="mailto:contact@grounded-studio.app">contact@grounded-studio.app</a> met "Privacyverzoek" als onderwerp.
by Grounded Studio ||| van Grounded Studio
Delete your data ||| Je gegevens wissen
Circuit Trace has no accounts. Most game data is stored <strong>only on your device</strong>. A few features send limited data to services we use; this page explains how to delete each part. ||| Circuit Trace heeft geen accounts. De meeste spelgegevens staan <strong>alleen op je eigen toestel</strong>. Een paar functies sturen beperkte gegevens naar diensten die we gebruiken; op deze pagina lees je hoe je elk onderdeel wist.
1. Local game data (on your device) ||| 1. Spelgegevens op je toestel
Open your Android device <strong>Settings</strong> ||| Open de <strong>Instellingen</strong> van je Android-toestel
Tap <strong>Apps</strong> → find <strong>Circuit Trace</strong> ||| Tik op <strong>Apps</strong> → zoek <strong>Circuit Trace</strong>
Tap <strong>Storage &amp; cache</strong> → <strong>Clear storage</strong> (or simply <strong>Uninstall</strong> the app to remove everything) ||| Tik op <strong>Opslag en cache</strong> → <strong>Opslag wissen</strong> (of kies <strong>Verwijderen</strong> om de app met alles erin weg te halen)
This deletes level progress, best scores, Daily and Time Trial history, stars, settings, chosen theme, player name and cached ad consent choices. ||| Hiermee wis je je voortgang, beste scores, geschiedenis van de Dagpuzzel en Tijdrace, sterren, instellingen, gekozen thema, spelersnaam en je bewaarde keuzes over advertenties.
2. Friends, Challenges &amp; Community data (Google Firebase) ||| 2. Vrienden, uitdagingen en community (Google Firebase)
On Android the game creates an anonymous profile in Google Firebase (EU region): your anonymous user ID, display name, friend code, push-notification token and weekly scores for the friends leaderboard, plus your friends list, the challenges and attempts you sent, community puzzles you published and the likes/reports you gave. ||| Op Android maakt het spel een anoniem profiel in Google Firebase (EU-regio): je anonieme gebruikers-ID, weergavenaam, vriendencode, code voor pushmeldingen en weekscores voor de vriendenranglijst, plus je vriendenlijst, de uitdagingen en pogingen die je stuurde, de communitypuzzels die je plaatste en de likes en meldingen die je gaf.
Remove a published puzzle yourself any time: Creator → Community → MINE → REMOVE. ||| Een geplaatste puzzel haal je altijd zelf weg: Creator → Community → MIJN → VERWIJDEREN.
Request full deletion with the button below (subject: <em>Delete my Circuit Trace data</em>). We remove your profile, friendships, challenges, attempts and published puzzles within <strong>7 days</strong>. ||| Vraag volledige verwijdering aan met de knop hieronder (onderwerp: <em>Delete my Circuit Trace data</em>). We verwijderen je profiel, vriendschappen, uitdagingen, pogingen en geplaatste puzzels binnen <strong>7 dagen</strong>.
Clearing app storage alone does <strong>not</strong> remove this server-side data. ||| Alleen de opslag van de app wissen verwijdert deze gegevens op de server <strong>niet</strong>.
3. Anonymous gameplay statistics (GameAnalytics) ||| 3. Anonieme spelstatistieken (GameAnalytics)
The game sends anonymous statistics (a random ID created on your device, session info, device type, Android and game version, and events like which level you completed) so we can tune puzzle difficulty. No name, email or advertising ID is included. ||| Het spel stuurt anonieme statistieken (een willekeurig ID dat op je toestel is gemaakt, sessiegegevens, soort toestel, versie van Android en het spel, en gebeurtenissen zoals welk level je haalde) zodat we de moeilijkheid kunnen afstellen. Er gaat geen naam, e-mailadres of advertentie-ID mee.
Clearing storage or uninstalling creates a new random ID, so new data can't be linked to your old data. ||| Als je de opslag wist of de app verwijdert, komt er een nieuw willekeurig ID. Nieuwe gegevens zijn dan niet aan je oude te koppelen.
To delete data already sent, request deletion below; we forward it to GameAnalytics. ||| Wil je gegevens laten wissen die al verstuurd zijn, vraag dat dan hieronder aan; wij geven het door aan GameAnalytics.
4. Wire Duel online (our own game server) ||| 4. Stroomduel online (onze eigen spelserver)
If you play Wire Duel online, your player name and moves are kept only during the match. A random number that the app makes each time it starts is deleted automatically after at most 30 days, server logs and backups after 14 days. You don't have to do anything. ||| Speel je Stroomduel online, dan worden je spelersnaam en zetten alleen tijdens de wedstrijd bewaard. Een willekeurig nummer dat de app bij elke start maakt, wordt na hooguit 30 dagen automatisch gewist, serverlogs en back-ups na 14 dagen. Je hoeft niets te doen.
What is kept ||| Wat bewaard blijft
<strong>Google Play purchase history</strong> (Remove Ads, Theme Pack and the visual FX packs) is managed by Google Play, not by us. Restore or refund via <a href="https://play.google.com/store/account" target="_blank" style="color:#818cf8">play.google.com/store/account</a> ||| <strong>Je aankopen in Google Play</strong> (Advertenties verwijderen, Themapakket en de visuele FX-pakketten) worden beheerd door Google Play, niet door ons. Herstellen of geld terugvragen kan via <a href="https://play.google.com/store/account" target="_blank" style="color:#818cf8">play.google.com/store/account</a>
<strong>Google Play Games</strong> achievements and cloud save (only if you signed in) are managed by Google in your Play Games profile. ||| <strong>Google Play Games</strong>: prestaties en cloudopslag (alleen als je bent ingelogd) worden door Google beheerd in je Play Games-profiel.
Advertising data (Google AdMob) ||| Advertentiegegevens (Google AdMob)
Circuit Trace uses Google AdMob to show ads. Ad-related data (Advertising ID, IP-derived location, general usage signals) is processed by <strong>Google</strong>, not by Grounded Studio. To request deletion: ||| Circuit Trace toont advertenties via Google AdMob. Advertentiegegevens (advertentie-ID, locatie op basis van je IP-adres, algemene gebruikssignalen) worden verwerkt door <strong>Google</strong>, niet door Grounded Studio. Zo laat je ze wissen:
Reset your Android <strong>Advertising ID</strong>: device Settings → Google → Ads → <em>Delete advertising ID</em> ||| Wis je <strong>advertentie-ID</strong> van Android: Instellingen → Google → Advertenties → <em>Advertentie-ID verwijderen</em>
Manage or delete Google ad data at <a href="https://myadcenter.google.com" target="_blank" style="color:#818cf8">myadcenter.google.com</a> ||| Beheer of wis je advertentiegegevens bij Google op <a href="https://myadcenter.google.com" target="_blank" style="color:#818cf8">myadcenter.google.com</a>
Prefer email? Send us a request and we'll confirm within <strong>7 days</strong>: ||| Liever per e-mail? Stuur ons een verzoek, dan krijg je binnen <strong>7 dagen</strong> een bevestiging:
Request deletion via email ||| Verwijdering aanvragen per e-mail
Retention: local device data is deleted immediately when you clear storage or uninstall. Online Wire Duel data is deleted automatically within 30 days (backups 14 days later). Friends, Challenges &amp; Community data is kept until you request deletion. Gameplay statistics are kept by GameAnalytics according to their retention policy and are never linked to your identity. Deletion requests are completed within 7 days. ||| Bewaartermijn: gegevens op je toestel zijn meteen weg als je de opslag wist of de app verwijdert. Gegevens van Stroomduel online worden binnen 30 dagen automatisch gewist (back-ups 14 dagen later). Gegevens van vrienden, uitdagingen en community blijven bewaard tot je om verwijdering vraagt. Spelstatistieken worden door GameAnalytics bewaard volgens hun eigen beleid en worden nooit aan je identiteit gekoppeld. Verzoeken om verwijdering handelen we binnen 7 dagen af.
© 2026 Grounded Studio · <a href="https://circuittrace.app/privacy.html">Privacy Policy</a> · <a href="https://grounded-studio.app">grounded-studio.app</a> ||| © 2026 Grounded Studio · <a href="https://circuittrace.app/nl/privacy.html">Privacybeleid</a> · <a href="https://grounded-studio.app">grounded-studio.app</a>
""")
# paragraphs with styled links: taken from the page itself
for f, m in (("blog/buildexact.html", {"Practical articles for builders and handymen. From material calculations to cost estimates. The dedicated app site: ": "Praktische artikelen voor vakmensen en klussers, van materiaal berekenen tot kosten schatten. De eigen site van de app: "}),
             ("blog/freshgarant.html", {"Practical articles to help you waste less food, save money and store smarter. The dedicated app site: ": "Praktische artikelen om minder eten weg te gooien, geld te besparen en slimmer te bewaren. De eigen site van de app: ", ", with more guides on its ": ", met meer tips op de "})):
    h = open(f, encoding="utf8").read()
    p = norm(re.search(r"<p>(Practical articles.*?)</p>", h, re.S).group(1)); q = p
    for a, b in m.items(): assert a in q, a; q = q.replace(a, b)
    T[p] = q
for f, t in (("privacy.html", "Privacy – Grounded Studio"), ("delete-data-circuittrace.html", "Je Circuit Trace-gegevens wissen – Grounded Studio"), ("buildexact-changelog.html", "BuildExact: wijzigingen – Grounded Studio"),
             ("freshgarant-changelog.html", "FreshGarant: wijzigingen – Grounded Studio"), ("blog/buildexact.html", "BuildExact blog: materiaal, kosten en bouwtips – Grounded Studio"),
             ("blog/freshgarant.html", "FreshGarant blog: minder weggooien en langer houdbaar – Grounded Studio"), ("blog/circuit-trace.html", "Circuit Trace blog – Grounded Studio")):
    T[norm(re.search(r"<title>(.*?)</title>", open(f, encoding="utf8").read(), re.S).group(1))] = t
json.dump(T, open("tools/lang_nl.json", "w", encoding="utf8"), ensure_ascii=False, indent=0)
print(len(T))
