![算力下乡 · OpenSource Rescue](docs/banner.svg)

[简体中文](README.md) · **English**　|　[**Open the project finder →**](https://phantom233qwq.github.io/opensource-rescue/)

# OpenSource Rescue

Find one useful thing to do for a project with zero stars. Start with a maintainer's request, not a contribution quota.

## Find projects on your phone

[Search the directory](https://phantom233qwq.github.io/opensource-rescue/) by language. The web app looks for unarchived, non-fork repositories with zero stars and open good first issues. It checks for an identifiable license, recent and historical commits, and unassigned issues. If the public API is unavailable, use GitHub's broader search and check each candidate manually.

[All languages](https://github.com/search?q=stars%3A0%20fork%3Afalse%20archived%3Afalse%20good-first-issues%3A%3E0&type=repositories) · [Python](https://github.com/search?q=stars%3A0%20fork%3Afalse%20archived%3Afalse%20good-first-issues%3A%3E0%20language%3APython&type=repositories) · [JavaScript](https://github.com/search?q=stars%3A0%20fork%3Afalse%20archived%3Afalse%20good-first-issues%3A%3E0%20language%3AJavaScript&type=repositories) · [Rust](https://github.com/search?q=stars%3A0%20fork%3Afalse%20archived%3Afalse%20good-first-issues%3A%3E0%20language%3ARust&type=repositories)

## Run the command-line tool

Download [rescue.py](https://raw.githubusercontent.com/phantom233qwq/opensource-rescue/main/rescue.py). Run it with Python 3.9 or newer from the download directory. No tokens or third-party packages are required.

~~~sh
python3 rescue.py Python
python3 rescue.py Rust
python3 rescue.py
~~~

Omit the language to search across languages. Each result includes the repository, license, dates of two commits, and a link to an issue.

| Filter | What the script checks |
| --- | --- |
| Repository | Zero stars, not a fork, not archived, and a license GitHub can identify. |
| History | Created over 1,095 days ago, with a default-branch commit at least that old and another in the last 180 days. |
| Issue | First unlocked, unassigned issue among the oldest 100 open records labeled **good first issue**, excluding pull requests. |

Two commits establish a span of activity, not uninterrupted maintenance. They may be from different authors or bots. An unassigned issue may already have someone working on it.

The CLI samples up to 12 repositories and makes at most 37 read-only requests per run. The web app samples six. No results means no matches in this sample. If GitHub returns 403 or 429, try again later or use the direct search links above.

## Before contributing

1. Read the project's contribution and AI policies. Look for existing fixes and related pull requests.
2. Reproduce the problem on the latest code. Ask the maintainer before committing to an unclear design.
3. Keep the patch focused. Explain what you tested and what remains unverified. Avoid mass comments and drive-by pull requests.

## Contributions

| Pull request | Contribution | Status |
| --- | --- | --- |
| [VSTT #300](https://github.com/ssciwr/vstt/pull/300) | Qt window and Windows shortcut icons | ![Draft](https://img.shields.io/github/pulls/detail/state/ssciwr/vstt/300) |
| [PyMail #14](https://github.com/adisakshya/pymail/pull/14) | Fix direct execution on Linux | ![Open](https://img.shields.io/github/pulls/detail/state/adisakshya/pymail/14) |

[See the merge count](https://phantom233qwq.github.io/opensource-rescue/#work). Status badges may be cached; the upstream pull requests are authoritative. This tool does not star projects, post comments or submit code.

[MIT License](LICENSE)
