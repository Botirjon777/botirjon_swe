# Junior vs Senior: read a Claude Code skill before you install it

From the [@botirjon_swe](https://www.instagram.com/botirjon_swe) reel "Junior vs Senior: Claude Code skills".

## What a skill is

A skill is a folder with one `SKILL.md` file in it. The two lines at the top matter most:

- **`name`**: what the skill is called.
- **`description`**: Claude keeps it in mind all the time, and it decides **when** the skill loads.

That is why twenty vague skills from a "top list" fight over the same task. Some skills also ship scripts that Claude
can run in your terminal. So read the file first, keep the ones you need, and write your own.

## The skill from the video

[`commit-msg/SKILL.md`](commit-msg/SKILL.md), eight lines:

```markdown
---
name: commit-msg
description: Use when writing a git commit message for this repo.
---
Write commit messages like this:
- First line: imperative, max 50 chars
- Then a blank line and why, not what
- End with the issue as #123 if there is one
```

## Install it

Copy the `commit-msg` folder into your project's `.claude/skills/` folder:

```
your-project/
  .claude/
    skills/
      commit-msg/
        SKILL.md
```

Or into `~/.claude/skills/` to have it in every project. Start Claude Code in the project and ask:

```
write a commit message for my changes
```

Claude follows the repo's rules without being told. Change the rules in `SKILL.md` to your team's.

## Check it

```bash
node check.mjs
```

It checks the skill's header and an example message against the rules (first line up to 50 characters, a blank
line, the issue number at the end).

More on skills: [Claude Code docs: skills](https://code.claude.com/docs/en/skills).
