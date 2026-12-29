# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright"]
# ///
"""Link preview images (Open Graph / X cards): screenshots of the pages themselves.

Each page gets `opengraph-image.png` next to its `page.tsx`; Next.js turns that
file into og:image and twitter:image. Run again after a visible change of
the home page or the simulators page, look at the four files, commit them:

    pnpm dev --port 3431
    uv run scripts/link-cards.py http://localhost:3431

Needs Playwright's Chromium (`uv run --with playwright playwright install chromium`).
"""

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

APP = Path(__file__).resolve().parent.parent / "app"

# 1600×840 has the 1.91:1 shape of a large card and is wide enough for the
# full grid of tiles; X and Facebook scale it down themselves.
SIZE = {"width": 1600, "height": 840}

PAGES = {
    "/": APP / "opengraph-image.png",
    "/en": APP / "en" / "opengraph-image.png",
    "/symulatory": APP / "symulatory" / "opengraph-image.png",
    "/en/simulators": APP / "en" / "simulators" / "opengraph-image.png",
}

# Tile textures load lazily; a card must not catch them half-way.
LOAD_IMAGES = """
async () => {
  const images = [...document.images]
  for (const image of images) image.loading = "eager"
  await Promise.all(images.map((image) => image.decode()))
  await document.fonts.ready
}
"""


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("usage: link-cards.py <base url, e.g. http://localhost:3431>")
    base = sys.argv[1].rstrip("/")
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        # Reduced motion: the tiles' entrance animation is off, nothing is caught half-way.
        page = browser.new_page(viewport=SIZE, reduced_motion="reduce")
        for path, target in PAGES.items():
            page.goto(base + path, wait_until="networkidle")
            # The dev server's own badge is not part of the page.
            page.add_style_tag(content="nextjs-portal { display: none !important }")
            page.evaluate(LOAD_IMAGES)
            page.wait_for_timeout(500)
            page.screenshot(path=target)
            print(target.relative_to(APP.parent))
        browser.close()


if __name__ == "__main__":
    main()
