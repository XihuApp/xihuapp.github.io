"""Builds the site's HTML pages. Edit the text here, then run: python3 tools/build.py

Name and address live in two lines below, so renaming the app is a one-line change.
GitHub Pages serves the generated files in the repo root as they are; no build step runs there.
"""
import json, html, datetime, hashlib, pathlib, re

NAME = 'Xihu'
BASE = 'https://xihuapp.github.io/'
EMAIL = 'tridipchoudhury88@gmail.com'
FORM = 'https://forms.gle/4M3XUwQqzv2aZK7w6'
DEV = 'Tridip Choudhury'
UPDATED = '31 December 2026'
ROOT = pathlib.Path(__file__).resolve().parent.parent

def fresh(text):
    """Adds ?v=<fingerprint> to our own css, scripts and pictures, so a browser never shows an old copy."""
    def tag(m):
        f = ROOT / m.group(2)
        return m.group(0) if not f.exists() else f'{m.group(1)}{m.group(2)}?v={hashlib.md5(f.read_bytes()).hexdigest()[:8]}"'
    return re.sub(r'((?:src|href|data-\w+)=")((?:assets/[\w./-]+|style\.css))"', tag, text)

def esc(s): return html.escape(s, quote=True)

def page(file, title, desc, kind, body, extra_ld=None, social_alt=None):
    url = BASE + ('' if file == 'index.html' else file)
    graph = [
        {'@type': 'WebSite', '@id': BASE + '#website', 'url': BASE, 'name': NAME, 'inLanguage': 'en', 'publisher': {'@id': BASE + '#creator'}},
        {'@type': 'Person', '@id': BASE + '#creator', 'name': DEV, 'url': BASE + 'about.html'},
        {'@type': kind, '@id': url + '#page', 'url': url, 'name': title, 'description': desc, 'inLanguage': 'en',
         'isPartOf': {'@id': BASE + '#website'}, 'about': {'@id': BASE + '#app'}},
    ] + (extra_ld or [])
    alt = social_alt or f'{NAME}: learn to read and write Assamese letters on a river map.'
    out = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{url}">
