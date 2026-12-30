---
title:  "GitHub from the command line"
layout: archive
permalink: /GitHub-command-line/
author_profile: true
comments: false
classes: wide
description: "How to use Git and GitHub from the command line: an optional guide for members of the Peverati group."
header:
  og_image: /assets/images/preview.png
  overlay_image: /assets/images/BG.png
  overlay_filter: 0.5  
---

# GitHub from the command line

**This page is optional.** [GitHub Desktop](/GitHub/) does everything our group needs. The command line is for you if you like working in a terminal, want to understand what the buttons do, or work on a cluster, where there is no GitHub Desktop.

You can switch back and forth. Both work on the same folder, so nothing is lost if you try this for a day and go back.

## Install

You need two programs: `git`, which keeps the history, and `gh`, which talks to GitHub.

| System | Command |
|---|---|
| Mac, with [Homebrew](https://brew.sh) | `brew install git gh` |
| Windows | `winget install Git.Git` and `winget install GitHub.cli` |
| Linux and clusters | see [the instructions for gh](https://github.com/cli/cli#installation), or ask the administrator |

Then set up once. Use the same name and email as on GitHub:

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
gh auth login
```

`gh auth login` asks a few questions. The suggested answers are fine. On a cluster it gives you a code to type in the browser of your own computer.

Get your repository, with its real name in place of `your-repository`:

```
gh repo clone PVRT-Research/your-repository
cd your-repository
```

## Every time you work

```
git pull
# write and save your files
git status
git add reports/2027-01-15-hydrogen-test.md
git commit -m "Add table of energies"
git push
```

`git status` is the most useful command. It tells you where you are, what changed, and often what to type next. Run it whenever you are unsure.

Add files by name. `git add .` takes everything in the folder, including things that should not go on GitHub.

## Getting comments

Start a branch, write, and push it:

```
git switch main
git pull
git switch -c january-report
# write and save your files
git add reports/2027-01-15-hydrogen-test.md
git commit -m "First draft of January report"
git push -u origin january-report
```

Open the pull request and ask me to read it:

```
gh pr create --title "January report" --body "Please check the table." --reviewer peverati
```

Read my comments in the browser, where they appear next to the lines:

```
gh pr view --web
```

Fix the text, then `git add`, `git commit` and `git push` again. The pull request updates by itself. When we are both happy:

```
gh pr merge --merge --delete-branch
```

This also takes you back to `main`.

## Looking around

| To see | Type |
|---|---|
| what you changed since the last commit | `git diff` |
| what the next commit will contain | `git diff --staged` |
| changes word by word, best for text | `git diff --word-diff` |
| the history, one line each | `git log --oneline` |
| the history of one file | `git log --oneline -- file.md` |
| who wrote each line | `git blame file.md` |
| all branches | `git branch --all` |
| open pull requests | `gh pr list` |

Press `q` to leave a long list.

## Undoing things

| You want to | Type |
|---|---|
| take a file out of the next commit, and keep your changes | `git restore --staged file.md` |
| correct the last message, before you push | `git commit --amend -m "Better message"` |
| undo the last commit, before you push, and keep your changes | `git reset --soft HEAD~1` |
| undo a commit you already pushed | `git revert COMMIT` |
| bring back an old version of a file | `git restore --source COMMIT file.md` |
| put unfinished changes aside, then get them back | `git stash`, then `git stash pop` |
| throw away your changes to a file **for good** | `git restore file.md` |

`COMMIT` is the short code at the start of a line in `git log --oneline`.

Three more commands can destroy work: `git reset --hard`, `git clean` and `git push --force`. Don't use them in the group's repositories. If a website or an AI assistant tells you to, ask me first.

## When something goes wrong

| What you see | What to do |
|---|---|
| Push is "rejected" | Someone changed the files on GitHub. Type `git pull`, then `git push`. |
| "divergent branches" after `git pull` | Type `git pull --no-rebase`. To make that the rule, type `git config --global pull.rebase false` once. |
| "CONFLICT" | Open the file, keep the right version, and delete the lines with `<<<<`, `====` and `>>>>`. Then `git add` the file and `git commit`. To give up and go back, type `git merge --abort`. |
| An editor opens and you can't get out | It is probably vim. Press Esc, type `:wq` and press Enter. |
| You committed on `main` instead of a branch | Before you push: `git switch -c new-name`. Your commit is now on the branch too. Then ask me how to clean up `main`. |

## Useful extras

**Keep files out of GitHub.** Make a file called `.gitignore` in your repository, with one pattern per line:

```
.DS_Store
*.chk
*.log
*.tmp
```

**Make the PDF and check the text in one go**, with the [document kit](/PETE-style/#download-the-document-kit):

```
python3 ~/pete-documents/convert.py report.md && git diff --word-diff report.md
```

**Learn more** in the free book [Pro Git](https://git-scm.com/book). Chapters 1 to 3 are enough. For help on any command, type `git help` or `gh help` and its name.
