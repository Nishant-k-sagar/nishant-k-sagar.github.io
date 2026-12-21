---
title: "The Harness Landscape: Claude Code, Codex, Cursor, Copilot, Kiro, Gemini CLI, Aider, OpenCode, DeepSeek and More"
date: "2026-12-21"
cover: "/images/og/blog/the-harness-landscape.png"
tags: ["AI", "Harness Engineering", "Agentic engineering"]
status: "published"
excerpt: "Every coding agent is a model plus a harness. This post maps the harness landscape across terminal agents, AI-powered IDEs and cloud agents, then explains the context, memory, planning, tools and verification that decide how well a model performs in practice."
featured: false
highlighted: false
seo_title: "The Harness Landscape: Coding Agents Compared"
seo_description: "A tour of coding harnesses: Claude Code, Codex, Cursor, Copilot, Kiro, Gemini CLI, Aider, OpenCode and DeepSeek, and the components they share."
wrap_code: false
---

The first two posts in this series covered [what agentic development is](/blog/what-is-agentic-development/) and [what an agent is made of](/blog/anatomy-of-an-agent/): a model, a harness, and the components inside that harness. This post stays with the harness and looks outward, at the products built around it.

It has become common to observe that the raw capability of a model and the result you get from it in practice are not the same thing. The same model can behave very differently depending on the context it receives, the tools it can call, how its work is planned and verified, and what it is allowed to do without asking. That gap has turned harness design into a sector of its own.

Each frontier lab now ships a harness tuned to its own models, and a separate ecosystem of terminal agents, AI-powered IDEs and cloud agents has grown around the same set of problems. This post maps that landscape: the main harnesses, the components they share, and the implementation choices that make them different.

## Terminal-native coding agents

These are built to work through the terminal. They interact directly with repositories, read and modify files, execute commands and perform other development tasks. Some are tied to a single provider; others route to many.