<meta name="theme-color" content="#F7FAFC">
<meta property="og:type" content="website"><meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}assets/social-preview.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{esc(alt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}"><meta name="twitter:image" content="{BASE}assets/social-preview.jpg">
<link rel="icon" href="favicon.png" type="image/png"><link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preload" href="assets/baloo-da-2-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">{json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><a href="./" class="brand"><img src="assets/icon.png" width="38" height="38" alt="">{NAME}</a>
<nav aria-label="Main"><a href="./#inside">The app</a><a href="about.html">About</a><a href="support.html">Support</a></nav></header>
<main id="main"{' class="prose"' if file != 'index.html' else ''}>
{body.strip()}
</main>
<footer>{NAME} · Made by {DEV} · <a href="about.html">About</a> · <a href="privacy.html">Privacy</a> · <a href="support.html">Support</a></footer>
</body>
</html>
'''
    (ROOT / file).write_text(fresh(out), encoding='utf-8')
    return url

APP = {
    '@type': 'MobileApplication', '@id': BASE + '#app', 'name': NAME, 'url': BASE,
    'description': 'An app for all ages, with children in mind, for learning to read and write the Assamese alphabet: trace letters along the Brahmaputra, hear them, play short games, read Assamese folk tales and discover facts about Assam.',
    'applicationCategory': 'EducationalApplication', 'operatingSystem': ['iOS', 'Android'],
    'inLanguage': ['en', 'as'], 'author': {'@id': BASE + '#creator'},
    'audience': {'@type': 'PeopleAudience', 'suggestedMinAge': 4},
    'teaches': 'Reading and writing the Assamese alphabet (অসমীয়া বৰ্ণমালা)',
    'image': BASE + 'assets/icon.png',
    'screenshot': [BASE + f'assets/{s}.jpg' for s in ('river', 'read', 'family', 'explainer', 'stories', 'facts')],
}

FAQ = [
    (f'What is {NAME}?', f'{NAME} is an app for anyone starting out, most of all children, to learn to read and write the Assamese alphabet. Each letter sits on a lily pad along the Brahmaputra: you hear it, trace it with a finger, meet a word that starts with it and play a short game. Reviews on river islands bring back letters from earlier units so they stick.'),
    ('Why is it called Xihu?', 'Xihu (শিহু, said roughly “hee-hoo”) is what people in Assam call the Ganges river dolphin, which lives in the Brahmaputra and is Assam’s state aquatic animal. In the app, Xihu is the friendly guide who swims along the river of letters.'),
    ('Who is it for?', 'Anyone who wants to read Assamese, at any age. We expect most learners to be children who hear Assamese at home, a lot or only a little, often outside Assam. When you add a learner, the app asks how much Assamese they hear and gives more help with meanings, or more of a challenge. Younger children can play with a grown-up, and adults learning the script are just as welcome.'),
    ('Which letters are in the beta?', 'The vowels অ to ঔ and the first row of consonants, ক খ গ ঘ ঙ. More units, the rest of the consonants, vowel signs, numbers and joined letters will follow.'),
    ('How are the letters taught?', 'Every letter follows the same short path: listen, watch the strokes, trace them, find the letter and its word, then a quick test. A grown-up can let a child who already knows a letter take the test straight away.'),
    ('When does my child start reading real words?', 'From the first unit. Once every letter in a word is learnt, the learner reads it before hearing it: tap the letters, then pick the picture. The first is আই (mother). There are only a couple of words in the beta, and more open as letters are added.'),
    ('Can family record their own voices?', 'Yes, in the next beta update. A grown-up can record Aita, Koka or anyone the learner loves saying “well done”, or a lesson word, or add a voice note they sent. You can switch between their voice and the app’s original voice at any time. The recordings stay on the phone and can be deleted at any time.'),
    ('What are Aita’s stories?', 'Five folk tales from Burhi Aair Xadhu, the collection Lakshminath Bezbaroa published in 1911, retold in simple English. Aita means grandmother in Assamese.'),
    ('Does the app have ads, accounts or tracking?', 'No. There are no ads, no accounts, no analytics or tracking SDKs, and the app does not connect to the internet to work. Progress and family recordings stay on the phone.'),
    ('Does it work offline?', 'Yes. Everything is inside the app. Only the grown-ups links (email, this website) open outside it, behind a simple times-table question.'),
    ('Can brothers and sisters share one phone?', 'Yes. Up to 5 learners can each have their own progress on one phone. Tap your picture on the river to switch or add one.'),
    ('Is it free?', 'Yes. All 52 letters, all the stories and family recordings are open, for every learner on the phone. There is nothing to buy, no subscription and no ads.'),
    ('Who made it?', f'{DEV}, an independent developer and a parent who wanted his own child to read Assamese. Letters, words and stories are being checked with Assamese teachers.'),
    ('Where can I get it?', f'It is in beta testing on iPhone and Android. To join, write to {EMAIL}.'),
]

letters_in = 'অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক খ গ ঘ ঙ'.split()
letters_soon = 'চ ছ জ ঝ ঞ'.split()

index_body = f'''
<section class="hero"><div>
<p class="eyebrow">Learn to read Assamese</p>
<h1><span class="as" lang="as">অ আ ই ঈ</span>One letter at a time, down the Brahmaputra.</h1>
<p class="intro">{NAME} is a calm, playful way to learn the Assamese alphabet, for children and anyone else starting out: hear each letter, trace it with a finger, and meet a word for it.</p>
<p>Then curl up with Aita’s stories, old tales from Assam, or tap a bridge on the river to find out where it really is.</p>
<a class="button" href="mailto:{EMAIL}?subject={NAME}%20beta">Join the beta ↗</a>
<p class="status">In beta testing on iPhone and Android.</p>
<ul class="pills"><li>No ads</li><li>No account</li><li>No tracking</li><li>Works offline</li><li>Up to 5 learners</li></ul>
</div><figure class="phone"><div id="demo" class="demo" data-join="mailto:{EMAIL}?subject={NAME}%20beta" data-stories="assets/stories.jpg" data-facts="assets/facts.jpg"><img src="assets/river.jpg" width="590" height="1278" fetchpriority="high" decoding="async" alt="The river map: letters on lily pads along the Brahmaputra, with Xihu the dolphin beside the next one."></div><figcaption>The river. Every letter is a lily pad.<span id="demo-note" hidden> Try it: tap <span lang="as">অ</span>, hear it, then trace it with your finger. The recordings are by the maker’s family.</span></figcaption></figure></section>

<section id="inside" class="section"><p class="eyebrow">What’s inside</p><h2>A real path through the alphabet.</h2>
<div class="features">
<div><span class="dot as" lang="as">অ</span><h3>Hear, trace, play.</h3><p>Each letter: listen to it, watch the strokes, trace them, find it among others, meet a word for it. Five minutes, then a lotus.</p></div>
<div><span class="dot as" lang="as" style="font-size:17px">আই</span><h3>“I can read it!”</h3><p>As soon as the letters are learnt, they become a real word. You read it first, then hear it. The first one is আই, mother.</p></div>
<div><span class="dot">♪</span><h3>Family voices.</h3><p>Record Aita or Koka saying “well done!” and hear it after a letter. Recordings never leave the phone.</p></div>
<div><span class="dot">⇄</span><h3>Speaks a lot, or just a little?</h3><p>Say how much Assamese the learner hears at home. With little, they get English meanings and more practice with words; with lots, a bit more of a challenge.</p></div>
<div><span class="dot">⟲</span><h3>Practice that sticks.</h3><p>Islands on the river review the unit, and bring back letters from every unit before it, weakest first. Learning by heart, gently.</p></div>
<div><span class="dot">i</span><h3>Assam, hidden in the map.</h3><p>Tap the Dhola-Sadiya bridge, a chang ghar, a meji or the gamosa by the river: each opens a small, checked story about Assam.</p></div>
<div><span class="dot">☾</span><h3>Aita’s stories.</h3><p>Five tales from Lakshminath Bezbaroa’s Burhi Aair Xadhu, retold in simple English, with night-time pictures and the lesson at the end.</p></div>
<div><span class="dot">?</span><h3>Assam facts.</h3><p>The one-horned rhino, Majuli, muga silk, the gibbons of Hollongapar: ten facts to collect, each with its source.</p></div>
<div><span class="dot">♥</span><h3>Made for families.</h3><p>Up to five learners on one phone, each with their own river and stickers. A weekly card shows grown-ups what was learnt.</p></div>
</div><p class="note">“I can read it!”, family voices and the weekly card arrive with the next beta update.</p></section>

<section class="section"><p class="eyebrow">The letters</p><h2>In the beta: the vowels and the <span class="as" lang="as">ক</span> row.</h2>
<div class="letters" lang="as">{''.join(f'<span>{l}</span>' for l in letters_in)}{''.join(f'<span class="soon">{l}</span>' for l in letters_soon)}</div>
<p class="note">Green: in the beta. Pale: coming next, with the rest of the consonants, vowel signs (বাৰাখৰী), numbers and joined letters.</p></section>

<section id="preview" class="section"><p class="eyebrow">A look inside</p><h2>Real screens from the app.</h2>
<div class="screens">
<figure><img loading="lazy" decoding="async" src="assets/read.jpg" width="590" height="1278" alt="The word আই shown in large letters above three pictures: a woman, a brick and a mango."><figcaption>Read it, then pick its picture.</figcaption></figure>
<figure><img loading="lazy" decoding="async" src="assets/family.jpg" width="590" height="1278" alt="Family voices, for grown-ups: well-done messages from Aita and Koka, and buttons to add more."><figcaption>Aita and Koka, in the app.</figcaption></figure>
<figure><img loading="lazy" decoding="async" src="assets/week.jpg" width="590" height="1278" alt="A card for grown-ups: days played, new letters and words read in the last 7 days."><figcaption>The week, for grown-ups.</figcaption></figure>
<figure><img loading="lazy" decoding="async" src="assets/explainer.jpg" width="590" height="1278" alt="A sheet about the Dhola-Sadiya Bridge, named after Bhupen Hazarika, opened by tapping the bridge."><figcaption>Tap a bridge: Dhola-Sadiya.</figcaption></figure>
<figure><img loading="lazy" decoding="async" src="assets/stories.jpg" width="590" height="1278" alt="Aita’s stories: a lamp in the night and a list of folk tales, starting with Long-Legs."><figcaption>Aita’s stories, by lamplight.</figcaption></figure>
<figure><img loading="lazy" decoding="async" src="assets/facts.jpg" width="590" height="1278" alt="An Assam fact card about Umananda, the tiny Peacock Island in the Brahmaputra."><figcaption>Facts to collect.</figcaption></figure>
</div></section>

<section class="section faq"><p class="eyebrow">Questions families ask</p><h2>A small explanation.</h2>
{''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in FAQ)}
</section>

