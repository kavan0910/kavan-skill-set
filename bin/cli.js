#!/usr/bin/env node
"use strict";
// Installs every skill in skills/ (Kavan's skill set).
const fs = require("fs");
const os = require("os");
const path = require("path");

const SKILLS = path.join(__dirname, "..", "skills");
const SUBAGENTS = path.join(__dirname, "..", "agents"); // Claude Code subagent definitions (*.md)
const HELP = `kavan-skill-set: install Kavan's Claude Code skill set

Usage: npx kavan-skill-set [options]

  (default)        install globally to ~/.claude/skills
  --project [DIR]  install into DIR/.claude/skills (default DIR: current directory)
  --agents         also install into the matching .agents/skills (Codex etc.)
  --only a,b       install only the named skills
  --list           list the bundled skills and subagents, then exit

Subagents in agents/ go to ~/.claude/agents (or DIR/.claude/agents); --only skips them.
  -h, --help       show this help
`;

function fail(msg) { console.error(msg); process.exit(1); }

const args = process.argv.slice(2);
let base = os.homedir(), agents = false, only = null;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "-h" || a === "--help") { console.log(HELP); process.exit(0); }
  else if (a === "--agents") agents = true;
  else if (a === "--list") {
    console.log(fs.readdirSync(SKILLS).join("\n"));
    if (fs.existsSync(SUBAGENTS)) console.log(fs.readdirSync(SUBAGENTS).filter((f) => f.endsWith(".md")).map((f) => `${f.slice(0, -3)} (subagent)`).join("\n"));
    process.exit(0);
  }
  else if (a === "--project") {
    const next = args[i + 1];
    base = path.resolve(next && !next.startsWith("-") ? (i++, next) : ".");
    if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) fail(`not a directory: ${base}`);
  } else if (a === "--only") {
    if (!args[i + 1]) fail("--only needs a comma-separated list");
    only = args[++i].split(",").map((s) => s.trim()).filter(Boolean);
  } else fail(`unknown option: ${a}\n\n${HELP}`);
}

const available = fs.readdirSync(SKILLS).filter((n) => fs.statSync(path.join(SKILLS, n)).isDirectory());
const names = only || available;
for (const n of names) if (!available.includes(n)) fail(`unknown skill: ${n} (available: ${available.join(", ")})`);

const targets = [path.join(base, ".claude", "skills")];
if (agents) targets.push(path.join(base, ".agents", "skills"));

for (const t of targets) {
  fs.mkdirSync(t, { recursive: true });
  for (const n of names) {
    const dest = path.join(t, n);
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(path.join(SKILLS, n), dest, { recursive: true });
    console.log(`installed ${n} -> ${dest}`);
  }
}
if (!only && fs.existsSync(SUBAGENTS)) {
  const dir = path.join(base, ".claude", "agents");
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(SUBAGENTS).filter((f) => f.endsWith(".md"))) {
    fs.copyFileSync(path.join(SUBAGENTS, f), path.join(dir, f));
    console.log(`installed subagent ${f.slice(0, -3)} -> ${path.join(dir, f)}`);
  }
}
console.log("Lavish runs through `npx -y lavish-axi`, so it needs Node.");
console.log("Done. Start a new Claude Code session, then try /grill-me or /lavish.");
