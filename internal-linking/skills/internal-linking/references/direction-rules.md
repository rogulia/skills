# Direction rules (§1)

Everything here is the author's method `[A]`, not an official standard. See the notice in `../SKILL.md`.

## 1.1 The core rule: everything supports the target pages

Divide every public page into two classes.

- **Target pages:** where the commercial action is expected (sign-up, purchase, pricing, the product itself, the
  API or integration entry, the dashboard, checkout). They are the destinations. They are also the primary home of
  the topics they own.
- **Supporting pages:** everything that attracts, explains or reassures (SEO landing pages, FAQ, blog, comparison
  pages, glossary or help pages, use-case pages, localized keyword pages). Their job is to capture attention or
  search intent and funnel it inward to a target page.

The rule:

- A **supporting page links to target pages**, and sideways to sibling supporting pages for topic clustering. That
  is its purpose: catch the intent, then hand the visitor to where they convert.
- A **target page does not link out to supporting pages.** No inline-prose link, no "see also", no CTA, no footer
  entry pointing from a target page back to a landing, blog or FAQ page.

Picture a watershed. Tributaries (landings, FAQ, blog) flow down into the river (the conversion pages). Water does not flow uphill.

## 1.2 Why (the author's reasoning)

These are business arguments, not documented engine behaviour.

- **Link emphasis should accumulate on the pages that earn money,** not leak back out to disposable keyword pages.
  Every internal link is a small vote; point the votes at the target pages.
- **A visitor already on a target page is one step from converting.** Sending them back out to a marketing page is a
  step backward in the funnel; it costs conversions to feed SEO.
- **The primary destination of a topic is the target page,** not the landing built around the keyword. The landing
  supports the target. Keeping links one-directional makes that hierarchy legible to users and to search engines.

## 1.3 What target pages must not do

On a target page, a keyword phrase is **plain text, not a link back to its landing page**. If you are already on the
pricing, product or API page, the phrase a landing page is built around does not link out to that landing. The visitor
is already at the primary destination; there is nowhere better to send them.

A target page must not carry:

- an inline-prose link to a marketing or SEO landing page;
- a "related resources" or "see also" block pointing at landings or the blog;
- a CTA whose destination is a supporting page rather than a conversion step.

Common failure: the product page describes itself with the exact phrase its SEO landing targets, and someone helpfully
links that phrase to the landing. That is backwards. The primary home of the phrase is the product page you are on.
Leave it as text.

Target pages may link to **other target pages** (product, then pricing, then sign-up). That moves the visitor forward
through the funnel.

## 1.4 Where practitioners differ

State this when advising a team; do not present the rule as consensus.

- Some practitioners treat internal links mainly as crawl and discovery aids and consider the "route link emphasis
  to money pages" argument overstated. If so, the funnel argument (§1.2, second bullet) still applies on its own.
- Some sites deliberately link from product pages to help, documentation or comparison content because users need it
  at the decision point. The rule here treats such links as a cost to conversion and to the hierarchy. A team that
  decides the user benefit outweighs the cost should record that deviation and apply it to specific, named pages, not
  as a blanket exception.
- Documentation and help content that a product genuinely depends on (for example setup instructions linked from the
  product's own interface) is a product-navigation question for the team, not a marketing-landing question. Classify
  such pages explicitly as targets or as part of the product, then apply the rule consistently.

## 1.5 What supporting pages should do

- **Link inward to the relevant target page(s).** This is the landing's primary job. Its main CTA is a conversion
  step (sign up, see pricing, start), never another landing.
- **Link sideways to sibling supporting pages** for topic clustering: a landing may link to related landings, a blog
  post to related posts, an FAQ answer to related answers. This is legitimate interlinking between supporting pages
  and builds topical depth; it is not a target page linking out.
- **Keep a free or utility feature inline, never as the primary CTA.** If a supporting page offers a self-serve tool
  or a free tier, present it in the body; the prominent call to action still points at the conversion target.

FAQ pages follow the same rule: answers link inward to product pages and sideways to sibling questions; product pages
do not link back to the FAQ. (FAQ page design is covered by the `faq-knowledge-base` skill.)

## 1.6 Principles in one screen

- Links flow inward: supporting pages to target pages. Never the reverse.
- Target pages are where commercial action happens and the primary home of their topics; supporting pages are
  landings, FAQ, blog, comparisons, glossaries, use-cases, built to funnel intent inward.
- A target page never links out to a supporting page. A keyword phrase on its own primary page is plain text.
- A supporting page links inward to targets and sideways to sibling supporting pages.
- Header and footer are user navigation, not a lever for boosting pages.
- The primary destination of a keyword phrase is the target page that owns it, not the landing built around it.
- An orphan landing is a merit-or-merge decision, earned through contextual links from other supporting pages.
