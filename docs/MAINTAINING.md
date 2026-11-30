# Adding a new accomplishment

No scheduled jobs or agents; this is a manual, ~10-minute process.

1. Add an entry to `data/inventory.yaml` (id, title, status, case study, public evidence URLs, skills, contribution classes). Use only the status vocabulary in [methodology](methodology.md).
2. Write or extend a case study using the 14-heading structure. State dated, scoped numbers only; keep evidence details (hosts, paths, raw logs) out of this repository.
3. Add the capability to [coverage-matrix](coverage-matrix.md) and any skill rows to [skills-matrix](skills-matrix.md); classify the owner's contribution per [contributions](contributions.md).
4. Run `python3 scripts/validate.py` (links, Mermaid fences, status labels, required headings, forbidden patterns) and a secret scan before committing.
5. Open a PR; merge only when validation passes.

Tests, green workflows, merges and deployment metadata do not by themselves establish "operationally verified".