- **Claude Code:** Anthropic's coding agent. It provides repository exploration, subagents, skills, hooks, MCP integration and context management. [Product page](https://claude.com/product/claude-code) and [documentation](https://code.claude.com/docs/en/overview).
- **Codex:** OpenAI's coding agent. It supports local development, delegated tasks, cloud execution and parallel agent workflows. [Product page](https://openai.com/codex/) and [open-source CLI](https://github.com/openai/codex).
- **Gemini CLI:** Google's open-source terminal agent. It supports extensions, MCP, hooks, skills and subagents. [GitHub repository](https://github.com/google-gemini/gemini-cli).
- **Aider:** An open-source AI pair programming tool. It follows a Git-based workflow, uses a repository map to understand the codebase, has an architect mode and supports multiple model providers. [aider.chat](https://aider.chat/).
- **OpenCode:** An open-source coding agent that supports multiple model providers, custom agents, plugins and MCP integrations. [opencode.ai](https://opencode.ai/) and [documentation](https://opencode.ai/docs).
- **Qwen Code:** Alibaba's open-source coding agent. It supports different model providers, skills, subagents and MCP. [GitHub repository](https://github.com/QwenLM/qwen-code).
- **Amp:** A coding agent with multi-model support, specialized subagents and remote execution environments called Orbs. [ampcode.com](https://ampcode.com/).
- **Goose:** An open-source agent developed by Block. It supports terminal and desktop workflows, extensions, recipes and MCP integrations, and can be used for tasks beyond software development. [GitHub repository](https://github.com/aaif-goose/goose).

## AI-powered IDEs and editor-integrated agents

These tools bring AI capabilities directly into the development environment. They combine the traditional code editor experience with agentic workflows: codebase indexing, inline context, background tasks and project rules.

- **Cursor:** An AI-powered code editor with codebase indexing, agent mode, background agents, project rules and model selection. [cursor.com](https://cursor.com/).
- **Windsurf:** An AI-powered IDE with its Cascade agent, codebase understanding, memories, workflows and tool integrations. It now lives on as [Devin Desktop](https://devin.ai/desktop).
- **GitHub Copilot:** Initially known for inline code completion, it has evolved into a broader ecosystem with chat, agent mode, coding agents, a CLI and GitHub integration. [GitHub Copilot](https://github.com/features/copilot).
- **Kiro:** AWS's agentic development environment. It follows a specification-driven approach, where requirements are converted into design documents and implementation tasks. It also provides [steering files](https://kiro.dev/docs/steering/) and [hooks](https://kiro.dev/docs/hooks/). [kiro.dev](https://kiro.dev/).
- **Google Antigravity:** Google's agentic development environment. It provides an IDE and an Agent Manager where multiple agents can work on development tasks, and agents can interact with the terminal and the browser. [antigravity.google](https://antigravity.google/) and [documentation](https://antigravity.google/docs/getting-started/).
- **Zed:** A high-performance code editor with integrated AI features, an agent panel and support for external coding agents. [zed.dev](https://zed.dev/) and [agent documentation](https://zed.dev/docs/ai/overview).
- **JetBrains Junie:** JetBrains' coding agent, integrated with its IDE ecosystem. It supports planning, project-aware development and CLI workflows. [junie.jetbrains.com](https://junie.jetbrains.com/).
- **Continue:** An open-source AI development platform that allows developers to configure models, rules, context providers and tools. [continue.dev](https://continue.dev/).
- **Cline:** An open-source coding agent available as an IDE extension and a CLI. It has separate Plan and Act modes, MCP integration and support for different model providers. [cline.bot](https://cline.bot/).
- **Kilo Code:** An open-source coding agent available across IDE, CLI, desktop and cloud environments. It supports multiple models, specialized modes and configurable agent workflows. [kilo.ai](https://kilo.ai/).

## Cloud-based and autonomous coding agents

Another development in this ecosystem is the ability to run coding agents in remote or isolated environments. Instead of running every operation locally, development tasks can be assigned to agents that work in separate environments. They can explore repositories, modify files, execute tests and prepare changes for review.

- **Devin:** An autonomous AI software engineering agent that can work on development tasks, execute code, test implementations and prepare pull requests. [devin.ai](https://devin.ai/).
- **OpenHands:** An open-source platform for building and running autonomous software engineering agents. It provides isolated execution environments and an SDK for building custom agents. [openhands.dev](https://www.openhands.dev/) and [documentation](https://docs.openhands.dev/overview/introduction).
- **Codex Cloud:** Runs coding tasks in isolated cloud environments with configured repositories, dependencies and tools. [Codex Cloud](https://learn.chatgpt.com/docs/cloud).
- **GitHub Copilot coding agent:** Can work on assigned GitHub issues and development tasks and prepare changes for review. [GitHub documentation](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent).
- **Cursor Background Agents:** Run development tasks in remote environments. [cursor.com](https://cursor.com/).
- **Replit Agent:** An AI-powered development environment that can build applications, configure databases and handle deployment within the Replit ecosystem. [Replit Agent](https://replit.com/products/agent).

These categories are not completely separate. Several products now provide terminal, IDE and cloud-based experiences together.

## Model providers and their harness ecosystems

It is important to understand that a model and its harness are two different components. The model provides reasoning and code-generation capabilities. The harness provides the surrounding environment, context, tools and execution mechanisms.

Some of the major model providers in this ecosystem include:

- **Anthropic** - Claude: [claude.com](https://claude.com/product/overview)
- **OpenAI** - GPT: [openai.com](https://openai.com/)
- **Google** - Gemini: [deepmind.google/models/gemini](https://deepmind.google/models/gemini/)
- **DeepSeek** - DeepSeek models: [deepseek.com](https://www.deepseek.com/)
- **Alibaba** - Qwen: [qwen.ai](https://qwen.ai/)
- **xAI** - Grok: [x.ai](https://x.ai/)
- **Mistral** - Mistral models: [mistral.ai](https://mistral.ai/)
- **Meta** - Llama: [dev.meta.ai](https://dev.meta.ai/)

Some companies have also built their own coding environments around their models, such as Claude Code, Codex, Gemini CLI and Qwen Code. Others build harnesses that accept models from multiple providers, with different levels of flexibility: OpenCode, Aider, Goose, Cline and Continue.

DeepSeek has also open-sourced its own harness, which follows a plugin-based architecture. Model adapters, the tool registry, sessions and even the agent loop are plugins that can be extended or replaced. [GitHub repository](https://github.com/deepseek-ai/deepseek-harness) and [architecture documentation](https://deepseek-harness.github.io/deepseek-harness/en/reference/).

## How a coding harness actually works

At a basic level, a coding harness manages the execution loop between the model and the development environment. The model does not directly access the filesystem, execute terminal commands or modify the repository. It requests those operations through tools made available by the harness. The harness executes them and returns the results.

A typical execution cycle looks like this:

1. The developer provides a task.
2. The harness collects relevant project instructions and codebase context.
3. The model processes the information and decides what needs to be done.
4. When required, the model requests a tool call.
5. The harness executes that tool and returns its output.
6. The model processes the result and decides the next action.
7. This continues until the task is complete or execution is stopped.
8. The harness can run tests and other verification steps to check the changes.

This is the basic agent loop. Actual implementations can be more complex, with planning, parallel agents, context compaction, retries and permission checks.

### 1. Context engineering and repository understanding

One of the major components of a coding harness is how it manages and provides context to the model. A large repository can have thousands of files, dependencies, configurations and relationships. Sending the entire codebase with every request is neither practical nor efficient, so different harnesses retrieve relevant information in different ways.

[Aider's repository map](https://aider.chat/docs/repomap.html) contains important classes, functions, definitions and their relationships. This provides a structural understanding of the repository without having to send every source file to the model. Other environments use codebase indexing, semantic search, symbol lookup and file retrieval to find relevant information.

This matters most in large repositories, where providing the right context can make a significant difference in the model's understanding of the existing architecture.

### 2. Memory and project instructions

Another important component is retaining project-specific information across different interactions. There is a difference between the current conversation context, persistent project instructions and reusable knowledge.

Files such as [CLAUDE.md](https://code.claude.com/docs/en/memory), [AGENTS.md](https://agents.md/), GEMINI.md and Cursor rules can provide information about project architecture, coding conventions, development commands and other requirements. This avoids explaining the same project details repeatedly.

However, these instructions do not always work in the same way. Some are loaded when a session starts, while others are loaded only when a particular task requires them.

### 3. Planning and task decomposition

Complex development tasks often require changes across multiple files and modules. Rather than directly generating code, some harnesses first break the task into smaller steps and create an implementation plan.

Kiro follows a specification-driven approach. It converts requirements into design documents and implementation tasks through [specs](https://kiro.dev/docs/specs/). Cline also provides separate [Plan and Act modes](https://docs.cline.bot/core-workflows/plan-and-act). Planning is used to understand the problem and prepare an approach, while Act mode is used to perform the actual changes.

This separation helps when working on larger features where implementation needs to follow a defined approach.

### 4. Subagents and parallel execution

Subagents allow a primary agent to delegate specific tasks to other agents. For example, one agent can explore a repository, another can investigate a bug, while another can review an implementation. Each subagent can work with its own context window and tools, and the parent agent receives the results and uses them to continue the main task.

Parallel execution also introduces another problem. Multiple agents may attempt to modify the same files or depend on changes made by other agents. Git worktrees and isolated execution environments help address this by providing separate working directories. Codex, Claude Code and OpenCode have different implementations of [agent delegation](https://code.claude.com/docs/en/sub-agents) and parallel workflows.

### 5. Tool execution and permissions

Tools are what allow an agent to interact with its development environment. Some common tools include filesystem operations, terminal and shell commands, Git operations, browser interaction, database queries, external APIs, and testing and debugging tools.

The harness manages how these tools are made available to the model and how their execution is controlled. For example, an agent might be allowed to read files automatically but require approval before executing certain shell commands or accessing sensitive resources. This introduces concepts such as permissions, [sandboxing](https://code.claude.com/docs/en/sandboxing), approval mechanisms and execution boundaries.

### 6. Verification and feedback loops

Generating code is only one part of software development. The implementation also needs to be verified.

Coding harnesses can execute tests, linters, type checks and build commands. The resulting errors can then be supplied back to the model for further corrections. This creates a continuous feedback loop:

**Generate code → Execute tests → Inspect failures → Make corrections → Test again.**

[Aider](https://aider.chat/docs/usage/lint-test.html) supports automatic linting and testing after code modifications. Other harnesses also integrate similar verification steps into their execution workflows.

A successful response from a model does not necessarily mean that the implementation is correct. Verification is a separate and important part of the development process.

## Some common components across these harnesses

While exploring their implementations, a few concepts appear repeatedly.

- **[MCP (Model Context Protocol)](https://modelcontextprotocol.io/):** A protocol for connecting agents with external tools, resources and data sources.
- **[Agent Skills](https://code.claude.com/docs/en/skills):** Reusable instructions and workflows that provide specialized capabilities. They can also contain supporting scripts and reference materials.
- **[Hooks](https://code.claude.com/docs/en/hooks):** Predefined actions that execute at specific stages of an agent's lifecycle. These can be used for automated checks, formatting and other predefined operations.
- **[Subagents](https://code.claude.com/docs/en/sub-agents):** Specialized agents that handle individual tasks, often with separate context windows.
- **[Git worktrees](https://git-scm.com/docs/git-worktree):** Separate working directories that allow multiple agents to work on different tasks without interfering with each other's changes.
- **[Context compaction](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents):** Summarizing accumulated context when the available context window becomes constrained.
- **[Sandboxing](https://code.claude.com/docs/en/sandboxing):** Restricting the execution environment and permissions available to agents.
- **[Agent instructions](https://agents.md/):** Project-specific rules and conventions supplied through instruction files and configurations.

These components serve different purposes. MCP provides external connectivity, skills provide reusable capabilities, hooks allow predefined actions to be executed, and subagents help distribute work.

Even when two harnesses use the same underlying model, differences in these components can produce considerably different results. The harness itself has become an important part of the AI development stack, rather than just an interface for interacting with models.

## Different approaches across the harness landscape

There are some interesting implementation differences across these products.

| Harness | Particular approach or implementation |
|---|---|
| Claude Code | Context-aware subagents, hooks, skills and permission controls |
| Codex | Isolated cloud task environments and parallel engineering workflows |
| Cursor | Editor-integrated codebase retrieval and background execution |
| GitHub Copilot | Integration of IDE agents with delegated GitHub coding agents |
| Kiro | Requirements → Design → Implementation tasks |
| Google Antigravity | Agent Manager coordinating agents with IDE and browser interaction |
| Gemini CLI | Extensible terminal agent with headless and automation workflows |
| Aider | Repository map, Git-based changes and separate architect and editor models |
| OpenCode | Provider flexibility, plugins and multiple agent sessions |
| DeepSeek Harness | Plugin architecture where components, including model adapters and the agent loop, can be extended or replaced |
| Cline | Separate Plan and Act modes |
| Amp | Multi-model orchestration and remote execution environments |
| Continue | Configurable models, rules, context providers and tools |
| JetBrains Junie | IDE-aware project understanding and planning |

These differences show that every harness is solving a similar set of problems, but the way each one approaches them is quite different.

## Benchmarks versus harness performance

Another important distinction is between model benchmarks and harness performance. A benchmark such as [SWE-bench](https://www.swebench.com/) may evaluate how well a model solves a coding problem, and [Terminal-Bench](https://www.tbench.ai/) evaluates agents on real terminal tasks. But a real development environment also needs to retrieve relevant context, use tools, handle failures, maintain state and verify its changes.

Thus, the final output is not only dependent on the model. The environment in which it operates and the way its execution is managed also have a significant impact.

That is why the harness deserves its own place in the stack. The next post in this guide moves from the landscape into use cases, and the parts that follow go deeper into context engineering, tools and MCP, execution mechanics and orchestration.
