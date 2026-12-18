<div align="center">
  <img src="gitdamn.svg" width="84" height="84" alt="">
  <h1>Gitdamn</h1>
  <p>A native Git client for macOS and Windows. Trace a branch, review a diff and stage just the lines you want.</p>
  <p><a href="https://github.com/codure/gitdamn/releases/latest"><strong>Download Gitdamn</strong></a> · <a href="#installation">Installation</a> · <a href="https://codure.github.io/gitdamn/">Interactive demo</a> · <a href="https://github.com/codure/gitdamn/releases">Release notes</a> · <a href="https://github.com/codure/gitdamn/issues">Issues</a></p>
</div>

![Commit history and worktrees in the Gitdamn demo](history.png)

## Installation

Install [Git](https://git-scm.com/downloads) and make sure `git --version` works in your terminal. Pull requires Git 2.41 or later.

Choose your archive under **Assets** on the [latest release](https://github.com/codure/gitdamn/releases/latest).

| Platform | Download | Install |
| --- | --- | --- |
| macOS on Apple silicon | `Gitdamn-…-macos-aarch64.tar.gz` | Double-click the archive and move Gitdamn.app to Applications. |
| Windows x64 | `Gitdamn-…-windows-x86_64.zip` | Choose **Extract All** and open Gitdamn.exe inside the extracted folder. Keep the other files alongside it. |

Gitdamn uses `latest.json` and `latest.json.sig` to verify updates. You can skip those files when installing manually. The source archives contain the files in this downloads repository.

## Usage

1. Choose **+** in the tab bar to open an existing repository, clone one or create a new one.
2. Select a commit in the graph to see its changed files. Select a file to review its diff.
3. Choose **Local changes** to see your work. Tick a file to stage it, or open the diff and choose **Stage Hunk** to include just one change.
4. Review the staged changes, enter a summary and choose **Commit**.

![The staging demo shows two changes that can be staged separately](staging.png)

## Updates

Open **Settings → Updates → Check for Updates…**. Starting with 0.8.1, downloads and updates work without a GitHub account. If an older build asks you to sign in, install the latest release manually once.

## Report a problem

[Open an issue](https://github.com/codure/gitdamn/issues/new) with your Gitdamn version, operating system, steps to reproduce and what happened. Issues are public. Remove credentials, private repository names and personal information from screenshots and logs.
