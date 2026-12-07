#!/usr/bin/env python3
"""Pick Hallmark design themes for a product: python3 scripts/theme.py "<product, audience, world words>" [-n 3] [--list]
Scores each of the 51 themes in references/themes/index.json by keyword overlap with the description and prints the best
matches with their material line and file. A theme is a starting material: adapt it to the product's soul, never ship it as is."""
import json, re, sys
from pathlib import Path

INDEX = Path(__file__).resolve().parent.parent / "references" / "themes" / "index.json"

def words(text):
    return set(re.findall(r"[a-z0-9]+", text.lower()))

def score(theme, query, qwords):
    s = 0.0
    for kw in theme.get("keywords", []):
        k = kw.lower()
        if " " in k and k in query:
            s += 3          # a whole phrase matches
        elif k in qwords:
            s += 2          # a single keyword matches
        elif any(w.startswith(k) or k.startswith(w) for w in qwords if len(w) > 3 and len(k) > 3):
            s += 0.5        # a stem matches (invoice/invoices)
    s += 0.5 * len(qwords & words(theme.get("material", "")))
    return s

def main():
    args = sys.argv[1:]
    data = json.loads(INDEX.read_text())
    themes = data["themes"] if isinstance(data, dict) else data
    if not args or args[0] in ("-h", "--help"):
        print(__doc__.strip()); return
    if args[0] == "--list":
        for t in themes:
            print(f"{t['slug']:<14} {t['genre']:<15} {t['posture']:<13} {t['material'][:90]}")
        return
    n = 3
    if "-n" in args:
        i = args.index("-n"); n = int(args[i + 1]); del args[i:i + 2]
    query = " ".join(args).lower(); qwords = words(query)
    ranked = sorted(themes, key=lambda t: score(t, query, qwords), reverse=True)
    best = [t for t in ranked[:n] if score(t, query, qwords) > 0]
    if not best:
        print("No keyword match. Run with --list and choose by material and genre, or design a custom direction (direction.md).")
        return
    for t in best:
        print(f"## {t['name']} ({t['slug']})  score {score(t, query, qwords):.1f}")
        print(f"   genre {t['genre']} · posture {t['posture']} · display {t['display']['face']} · photo {t.get('photo', '-')}")
        print(f"   material: {t['material']}")
        print(f"   file: references/themes/{t['slug']}.md\n")
    print("Adapt the chosen theme to the soul brief: keep its material logic and type voice, retune colour meaning, signature and copy to the product.")

if __name__ == "__main__":
    main()
