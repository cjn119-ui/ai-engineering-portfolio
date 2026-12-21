"""Regression tests for the selected homepage and the complete case index."""

import tempfile
import unittest
from pathlib import Path

from validate import REQUIRED_CASE_HEADINGS, check_cases


class CaseCatalogTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        (self.root / "site").mkdir()
        (self.root / "docs/case-studies").mkdir(parents=True)
        self.home = self.root / "site/index.html"
        self.home.write_text(
            '<h2 id="work-title" data-count="1 of 2">Selected work</h2>'
            '<a href="/ai-engineering-portfolio/case-studies/01-one/">One</a>'
            '<a href="/ai-engineering-portfolio/docs/project-index/">All</a>'
        )
        self.index = self.root / "docs/project-index.md"
        self.index.write_text("| [One](case-studies/01-one.md) |\n| [Two](case-studies/02-two.md) |\n")
        self.inventory = {"docs/case-studies/01-one.md", "docs/case-studies/02-two.md"}
        for name in self.inventory:
            (self.root / name).write_text("".join(f"## {h}\n" for h in REQUIRED_CASE_HEADINGS))

    def test_curated_homepage(self):
        self.assertEqual(check_cases(self.root, self.inventory), [])

    def test_stale_count(self):
        self.home.write_text(self.home.read_text().replace("1 of 2", "1 of 17"))
        self.assertIn("expected a count of 1 of 2", check_cases(self.root, self.inventory)[0])

    def test_intro_link_does_not_replace_catalog_row(self):
        self.index.write_text(self.index.read_text().replace("| [Two]", "[Two]"))
        self.assertIn("missing case row", check_cases(self.root, self.inventory)[0])

    def test_unfeatured_case_needs_evidence(self):
        (self.root / "docs/case-studies/02-two.md").write_text("## Evidence gap\n")
        self.assertIn("missing required heading: Evidence", check_cases(self.root, self.inventory)[0])

    def test_missing_inventory_record(self):
        self.inventory.pop()
        self.assertIn("missing case entry", check_cases(self.root, self.inventory)[0])


if __name__ == "__main__":
    unittest.main()
