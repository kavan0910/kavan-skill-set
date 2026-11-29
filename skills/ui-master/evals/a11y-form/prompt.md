---
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
tags: [review]
---

Review this sign-in form's accessibility and tell me what to fix. Dark theme; the page background is #121212.

```html
<div class="card">
  <input placeholder="Email" style="color:#666;background:#1b1b1b">
  <input type="password" placeholder="Password" onpaste="return false">
  <div class="btn" onclick="signIn()" style="background:#3a3a3a;color:#7a7a7a">Sign in</div>
  <span onclick="toggle()"><svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/></svg></span>
  <p style="color:red">Error</p>
</div>
```
