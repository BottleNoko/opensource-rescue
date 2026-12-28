![算力下乡 · OpenSource Rescue](docs/banner.svg)

**简体中文** · [English](README.en.md)　|　[**打开在线搜索 →**](https://phantom233qwq.github.io/opensource-rescue/)

# 算力下乡 · OpenSource Rescue

**给一个还没有 Star 的项目，找到一件你能帮上的事。**

Find a zero-star project with a long commit history and an unassigned issue. Read-only, no sign-in or dependencies required.

## 手机直接找项目

[所有语言 →](https://github.com/search?q=stars%3A0+fork%3Afalse+archived%3Afalse+good-first-issues%3A%3E0&type=repositories)　·　[Python](https://github.com/search?q=stars%3A0+fork%3Afalse+archived%3Afalse+good-first-issues%3A%3E0+language%3APython&type=repositories)　·　[JavaScript](https://github.com/search?q=stars%3A0+fork%3Afalse+archived%3Afalse+good-first-issues%3A%3E0+language%3AJavaScript&type=repositories)　·　[Rust](https://github.com/search?q=stars%3A0+fork%3Afalse+archived%3Afalse+good-first-issues%3A%3E0+language%3ARust&type=repositories)

网页入口排除 Fork、已归档仓库，寻找带有 **good first issue** 的 0 Star 项目。打开仓库后，还要看最近提交、Issue 讨论和现有 PR。

## 用脚本核对提交记录和任务状态

下载 [rescue.py](https://raw.githubusercontent.com/phantom233qwq/opensource-rescue/main/rescue.py)，在文件所在目录用 Python 3.9+ 运行，只需要标准库：

~~~sh
python3 rescue.py Python
python3 rescue.py Rust
python3 rescue.py
~~~

每个候选项目显示仓库名、许可证、两次提交的日期、一个 Issue 的标题和直达链接。不传语言就搜索所有语言。

| 筛选 | 脚本具体检查什么 |
| --- | --- |
| 关注度 | 当前 0 Star、非 Fork、未归档、GitHub 能识别许可证 |
| 时间跨度 | 仓库创建超过 1095 天；默认分支在 1095 天前和近 180 天内都能找到提交 |
| 可参与性 | 在最早的 100 条开放 good first issue 记录中，选一条未分配、未锁定的 Issue，跳过 PR |

这两次提交是时间跨度的证据，并不代表每年都有更新，也不保证来自同一维护者。机器人提交也可能入选。无人被指派不等于无人正在做。

脚本每次只查搜索结果前 12 个仓库，最多发出 37 个只读请求。GitHub 的匿名 API 有限额；遇到 403 或 429 请稍后再试，或使用上面的网页入口。没有匹配项只代表本次样本。

## 选中之后

1. 先读项目的贡献指南和 AI 使用规则，搜索是否已有相关 PR。
2. 在最新代码上复现问题。设计或需求不明确时，先问维护者。
3. 只改必要的部分，附上验证步骤和未验证项。不要批量留言或刷 PR。

## 贡献记录

| Pull Request | 贡献 | 状态 |
| --- | --- | --- |
| [VSTT #300](https://github.com/ssciwr/vstt/pull/300) | Qt 窗口与 Windows 快捷方式图标 | ![草稿](https://img.shields.io/github/pulls/detail/state/ssciwr/vstt/300) |
| [PyMail #14](https://github.com/adisakshya/pymail/pull/14) | 修复 Linux 命令行启动失败 | ![待审核](https://img.shields.io/github/pulls/detail/state/adisakshya/pymail/14) |

[查看合并统计](https://phantom233qwq.github.io/opensource-rescue/#work) · 状态徽章可能有缓存，以原始 PR 为准。工具只读，不会自动加星、留言或提交代码。

[MIT License](LICENSE)
