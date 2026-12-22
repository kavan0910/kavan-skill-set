#!/usr/bin/env python3
"""One QA pass for a motion-heavy website, built on ui-master's tools.

    python3 qa.py <url> [--src <dir>] [--out <dir>] [--strict]

Runs (1) ui-master's shoot.py at 2560/1440/768/390 in light and dark with axe, (2) the Impeccable slop detector on the URL
(and on --src), (3) a runtime check with real Chrome: frame times while scrolling the whole page, console and page
errors, horizontal overflow, and, with prefers-reduced-motion, any text still hidden. Prints one summary.
Exit code 1 on: an axe violation, a console error, horizontal overflow, hidden text under reduced motion. Impeccable
findings are listed; they fail the run only with --strict.
It builds its own venv (~/.cache/web-motion-stack/venv) the first time; Chrome must be installed.
"""
from __future__ import annotations
import argparse, json, os, subprocess, sys, venv
from pathlib import Path

HOME = Path.home()
UI = HOME / ".claude/skills/ui-master"
VENV = HOME / ".cache/web-motion-stack/venv"
PY = VENV / "bin/python"


def ensure_venv() -> None:
    if PY.exists():
        try:
            subprocess.run([str(PY), "-I", "-c", "import playwright"], check=True, capture_output=True)
            return
        except subprocess.CalledProcessError:
            pass
    print("setting up the QA environment (first run only)...", flush=True)
    VENV.parent.mkdir(parents=True, exist_ok=True)
    venv.create(VENV, with_pip=True)
    subprocess.run([str(PY), "-I", "-m", "pip", "install", "-q", "playwright"], check=True)


def shoot(url: str, out: Path, dark: bool) -> dict:
    out.mkdir(parents=True, exist_ok=True)
    cmd = [str(PY), "-I", str(UI / "scripts/shoot.py"), url, str(out), "--axe"] + (["--dark"] if dark else [])
    r = subprocess.run(cmd, capture_output=True, text=True, cwd=UI)
    t = r.stdout
    try:
        return json.loads(t[t.index("{"): t.rindex("}") + 1])
    except ValueError:
        return {"_error": (r.stdout + r.stderr)[-400:]}


RUNTIME = r'''
import json, sys
from playwright.sync_api import sync_playwright
url = sys.argv[1]
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    for label, vp, rm in (("desktop", (1440, 900), "no-preference"), ("phone", (390, 844), "no-preference"), ("desktop-reduced", (1440, 900), "reduce")):
        ctx = b.new_context(viewport={"width": vp[0], "height": vp[1]}, reduced_motion=rm)
        pg = ctx.new_page(); errs = []
        pg.on("console", lambda m: errs.append(m.text[:140]) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append(str(e)[:140]))
        pg.goto(url); pg.wait_for_timeout(4500)
        r = pg.evaluate("""async () => {
          const H = document.documentElement.scrollHeight, vh = innerHeight, frames = []; let last = performance.now();
          const step = Math.max(200, (H - vh) / 70);
          await new Promise(res => { let y = 0; const f = (t) => { frames.push(t - last); last = t; y += step; scrollTo(0, y); if (y < H - vh) requestAnimationFrame(f); else res() }; requestAnimationFrame(f) });
          frames.sort((a, b) => a - b); const n = frames.length;
          scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
          const hidden = [...document.querySelectorAll('body *')].filter(e => { const cs = getComputedStyle(e); const t = (e.childNodes.length && [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim().length > 20)); return t && parseFloat(cs.opacity) < 0.05 && cs.display !== 'none' && cs.visibility !== 'hidden' }).length;
          return { pageHeight: H, frames: n, p50: Math.round(frames[Math.floor(n * .5)] || 0), p95: Math.round(frames[Math.floor(n * .95)] || 0), worst: Math.round(frames[n - 1] || 0),
                   overflow: document.documentElement.scrollWidth > innerWidth + 1, hiddenText: hidden,
                   canvases: document.querySelectorAll('canvas').length };
        }""")
        r["errors"] = errs[:5]; res[label] = r; ctx.close()
    b.close()
print(json.dumps(res))
'''


