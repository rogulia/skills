# 6. Corpus and regression suites (when the product is a classifier)

Applies to detectors, classifiers, parsers with fuzzy outcomes and similar products whose correctness is measured
against a labelled set.

- Separate **adjudicated truth** (what a human decided) from a **recording** (what the code produced last time).
  Gate on truth; use the recording only to report the blast radius of a change.
- Hold out a split that is read, never tuned against. A holdout failure is an investigation, not a threshold to
  adjust.
- Duplicates are flagged and excluded from rates, not silently dropped.
- A detection change is not finished until its diff against the recording has been read. A gate that only counts
  verdicts cannot see a marker that started or stopped firing.

## Basis

**[A]** The structure (truth vs recording, holdout, read the diff) is the author's method. The holdout principle
(do not tune against held-out data) is standard machine-learning practice; the rule "a holdout failure is an
investigation, not a threshold to adjust" and "read the recording diff before finishing" are the author's
operational additions.
