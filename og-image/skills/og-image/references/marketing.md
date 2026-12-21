# Marketing principles and measurement (§6.4–§6.6)

All of this is `[A]`: the author's rules plus generally held practice. The effect on click-through rate has not been
measured by the author on any site; treat it as a hypothesis to test with §6.6 below.

## 6.4 Principles

An OG image is an ad creative in a feed, not a screenshot of the site. Its job is to stop the eye and give a reason to
click. Formula: **attention → concrete value → reason to click.** The decision is made in 1–2 seconds.

1. **Result, not product.** Not "AI Booking Software" but "Get more bookings, pay 0% commission". The reader must
   understand what they get.
2. **One message.** One title of 4–8 words. Do not fit five benefits, a description, a price and a call to action.
3. **Contrast with the feed.** Saturated background, large type, one main object, air around it. The image need not be
   bright, it must stand out among neighbouring posts. Only the brand frame (logo and domain positions) is constant:
   the series is recognised by those positions, not by an identical background.
4. **Proof, not promise.** "0% commission", "Set up in 10 minutes" instead of "The best platform": figures, concrete
   results, a recognisable interface, real photos. A figure on the image is allowed only if verified and taken from the
   project's single source of truth (prices from the pricing data, metrics from the data). Do not write anything unverified.
5. **Information gap.** The image does not explain everything; it gives a reason to click. Bad: "Complete Guide to EU VAT
   Validation APIs". Better: "What happens when the VAT lookup service goes down?". Mandatory condition: the page
   **really answers** the posed question in the first screen or a clearly marked section; clickbait without an answer is forbidden.

Form and honesty:

- A real product raises trust and distinguishes the card from template "title on a gradient" cards.
- Do not write on the image what the platform already shows (a long description, a URL with a path). Domain and logo are the exception.
- Do not draw buttons and calls to action that imitate an interface: they are not clickable and irritate.
- State only what is released and works now, in the present tense. No "coming soon", plans or promises. Results and
  figures are allowed if confirmed.
- Shrink test: open the image at 300×157 and at 100 px height. Title and logo must stay readable.

## 6.5 Approach by page type

Do not apply one approach to all pages.

| Page type | What wins | Example |
|---|---|---|
| Product home, landing, service page | A clear value proposition: result + proof | "Validate EU VAT numbers in one API call" |
| Article, research, case | Intrigue or an unexpected fact whose answer is on the page | "What happens when the lookup service goes down?" |
| Documentation, FAQ, help | A direct question or the task name, no intrigue | "How to cache lookup responses" |
| Section, `default`, service pages | Name and brand slogan, no hook | "Acme ships." |

## 6.6 Measurement

A design that looks good does not necessarily collect more clicks, so the template and wording are judged on real
impressions, not taste:

- Tell sources and individual posts apart with UTM tags and referrer in analytics; count clicks by social network and
  by page type.
- A platform caches the image by URL, so an A/B test on one URL is impossible. Compare sequentially (change the
  template or wording one factor at a time) or across comparable pages. Conclusions are cautious: samples are small,
  and feed impressions depend on posting time, author and post text.
- Record the result in the project's documentation (what was changed, the period, the number of clicks); do not redo
  the template without data about a problem.
