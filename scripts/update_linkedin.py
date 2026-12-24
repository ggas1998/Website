"""Build the website update feed from publicly indexed LinkedIn posts."""

from __future__ import annotations

import email.utils
import html
import json
import os
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path


OUTPUT_PATH = Path("data/updates.json")
PROFILE_URL = "https://www.linkedin.com/in/gabriele-giuseppe-antonio-satta/"
OWN_POSTS_PATH = "/posts/gabriele-giuseppe-antonio-satta_"
DEFAULT_QUERY = 'site:linkedin.com/posts "Gabriele Giuseppe Antonio Satta"'
ANALYSIS_TERMS = {
    "analysis", "analisi", "forest", "foresta", "foreste", "tree", "alberi",
    "drought", "siccità", "dieback", "mortality", "mortalità", "remote sensing",
    "telerilevamento", "sentinel",
    "forests", "forestry", "forestale", "forestali", "trees", "datasets", "wildfires", "climate", "clima", "wildfire", "incendi",
    "ecology", "ecologia", "dataset", "mapping", "mappatura", "gis",
}


def clean(value: str) -> str:
    value = re.sub(r"<[^>]+>", " ", html.unescape(value or ""))
    return re.sub(r"\s+", " ", value).strip()


def is_analysis(title: str, description: str) -> bool:
    content = f"{title} {description}".casefold()
    marker = os.getenv("LINKEDIN_ANALYSIS_HASHTAG", "#GGASResearch").casefold()
    return marker in content or any(
        re.search(rf"(?<!\w){re.escape(term.casefold())}(?!\w)", content) for term in ANALYSIS_TERMS
    )


def is_own_post(url: str | None) -> bool:
    """True only for a post of this profile on linkedin.com itself."""
    try:
        parts = urllib.parse.urlsplit(url or "")
        host = parts.hostname or ""
    except ValueError:
        return False
    return (
        parts.scheme in ("http", "https")
        and (host == "linkedin.com" or host.endswith(".linkedin.com"))
        and parts.path.casefold().startswith(OWN_POSTS_PATH)
    )


def item_date(value: str) -> str:
    try:
        parsed = email.utils.parsedate_to_datetime(value)
        return parsed.date().isoformat()
    except (TypeError, ValueError):
        return ""


def fetch_items() -> list[dict[str, str]]:
    query = os.getenv("LINKEDIN_SEARCH_QUERY", DEFAULT_QUERY)
    url = "https://www.bing.com/search?format=rss&q=" + urllib.parse.quote(query)
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        root = ET.fromstring(response.read())

    items: list[dict[str, str]] = []
    for node in root.findall("./channel/item"):
        link = clean(node.findtext("link", ""))
        title = clean(node.findtext("title", ""))
        description = clean(node.findtext("description", ""))
        # Only posts from this profile: a search can also return other people's posts.
        if not is_own_post(link) or not is_analysis(title, description):
            continue
        items.append({
            "source": "LinkedIn",
            "date": item_date(node.findtext("pubDate", "")),
            "title": title.removesuffix(" | LinkedIn").strip(),
            "text": description[:420],
            "url": link,
            "auto": True,
        })
    return items


def merge(existing: list[dict], discovered: list[dict]) -> list[dict]:
    """Keep every hand-written entry, plus the two newest posts found automatically."""
    manual = [item for item in existing if not item.get("auto")]
    manual_urls = {item.get("url") for item in manual if item.get("url")}
    posts = {item["url"]: item for item in existing if item.get("auto") and item.get("url")}
    for item in discovered:
        posts.setdefault(item["url"], item)
    found = [item for url, item in posts.items() if url not in manual_urls]
    newest = sorted(found, key=lambda item: item.get("date") or "", reverse=True)[:2]
    return sorted(manual + newest, key=lambda item: item.get("date") or "", reverse=True)


def main() -> None:
    previous = json.loads(OUTPUT_PATH.read_text(encoding="utf-8")) if OUTPUT_PATH.exists() else {}
    try:
        discovered = fetch_items()
    except Exception as exc:
        print(f"Public LinkedIn discovery failed; keeping the existing feed: {exc}")
        return

    updates = merge(previous.get("updates", []), discovered)
    if updates == previous.get("updates", []):
        print("Nothing new; keeping the existing feed.")
        return

    payload = {"last_updated": date.today().isoformat(), "profile_url": PROFILE_URL, "updates": updates}
    OUTPUT_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {len(updates)} LinkedIn update(s).")


if __name__ == "__main__":
    main()