def runtime(url: str) -> dict:
    # -I: isolated mode, so a stray copy.py or json.py in the current folder is never imported
    r = subprocess.run([str(PY), "-I", "-c", RUNTIME, url], capture_output=True, text=True, cwd=str(HOME))
    try:
        return json.loads(r.stdout.strip().splitlines()[-1])
    except (ValueError, IndexError):
        return {"_error": (r.stdout + r.stderr)[-400:]}


def impeccable(target: str) -> list[str]:
    try:
        r = subprocess.run(["npx", "--yes", "impeccable", "detect", target], capture_output=True, text=True, timeout=240)
    except (subprocess.TimeoutExpired, FileNotFoundError):
        return ["(impeccable could not run: needs Node and network)"]
    return [ln.strip() for ln in (r.stdout + r.stderr).splitlines() if ln.strip().startswith("[")]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("url"); ap.add_argument("--src"); ap.add_argument("--out", default="/tmp/web-motion-qa"); ap.add_argument("--strict", action="store_true")
    a = ap.parse_args()
    ensure_venv()
    fail: list[str] = []
    print(f"\n== {a.url}\n")

    for theme in ("light", "dark"):
        d = shoot(a.url, Path(a.out) / theme, theme == "dark")
        if "_error" in d:
            print(f"shoot ({theme}): could not run: {d['_error']}"); fail.append(f"shoot {theme} did not run"); continue
        row = []
        for vp, v in d.items():
            if not isinstance(v, dict) or "axe" not in v:
                continue
            ax = [f"{x['id']}x{x['count']} ({x['first']})" for x in v.get("axe", [])]
            bad = []
            if ax: bad.append("axe " + "; ".join(ax)); fail.append(f"axe {theme}/{vp}")
            if v.get("horizontalOverflow"): bad.append("horizontal overflow"); fail.append(f"overflow {theme}/{vp}")
            if v.get("contentSpan", {}).get("emptyBand") != "ok": bad.append("empty band at the right edge")
            if v.get("consoleErrors"): bad.append(f"console errors {v['consoleErrors'][:2]}"); fail.append(f"console {theme}/{vp}")
            if v.get("failedRequests"): bad.append(f"failed requests {v['failedRequests'][:2]}")
            row.append(f"  {vp:8} " + ("ok" if not bad else " | ".join(bad)))
        print(f"shoot + axe, {theme} (screenshots in {Path(a.out) / theme}):"); print("\n".join(row) or "  (no viewports reported)")

    rt = runtime(a.url)
    print("\nruntime (real Chrome, scrolled top to bottom):")
    if "_error" in rt:
        print("  could not run:", rt["_error"]); fail.append("runtime did not run")
    else:
        for k, v in rt.items():
            line = f"  {k:16} frames p50 {v['p50']}ms, p95 {v['p95']}ms, worst {v['worst']}ms; canvases {v['canvases']}"
            if v["errors"]: line += f"; ERRORS {v['errors'][:2]}"; fail.append(f"errors {k}")
            if v["overflow"]: line += "; HORIZONTAL OVERFLOW"; fail.append(f"overflow {k}")
            if k.endswith("reduced") and v["hiddenText"]: line += f"; {v['hiddenText']} text blocks still hidden under reduced motion"; fail.append("hidden text under reduced motion")
            print(line)
        if rt["desktop"]["p95"] > 34: print("  note: p95 frame above 34 ms on desktop: profile the 3D, shader and blur layers")

    print("\nImpeccable (slop detector):")
    found = impeccable(a.url) + (impeccable(a.src) if a.src else [])
    for ln in (found or ["  none"]): print("  " + ln)
    if found and a.strict and not all(f.startswith("(") for f in found): fail.append("impeccable findings (--strict)")

    print("\n" + ("PASS" if not fail else "FAIL: " + "; ".join(sorted(set(fail)))))
    return 1 if fail else 0


if __name__ == "__main__":
    sys.exit(main())
