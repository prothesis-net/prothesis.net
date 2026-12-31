# prothesis.net — page content (v3, 2026-10-20)

> **Changed 2026-12-15 (Albert's rulings):** the site writes "and", never "&", and shows no em-dashes in page text (code comments aside). Home title: *Prothesis: Hear God in His Word, with the Dove’s Path App*; About title uses an en dash. Where this file or `CONTENT.md` still says to keep "&" or shows an em-dash in page wording, the pages are right and this note wins. Record: `marketing/website/ampersand-to-and-2026-12-15/README.md` in the Prothesis repo.

Build the pages from this text exactly. Do not rewrite, shorten, reorder or "improve" any sentence. These are Albert's words as he left them in the v3 layout decks on 2026-10-20 (desktop and mobile agree; where line breaks differ, they are layout only).

**How to read this file.**
- Everything in a `[NOTE: …]` is an instruction to the builder and is **never shown on the page**.
- `##` lines are builder labels (chapter names) and are **not** shown.
- A `#` line that names a file — `# Home page (…)`, `# Privacy page (…)`, `# Not-found page (…)` — and this file's own title are labels, not page text. Otherwise `#` is the page's one visible H1. `KICKER:` lines are the small uppercase chapter labels (shown, styled per BUILD.md).
- Keep every curly quote, apostrophe, en dash (–), em dash (—) and **&** exactly. Each "&" is tied to the word after it with a non-breaking space (`&amp;&nbsp;word`) so it never ends a line.
- `{LOGO}` means the logo image on its own line (BUILD.md, "The logo inline").

---

# Home page (`index.html`)

[NOTE: Browser tab title: `Prothesis`]

[NOTE: Meta description: `Prothesis helps people discover & live out their true purpose — the call to God Himself, & the call into their work — through a daily practice in His Word, in community with others. Greater Chicago area, Illinois.`]

## 1 · Opening — Navy

[NOTE: Logo `assets/img/logo-primary-light-tm.png`, alt "Prothesis", linked to `/`, at the top. Tagline beneath it. The golden arc across the bottom of the chapter.]

*Translation ignites purpose*

[NOTE: The line above is the tagline: Prothesis Scripture italic, Pure Gold. No closing period (Albert, 2026-10-20).]

# Discover & live out your true purpose.

## 2 · The question — Navy

Most of us live by whatever drives us hardest.

The next deadline, the next role, the next thing that has to get done. Over the years a life gets assembled out of other people’s demands, but underneath it sits a quieter question:

Is there a reason I am here, & does my work have anything to do with it?

[NOTE: The question above is set large, italic, Pure Gold.]

Prothesis exists for that question.

## 3 · Calling — Royal Purple

KICKER: Calling

> “Calling is the truth that God calls us to Himself so decisively that everything we are, everything we do, and everything we have is invested with a special devotion and dynamism lived out as a response to His summons and service.”
>
> — Os Guinness, *The Call*

**First, the call to God Himself.**
The personal relationship with Jesus from which everything else follows.

**Second, the call into your work.**
The specific work Christ has for you, which only makes sense in the light of the First.

[NOTE: The two calls sit side by side on desktop, stacked on phones. Each: the bold line, then the sentence beneath. "First" is capitalised in "the light of the First" on purpose.]

Prothesis helps people discover both, & live them out together.

## 4 · Meaning comes from His Word — Living Water

KICKER: Meaning comes from His Word

Translation ignites purpose.

[NOTE: This headline keeps its period (Albert, 2026-10-20). Only the tagline under the logo drops it.]

It is an old word, & it means more than words.

***translatio***
Latin: *trans*, across — *latus*, carried. **A carrying across.**

> “Who hath delivered us from the power of darkness, and hath translated us into the kingdom of His dear Son.”
>
> Colossians 1:13, KJV — Greek μεθίστημι (*methistēmi*): to move someone from one place to another

[NOTE: The verse words are Prothesis Scripture italic. μεθίστημι is the plain-serif Greek exception (BUILD.md). The verse keeps "and" — quotations are never changed to "&".]

That is what happens when His Word is read slowly & heard for yourself: meaning is carried across — from the page into a life, & from a life into its work. Purpose is not invented there. It is ignited.

And what is carried in is carried out.

[NOTE: The line above is set large and bold, standing alone.]

This is not a program. It is a word from Scripture, received each morning & walked out through the day — obeyed in the ordinary moments of life & work, hearing & doing held together. Heard for yourself, not borrowed from someone else’s answer. And not done alone: what one person hears is witnessed & carried by others, so that purpose, once found, is lived out in community.

{LOGO}
builds the software tools & gathers community for that practice.

Painting: Yudianto Prabowo

[NOTE: The painting credit — small quiet text at the foot of the chapter (BUILD.md, "Backgrounds").]

## 5 · Our first app — Navy

KICKER: Our first app: Dove’s Path — coming soon (heading ruled by Albert 2026-11-07)

Hearing God by reflecting on His Word, & holding on to what He speaks to you, in your life & in your work.

Leave your email & we’ll invite you to the beta when a place opens.

Which phone do you use?
( ) iPhone — join the beta
( ) Android — coming later

Sign up for the beta

[NOTE: Changed 2026-11-19 from "…we’ll let you know when it’s ready." / "Join the waitlist": Albert, "yes waitlist be beta sign-up. do that now". The new wording is Claude's draft, waiting for his approval.]

[NOTE: "Sign up for the beta" is the button of the waitlist form (2026-10-23): an email field (placeholder "you@example.com", read aloud as "Email address") beside the button, on phones above it. It posts to the waitlist Worker; see BUILD.md. After sending, the form is replaced by "Thank you. Please check your inbox and confirm your email." Messages if something is wrong: "That doesn’t look like an email address. Please check it." / "Too many tries just now. Please wait a few minutes and try again." / "Something went wrong. Please try again, or write to contact@prothesis.net." No product or app name anywhere — it is held until the trademark is settled.]

*We’ll only write to you about this phone app. Unsubscribe any time. For ages 13 and up.* – Privacy

[NOTE: "For ages 13 and up." added 2026-11-19 (Albert: "yes put in small print").]

[NOTE: "iPhone" in the ask line and "The beta is for iPhone only. Android will come later." in the small print added 2026-11-19. Albert: the beta sign-up is for iOS, App Store only; "Just say Android coming soon or later." He chose this wording (option A). "Later", not "soon": under the quiet launch (D84) the page promises no date.]

[NOTE: Same day, replaced by a required phone choice above the email field (Albert: two round "places where you can click … iOS with the notice that it's coming with the beta, and then Android, it's the notice that it will be coming later", "Required, yes iPhone & android"). The two choices carry the iPhone-only and Android-later message, so "iPhone" left the ask line and the iPhone sentence left the small print. Legend "Which phone do you use?"; choices "iPhone — join the beta" / "Android — coming later" (Claude's draft, waiting for his approval). Without a choice the browser asks for one; the Worker also refuses it ("Please choose iPhone or Android."). The Worker stores the choice; after confirming, Android sign-ups read "Thank you. You’re on the list. We’ll write when our first app comes to Android." Privacy "What we collect", "Why" and "Where it is kept" changed to match.]

[NOTE: 2026-12-31 (live, site 304fb9f): when Android is chosen, a line above the email box asks "What is the email for Google Play on your phone?" The Play invite works only for the phone's own Google account. Albert: "Okay, that's fine. Push it live."]

[NOTE: One line of small print under the button. "Privacy" links to `/privacy`.]

Painting: Yudianto Prabowo

[NOTE: The painting credit — small quiet text at the foot of the chapter (BUILD.md, "Backgrounds").]

## 6 · The name — Linen

KICKER: The name

πρόθεσις

Prothesis: a purpose set forth beforehand.

[NOTE: πρόθεσις very large, plain serif (BUILD.md). The line beneath: on desktop "Prothesis : a purpose set forth beforehand." may set the colon apart as in the deck; on phones "Prothesis" sits on its own line above "a purpose set forth beforehand." with no colon. Either way the word is plain "Prothesis" in the line's own type — not the logo.]

It is the word Scripture uses for God’s own purpose —
“called according to His purpose” – Romans 8:28
“the purpose of Him who works all things according to the counsel of His will” – Ephesians 1:11
It is also the word for the bread of the Presence, set continually before the Lord.

[NOTE: Four lines, each its own line. Only the words inside the quotation marks are Prothesis Scripture italic in Royal Purple; the quotation marks and "– Romans 8:28" / "– Ephesians 1:11" stay in Prothesis Basic, Navy.]

A purpose that is His, set before us, kept in His presence. That is what we are named for.

## 7 · Mission — Genesis Earth

KICKER: Mission

{LOGO}
equips called stewards to carry God’s wisdom & compassion into the marketplace.

1 transformed by understanding their consecrated purpose
2 living out God’s favor in the context of their work
3 multiplying God’s favor across industries, communities, & societies

[NOTE: A three-step ladder: each line with its number in Pure Gold bold, thin rules between.]

Painting: Yudianto Prabowo

[NOTE: The painting credit — small quiet text at the foot of the chapter (BUILD.md, "Backgrounds").]

## 8 · From the founder — Sea Cow

KICKER: From the founder

> “My relationship with Jesus changed when I read His Word — patiently — and God produced heartfelt meaning out of it. Including the work He called me into.”
>
> — Albert Lee, founder

## 9 · Close — Navy

What Prothesis is for is not better work, though the work changes. It is a person in whom Christ can be seen — heard, walked with, obeyed — shining His light in His people.

Christ magnified, in the ordinary places where people work.

[NOTE: The last line is the largest type on the page after the H1, Pure Gold. The dove/P mark `assets/img/mark-linen.png` sits large and faint in the bottom-right corner (decorative, `alt=""`).]

## 10 · Contact — Linen

KICKER: Contact

Prothesis LLC is based in the greater Chicago area, Illinois.

Write to us: contact@prothesis.net

[NOTE: The email address is a `mailto:` link.]

## Footer

Prothesis LLC – Greater Chicago area, Illinois – contact@prothesis.net – © 2026 Prothesis LLC – Privacy

[NOTE: "contact@prothesis.net" is a `mailto:` link; "Privacy" links to `/privacy`. The same footer appears on every page.]

---

# Privacy page (`privacy.html`, reached at `/privacy`)

[NOTE: Browser tab title: `Privacy – Prothesis`. The short Navy band (logo linked to `/`, tagline, golden arc) and the same footer as the home page. "Privacy" below is this page's H1. This page's wording was approved 2026-10-19; "What we collect" and "Where it is kept" were changed for the waitlist form and approved by Albert 2026-10-23.]

# Privacy

*Last updated: 19 November 2026*

**Who we are.** This website belongs to Prothesis LLC, based in the greater Chicago area, Illinois. You can reach us at contact@prothesis.net.

**What we collect.** This website does not use cookies, analytics or trackers. If you sign up for our beta, we collect the email address you give us and which phone you use (iPhone or Android).

**Why.** We use your email only to invite you to the beta of our app, to tell you when it is ready and to send occasional news about it. We ask which phone you use so that we invite only iPhone users to the beta, and write to Android users when the app comes to Android. We do not sell, rent or share your email with anyone else.

**Where it is kept.** Sign-ups are stored with Cloudflare, which runs the sign-up for us, and the emails we send come from our Microsoft account. We keep your email address, which phone you use, when you signed up and when you confirmed. To stop abuse, we briefly keep a scrambled form of your internet address, deleted within the hour.

**Your choices.** You can ask us to remove your email at any time by writing to contact@prothesis.net, and every email we send will include a way to unsubscribe.

**Changes.** If this page changes, we will update the date at the top.

---

# Not-found page (`404.html`)

[NOTE: Browser tab title: `Page not found – Prothesis`. The short Navy band and the footer.]

# This page doesn’t exist.

Return home

[NOTE: "Return home" links to `/`.]

---

# Guides (`dovespath/guidepost/`, added 2026-12-29)

[NOTE: Shown as Guidepost until 2026-12-30 (Albert: "change it to Guides"). The addresses keep `guidepost`.]

Short written answers under Dove’s Path. Outward copy: Dove’s Path, never the codename; "and", not "&"; no em-dashes.

## Index (`dovespath/guidepost/index.html`, reached at `/dovespath/guidepost/`)

# Guides

Short, plain answers for anyone wondering how to hear God in His Word.

[NOTE: One card per article, in the order Albert ruled 2026-12-30 (not newest first). Each card: the article title, one sentence, and the reading time. No dates, tags or counts.]

Card 1: **How to Read the Bible: Consider Lectio Divina** · You can hear God and be with Him in His Word. One old way: a short passage, read slowly, more than once. · 5 minute read
Card 2: **How to Hear God’s Voice in His Word** · Start with His Word, read slowly, and pause. The morning I realized I could hear Him. · 4 minute read
Card 3: **Where to Start Reading the Bible** · Open a Gospel, and take one short passage. You don’t have to begin at page one. · 3 minute read
Card 4: **Lectio Divina Steps: A Simple Way to Begin** · Read, reflect, respond, rest. Four steps, and what my first time was like. · 3 minute read
Card 5: **How to Understand the Bible: Read Less, Slowly** · Read less, and stay with it longer. Notice three things. · 3 minute read
Card 6: **How to Get Closer to God: Just to Be with Him** · The morning in Exodus 33 when all I was asking God for was just to be with Him. · 3 minute read
Card 7: **How to Trust God When You Can’t See What’s Next** · I did not know what was ahead. All I knew was that I needed His presence. · 3 minute read

[NOTE: Six more articles went live 2026-12-30 (Albert: "Publish all six"). Their words are not copied here; each has its own file in the vault folder `marketing/website/guides-article-drafts-2026-12-30/`, built by `publish_all.py` there.]

## First article (`dovespath/guidepost/how-to-read-the-bible/index.html`)

**How to Read the Bible: Consider Lectio Divina**, by Albert Lee. Published 2026-12-29.

[NOTE: The article's words are not copied here. Their source is `article-live-2026-12-30.md` in the vault (the shorter version; the 2026-12-29 long version is `article-draft-clean-2026-12-29.md`), at `marketing/website/article-reading-the-bible-lectio-divina-2026-12-14/`; the page is built from that file (see BUILD.md). Change the words there, then rebuild. Albert's own words and rulings for it are in `interview-albert-2026-12-29.md` beside it.]

[NOTE: Behind the index page: a faint drawing of a post at a crossroads, no words on its arms.]

Top of both Guides pages: the Dove’s Path mark, GUIDES, and the line *Hear Jesus in His Word.*

## Doors into Guides

- The menu in the header on every page: The Story, Dove’s Path, Guides, About. (The home page also shows the Dove’s Path wordmark beside the menu.)
- The Dove’s Path page, at the foot of the practice band: *New to Lectio Divina? Read the guide →* (to the first article).
- The footer on every page: Guides, after About.
- `dovespath.app/guidepost` forwards to the index.
