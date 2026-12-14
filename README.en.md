# Claude Code · Companion Repository

[Deutsch](README.md) · **English**

Welcome to the official companion repository for the **Claude Code Practitioner** series (2026 editions).

This repository is the book's maintained workbench: runnable project code, reusable templates, a command reference, and a changelog for material that may change after printing.

> 📘 **The English book on Amazon**
> - Paperback: https://www.amazon.com/dp/B0HH7RD313
> - Kindle edition: will be added here when its Amazon detail page is live

---

## Why this repository exists

Claude Code changes quickly. A printed handbook therefore needs a maintained reference outside the page:

- The **book** teaches the stable method: read, plan, change, verify, and correct.
- This **repository** provides runnable code, copyable templates, and dated updates.
- For version-sensitive details, a newer dated repository entry takes precedence over the printed edition. Your installed version's `/help` output and the current provider documentation remain authoritative.

## English-edition map

The repository was created for the longer German handbook, so its directory numbers follow that edition. The English volumes map to these projects:

| English edition | Repository directory | What you build |
|---|---|---|
| Chapter 13 | [`projekte/24-saas-web-app/`](projekte/24-saas-web-app/) | A SaaS web application from an empty repository |
| Chapter 14 | [`projekte/26-legacy-refactor/`](projekte/26-legacy-refactor/) | A legacy codebase brought under test and refactored safely |
| Volume 2, Chapter 10 | [`projekte/25-mcp-n8n/`](projekte/25-mcp-n8n/) | An MCP + n8n inquiry-triage pipeline with human approval |
| Volume 2, Chapter 12 | [`projekte/28-agenten-team/`](projekte/28-agenten-team/) | A governed review, changelog, and dependency-audit agent team |
| Appendix A | [`referenz/befehlsreferenz.md`](referenz/befehlsreferenz.md) | Maintained Claude Code command reference |
| Appendix E | [`CHANGELOG.md`](CHANGELOG.md) | Corrections and version-sensitive updates |

The remaining project and template directories belong to material covered by the German edition or later volumes. They are useful extras but are not required for these English projects.

## Repository structure

```text
.
├── README.md                     # German entry point
├── README.en.md                  # English entry point
├── CHANGELOG.md                  # Updates since publication
├── CONTRIBUTING.md               # How to report errors or contribute
├── projekte/
│   ├── 24-saas-web-app/          # English Chapter 13
│   ├── 25-mcp-n8n/
│   ├── 26-legacy-refactor/       # English Chapter 14
│   ├── 27-daten-dashboard/
│   └── 28-agenten-team/
├── vorlagen/                     # Reusable German-edition templates
└── referenz/
    └── befehlsreferenz.md        # Command reference
```

Project-level documentation currently retains the German edition's language and chapter numbering. Commands, filenames, and code are directly usable; this page provides the authoritative English-edition mapping.

## Prerequisites

- **Node.js 20+** for the JavaScript and web projects — check with `node -v`
- **Git** for cloning and the version-control workflows used in the book
- **Claude Code**, installed and signed in — check with `claude --version`
- Any additional runtime named in the selected project's own `README.md`

## Quick start

```bash
# 1. Clone the companion repository
git clone https://github.com/zukahazdret-gif/claude-code-praxishandbuch.git
cd claude-code-praxishandbuch

# 2. Choose the project for the English edition
cd projekte/24-saas-web-app   # Chapter 13
# or: cd projekte/26-legacy-refactor   # Chapter 14

# 3. Read the project-specific instructions
cat README.md
```

The project directories include intermediate states where they help you compare your work with a known checkpoint. Use them to inspect and recover your work, not as a substitute for the decisions taught in the chapters.

## Command reference and updates

- [`referenz/befehlsreferenz.md`](referenz/befehlsreferenz.md) groups the commands discussed in the handbook. Your installed version's `/help` output is authoritative when names or options differ.
- [`CHANGELOG.md`](CHANGELOG.md) records corrections, renamed commands, model changes, and other updates made after publication.

To receive significant updates without watching every commit, select **Watch → Custom → Releases** on GitHub when releases are available.

## Reporting an error

Open a GitHub issue and include:

- **Where:** chapter, appendix, section, or repository path
- **What:** the behavior you observed and what the book or repository described
- **Environment:** operating system, `claude --version`, model, and relevant runtime version
- **Reproduction:** the smallest example that demonstrates the problem

Remove API keys, tokens, customer data, private repository content, and other secrets before attaching logs or screenshots. Technical corrections belong in an issue rather than an Amazon review so they can be reproduced and fixed.

## A small request

If the handbook helped you, two honest sentences on its Amazon page make a meaningful difference to an independent publication:

- [Review the English paperback](https://www.amazon.com/review/create-review?asin=B0HH7RD313)

Critical feedback is welcome. Please use a GitHub issue for reproducible technical errors and an Amazon review for your experience as a reader.

## License

The **code** in this repository is available under the [MIT License](LICENSE). The book's prose is not included in that license and remains protected by copyright.

*Repository map current for the 2026 English edition. Claude Code and model names may change; consult the dated changelog and current provider documentation for version-sensitive details.*
