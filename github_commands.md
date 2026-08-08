# Git & GitHub Commands Cheat Sheet

This guide covers essential Git commands for version control and GitHub CLI (`gh`) commands for interacting with GitHub directly from your terminal.

## 1. Basic Git Workflow
These are the commands you'll use every day to save and upload your code.

- **Check status**: See which files have changed.
  ```bash
  git status
  ```
- **Add files**: Stage changes for a commit.
  ```bash
  git add .           # Stages all changed files
  git add <file>      # Stages a specific file
  ```
- **Commit changes**: Save staged changes locally.
  ```bash
  git commit -m "Your commit message here"
  ```
- **Push changes**: Upload commits to GitHub.
  ```bash
  git push origin <branch-name>
  ```
- **Pull changes**: Download and merge updates from GitHub.
  ```bash
  git pull origin <branch-name>
  ```

## 2. Branching
Branches allow you to work on features safely without affecting the main code.

- **List branches**:
  ```bash
  git branch          # Local branches
  git branch -a       # All branches (local & remote)
  ```
- **Create a new branch**:
  ```bash
  git branch <branch-name>
  ```
- **Switch to a branch**:
  ```bash
  git checkout <branch-name>
  ```
- **Create AND switch to a new branch**:
  ```bash
  git checkout -b <branch-name>
  ```
- **Delete a branch**:
  ```bash
  git branch -d <branch-name>    # Delete locally
  git push origin --delete <branch-name>  # Delete on GitHub
  ```

## 3. GitHub CLI (`gh`) Commands
The `gh` tool lets you do GitHub things (like Pull Requests and Issues) without leaving the terminal.

- **Authenticate / Login**:
  ```bash
  gh auth login
  ```
- **View repository details**:
  ```bash
  gh repo view
  ```
- **Create a Pull Request (PR)**:
  ```bash
  gh pr create --title "My Feature" --body "Added a new cool feature."
  ```
- **List open Pull Requests**:
  ```bash
  gh pr list
  ```
- **Merge a Pull Request**:
  ```bash
  gh pr merge <pr-number>
  ```
- **Add a collaborator**:
  ```bash
  gh api -X PUT repos/<owner>/<repo>/collaborators/<username> -f permission=push
  ```

## 4. Undoing Mistakes

- **Unstage a file** (keep the changes, just remove from staging):
  ```bash
  git restore --staged <file>
  ```
- **Discard changes in a file** (revert to last commit):
  ```bash
  git restore <file>
  ```
- **Undo the last commit** (keep the changes in your files):
  ```bash
  git reset --soft HEAD~1
  ```
- **Completely wipe the last commit** (deletes changes!):
  ```bash
  git reset --hard HEAD~1
  ```

## 5. Reviewing History

- **View commit history**:
  ```bash
  git log
  git log --oneline   # Compact view
  ```
- **See changes in files**:
  ```bash
  git diff
  ```