<section class="closing"><p class="eyebrow">{NAME}</p><h2><span class="as" lang="as">শিহু</span>, the river dolphin.</h2><p>Xihu is the Assamese name for the Ganges river dolphin, Assam’s state aquatic animal. In the app, Xihu swims beside every learner down the Brahmaputra, waiting at the next letter. Made by {DEV} for his own child, and for everyone with a bit of Assam in the family. Questions or ideas? <a href="support.html">Get in touch.</a></p></section>
<script src="assets/demo.js" defer></script>
'''

faq_ld = {'@type': 'FAQPage', '@id': BASE + '#faq', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ]}

page('index.html', f'{NAME}: Learn the Assamese Alphabet for All Ages (No Ads)',
     'Learn to read and write Assamese letters, for children and all ages: hear, trace and play along the Brahmaputra, plus Aita’s folk tales and Assam facts. No ads, accounts or tracking.',
     'WebPage', index_body, [APP, faq_ld])

about_body = f'''
<p class="eyebrow">About</p><h1>Why {NAME}?</h1>
<p class="intro">Some children hear Assamese every day but can’t read it. Others know only a few words, the ones Aita uses on the phone. {NAME} is for both.</p>
<p>Tell it how much Assamese your child hears at home, and it gives more help with meanings, or more of a challenge. They learn to read one letter at a time, and pick up words along the way.</p>
<h2>What it does</h2>
<p>Letters sit on lily pads along the Brahmaputra, from Sadiya to Jogighopa. Each unit starts at a real bridge: Dhola-Sadiya, Bogibeel, Kolia Bhomora, Saraighat, Naranarayan Setu. Along the banks are things from Assam to tap and learn about: a chang ghar, Majuli, a meji for Magh Bihu, pitha, Bihu dancers, Kanaklata, the songs of Bhupen Hazarika and Zubeen Garg, and the gamosa.</p>
<p>Every letter follows the same short path: listen, watch, trace, find, and a quick test. Review islands bring back earlier letters so nothing is forgotten.</p>
<h2>Content</h2>
<p>Letters, stroke order, words and stories are being checked with Assamese teachers and can change during the beta. Aita’s stories are retold in English from Lakshminath Bezbaroa’s Burhi Aair Xadhu (1911); Assamese narration by family members is being recorded. Facts and explainers list their sources in the app. Text was drafted with AI assistance and checked and edited by people.</p>
<h2>The maker</h2>
<p>{DEV} is an independent developer and a parent. He also made <a href="https://timeflewapp.github.io/">TimeFlew</a>. Contact: <a href="mailto:{EMAIL}">{EMAIL}</a>.</p>
<p class="note">Headings use Baloo Da 2 (SIL Open Font License, <a href="assets/OFL.txt">licence</a>).</p>
'''
page('about.html', f'About {NAME}: Assamese Letters, Stories & the Maker',
     f'Why {NAME} exists, how it teaches the Assamese alphabet along the Brahmaputra, where its stories and facts come from, and who made it.',
     'AboutPage', about_body)

support_body = f'''
<p class="eyebrow">Support</p><h1>Help with {NAME}</h1>
<p class="intro">Ideas, a bug, or a letter that doesn’t look right? Tell us in the <a href="{FORM}">feedback form ↗</a> (two minutes, no sign-in), or write to <a href="mailto:{EMAIL}?subject={NAME}%20support">{EMAIL}</a>. Screenshots help.</p>
<p><a class="button" href="{FORM}">Share feedback ↗</a></p>
<h2>Beta testers</h2>
<p>Thank you! In the app, tap your picture on the river, then under “For grown-ups”: <b>Share feedback</b> opens the same form, and <b>Report a problem by email</b> opens your email with the app version filled in. You can also use TestFlight’s or Google Play’s own feedback.</p>
<h2>Common questions</h2>
<details><summary>The letters sound strange or English-like.</summary><p>During the beta, letters without a family recording yet are read by the phone’s own voice, which doesn’t speak Assamese well. Recordings are being added unit by unit.</p></details>
<details><summary>There is no sound.</summary><p>On iPhone, {NAME} follows the silent switch: switch it off silent and turn the volume up. On Android, turn the media volume up. Also check that no Bluetooth headphones or speaker are connected elsewhere. Game sounds (taps, pops, cheers) can be switched off under “For grown-ups” → Sound effects; letters and words are always spoken.</p></details>
<details><summary>Why are some lotuses wilting?</summary><p>Letters come back on a schedule so they stick: a little later, the next day, a few days later, then weeks later. When a learnt letter is due, its lotus wilts. A short warm-up before the next letter, or the “Revive” button on the river, brings it back to bloom. Nothing is lost if a lotus wilts.</p></details>
<details><summary>My child already speaks Assamese (or hardly hears it).</summary><p>Tap your child’s picture, then under “For grown-ups” choose how much Assamese they hear at home. Children who hear lots get fewer English meanings and more “which letter does this word start with?”; children who hear little get English help and more practice with Assamese words.</p></details>
<details><summary>How do I record Aita or Koka?</summary><p>In the next beta update: tap your child’s picture, then under “For grown-ups” choose Family voices. Tap “Record a message”, say something kind, choose who is speaking and save. You can keep up to 10 messages, and record any lesson word in your own voice.</p></details>
<details><summary>How do I go back to the app’s original voice?</summary><p>In the next beta update: in Family voices, each recorded word has a switch between the family’s voice and the original, and “Well done!” has one switch for all its messages. “Use original voices” switches them all. Your recordings are kept until you delete them.</p></details>
<details><summary>A family voice note won’t play.</summary><p>Some chat apps save voice notes in a format an iPhone can’t play, and Xihu tells you when that happens. Play the note on another phone and record it in Xihu instead.</p></details>
<details><summary>The microphone is off for Xihu.</summary><p>Open the phone’s Settings, find Xihu and switch the microphone on. Xihu uses it only while a grown-up records a family voice.</p></details>
<details><summary>How do I add a brother or sister?</summary><p>Tap your picture on the river, then “Add a brother, sister or friend”. One phone holds up to 5 learners. Switch between them in the same place.</p></details>
<details><summary>How do I see the quick tour again?</summary><p>Tap your picture on the river, then “Show me around”.</p></details>
<details><summary>A letter is locked.</summary><p>Letters open in order along the river. A child who already knows a letter can take the test straight away from the letter’s card.</p></details>
<details><summary>How do I add the letter widget?</summary><p>Tap your child’s picture, then under “For grown-ups” tap <b>Add the widget</b>: a small phone shows each step, and on Android the app can add it for you. Or do it yourself: touch and hold an empty spot on the home screen, tap Edit → Add Widget (iPhone; + on older ones) or Widgets (Android), find {NAME} and add “Letter of the day”.</p></details>
<details><summary>Can {NAME} remind us to practise?</summary><p>Yes, in the next beta update. Tap your child’s picture, then under “For grown-ups” switch on <b>Daily reminder</b> and choose a time. It shows only on days without practice, makes no sound, and stops by itself if the app isn’t opened for two weeks.</p></details>
<details><summary>How do I get the latest version?</summary><p>The app tells a grown-up when a newer version is in the store, with an <b>Update</b> button on the river and in the profile. You can also turn on automatic updates in the App Store or Google Play. The version you have is at the bottom of the profile.</p></details>
<details><summary>How do I start over?</summary><p>Progress is kept only on the phone. Deleting the app deletes it. We can’t restore it, because we never receive it; your phone’s own backup may.</p></details>
<details><summary>A word, spelling or stroke order is wrong.</summary><p>Please tell us. Assamese is taught a little differently in different places; we want the version teachers in Assam use.</p></details>
<p class="note">Privacy: see the <a href="privacy.html">privacy policy</a>. If you write to us, only include what’s needed; please don’t send children’s details.</p>
'''
page('support.html', f'{NAME} Support: Help, Beta Feedback & Contact',
     f'Get help with {NAME}: sound, family voices, adding learners, the tour, the widget and locked letters. Send beta feedback or contact the developer.',
     'ContactPage', support_body)

privacy_body = f'''
<p class="eyebrow">Privacy</p><h1>Privacy policy</h1>
<p>App: {NAME} (iOS and Android)<br>Developer: {DEV}<br>Contact: <a href="mailto:{EMAIL}">{EMAIL}</a><br>Effective: {UPDATED}</p>
<p class="intro">Short version: {NAME} collects nothing. There are no accounts, ads, analytics or tracking, and the app works without the internet. What you or your child do in the app stays on the phone.</p>
<h2>For all ages, with children in mind</h2>
<p>Anyone who wants to learn to read Assamese can use {NAME}, at any age. We expect that most of the people using it will be children, so we built the whole app to be safe for them, and everyone gets the same protection. We do not collect, use or share personal information from children or anyone else. There is no sign-up, no chat, no social features, no advertising, no in-app links a child can follow without a grown-up, and no third-party SDKs that collect data. This is how we meet Google Play’s Families Policy, COPPA in the United States and the GDPR in Europe.</p>
<h2>What stays on the phone</h2>
<ul>
<li>Each learner’s name (a first name or nickname is enough) and chosen picture.</li>
<li>Progress: letters learnt and their stars, reviews passed, stories read, facts found, the days the app was used, and whether the quick tour has been seen.</li>
<li>Family voices, if a grown-up chooses to add them: short recordings, or voice notes picked from the phone, of a family member saying “well done” or a lesson word, and who is speaking (for example “Aita”).</li>
<li>For the home-screen widget: which letter to show today, shared only with the app’s own widget on the same phone.</li>
</ul>
<p>This is kept in the app’s private storage on the device. It is never sent to us or anyone else. We cannot see it, recover it or delete it remotely.</p>
<h2>What we don’t do</h2>
<ul>
<li>No camera access, and no recording of anyone’s answers: the app never listens during lessons.</li>
<li>No location, contacts, photos or advertising identifiers.</li>
<li>No analytics, crash-reporting or advertising SDKs.</li>
<li>No network requests, except the daily check for a new version described below. Letters, sounds, stories and pictures are bundled inside the app. Spoken letters use recordings in the app or the phone’s built-in voice, on the device.</li>
</ul>
<h2>Family voices and the microphone</h2>
<p>A grown-up can record a family member’s voice for a learner to hear in the app. This is optional and sits behind the grown-ups question. The phone asks for permission the first time a grown-up taps Record. The microphone is on only while recording, never in the background. Recordings are kept in the app’s private storage on the phone; we never receive them. A grown-up can delete each one in the app at any time. Please record someone only if they agree.</p>
<h2>Daily reminder</h2>
<p>A grown-up can switch on a daily reminder. It is off at first. The phone itself makes and shows these notes from the progress saved on it; nothing is sent to us or anyone else, and the app has no push messages. The notes don’t include the learner’s name. Switch it off in the app or in the phone’s settings.</p>
<h2>Checking for a new version</h2>
<p>At most once a day, the app asks the store it came from whether a newer version of {NAME} is out, so it can tell a grown-up. On iPhone it asks Apple’s public App Store lookup, and the request contains only the app’s own identifier. On Android it asks Google Play, on the phone. Apple and Google may receive ordinary request information, such as an IP address, and handle it under their own privacy policies. Nothing about the learner, their progress or any recordings is sent, and we receive nothing. Without the internet, the check is skipped.</p>
<h2>Links for grown-ups</h2>
<p>The profile has a “For grown-ups” section with links to a feedback form, to email us, and to this website. Each is behind a times-table question so children don’t open them by accident. Once you leave the app, your browser or email provider handles the request. The feedback form is a Google Form: it does not collect email addresses or require sign-in, and Google processes it under <a href="https://policies.google.com/privacy">Google’s privacy policy</a>. If you fill it in or email us, we receive only what you choose to send and use it only to reply and improve the app. Please don’t include children’s details.</p>
<p>A grown-up can also share a short text about a learner’s week through the phone’s share sheet, behind the same question. The learner’s name is left out unless the grown-up switches it on. “Tell another family” shares only a link to this website.</p>
<h2>Payments</h2>
<p>There are none: Xihu sells nothing at the moment, and everything in it is open.</p>
<h2>Beta testing</h2>
<p>Beta versions are distributed through Apple TestFlight and Google Play testing. Apple and Google may collect crash reports, device information and feedback you choose to send, under their own privacy policies; the app adds nothing of its own.</p>
<h2>Deleting data</h2>
<p>Deleting the app deletes everything it stored. Your phone’s own backup (iCloud or Google) may include the app’s progress and family recordings, so they can return on a new phone. You control that in your phone’s settings.</p>
<h2>Changes</h2>
<p>If a future version changes any of this (for example, an optional cloud backup), we will update this page and the store listings before it ships, and ask for a parent’s consent where the law requires it.</p>
<h2>This website</h2>
<p>This website is hosted on GitHub Pages, which logs visitors’ IP addresses for security. The site has no advertising, analytics or cookies. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>.</p>
'''
page('privacy.html', f'{NAME} Privacy Policy: No Data Collected, Safe for Children',
     f'{NAME} collects no personal data: no accounts, ads, analytics or tracking, and no internet needed. Progress stays on the phone. For all ages, and built to be safe for children.',
     'WebPage', privacy_body)

notfound = f'''<p class="eyebrow">404</p><h1>This lily pad is empty.</h1><p class="intro">The page you were looking for isn’t here. <a href="./">Back to the river.</a></p>'''
page('404.html', f'Page not found · {NAME}', f'This page of the {NAME} website does not exist.', 'WebPage', notfound)

pages = ['', 'about.html', 'support.html', 'privacy.html']
today = datetime.date.today().isoformat()
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'  <url><loc>{BASE}{p}</loc><lastmod>{today}</lastmod></url>\n' for p in pages) + '</urlset>\n', encoding='utf-8')
(ROOT / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {BASE}sitemap.xml\n', encoding='utf-8')
(ROOT / 'llms.txt').write_text(f'''# {NAME}

> {NAME} is an app for all ages, with children as the likely main users (iOS and Android, in beta), for learning to read and write the Assamese alphabet. Letters are taught along a map of the Brahmaputra river: hear, trace, find and test each letter, with reviews that repeat earlier units; learners then read real words made of the letters they know, and families can record their own voices (kept on the phone). It also has Aita's stories (folk tales from Lakshminath Bezbaroa's Burhi Aair Xadhu, retold in English) and collectable facts about Assam. No ads, accounts, analytics or tracking; works offline. Made by {DEV}.

- [Home]({BASE}): what the app does, letters in the beta, FAQ
- [About]({BASE}about.html): why it exists, content sources, the maker
- [Support]({BASE}support.html): help and beta feedback
- [Privacy]({BASE}privacy.html): collects no data; for all ages, built to be safe for children
''', encoding='utf-8')
print('Built', len(pages) + 1, 'pages for', BASE)
