# Updating the portfolio

The homepage features a selection. The [project index](project-index.md) lists every case, including work outside that selection.

1. Add an entry to `data/inventory.yaml` with the case path, skills, contribution classes, public references and a [supported status](methodology.md).
2. Give the case a stable numbered filename. Open with a concrete decision. Include the headings **Evidence**, **What I did**, **Limits**, **Source** and **Where else this applies**. Include a specification where it helps a reader understand the system.
3. Add a numbered link, a one-sentence summary and an area to the project index table. Choose AI systems, Automation, Data products, Evaluation or Reliability. The site builds its filters from those rows. Update the homepage selection count, [coverage](coverage-matrix.md), [skills](skills-matrix.md), [contributions](contributions.md) and [timeline](timeline.md) as appropriate.
4. Check the source and build with Python 3.9+ and Node 22. Run a secret scan before committing. Keep private paths, logs and conversations out of this repository.

```sh
python3 -B -m unittest discover -s scripts -p 'test_*.py'
python3 scripts/validate.py
npm ci
node --test scripts/presentation.test.mjs
npm run build
npm run check:built-links
```

Review changes in a pull request. The Pages workflow rebuilds the site when relevant files reach main. Confirm new case URLs work before updating the separate GitHub profile repository from `profile/README.md` and `profile/banner.png`.

The homepage supplies the shared header and footer. Keep the navigation labels and section IDs aligned. The browser needs no third-party services. Inter and Newsreader are bundled under their SIL Open Font licenses in `site/assets/fonts/`. The Octicons license is in `site/assets/icons/`. The three project thumbnails and layered glass illustration are generated artwork. The Flagler case uses the app screenshot already in this repository.

A successful build verifies the site. Evidence for each project has its own date and scope.
