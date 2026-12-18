---
name: feature-pr-workflow
description: Commit, push, and merge a completed feature branch via a GitHub pull request whenever a new feature is added to the project.
---

# Feature PR Workflow

Use this skill whenever a new feature is finished and ready to be committed, pushed, and merged into `main`.

## Steps

1. **Verify before committing**:
   - Run `npx tsc --noEmit` (or the relevant project checks) to ensure there are no TypeScript or build errors.
   - Check `git status` to confirm only intended files are modified.

2. **Commit the changes**:
   - Stage all changes: `git add -A`
   - Commit with a conventional commit message describing the feature:
     `git commit -m "feat: <short description>"`

3. **Push the feature branch**:
   - Push to `origin` and set upstream if needed:
     `git push -u origin <current-branch>`

4. **Create and merge the Pull Request (do not delete the branch)**:
   - If `gh` (GitHub CLI) is installed:
     ```bash
     gh pr create --base main --head <current-branch> --title "feat: <short description>" --body "<summary of changes>"
     gh pr merge --merge
     ```
   - If `gh` is not installed, provide the user with the GitHub PR URL printed by `git push` (e.g., `https://github.com/<owner>/<repo>/pull/new/<current-branch>`) so they can create and merge it on GitHub without deleting the branch.
