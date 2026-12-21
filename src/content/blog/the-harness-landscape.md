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

It has become common to observe that the raw capability of a model and the result you get from it in practice are not the same thing. The same model can behave very differently depending on the context it receives, the tools it can call, how its work is planned and verified, and what it is allowed to do without asking. That gap is why so much work now goes into the harness around the model.

Many frontier labs now ship a harness tuned to their own models, and a separate ecosystem of terminal agents, AI-powered IDEs and cloud agents has grown around the same set of problems. This post maps that landscape: the main harnesses, the components they share, and the implementation choices that make them different.

## Terminal-native coding agents

These are built to work through the terminal. They interact directly with repositories, read and modify files, execute commands and perform other development tasks. Some are tied to a single provider; others route to many.

- **Claude Code:** Anthropic's coding agent, built around Claude models. It provides repository exploration, subagents, skills, hooks, MCP integration, context management and permission controls. Claude models can be accessed directly through Anthropic or through cloud providers such as Amazon Bedrock, Google Cloud's Agent Platform (formerly Vertex AI) and Microsoft Foundry.
- **Codex:** OpenAI's coding agent. It supports local development, delegated tasks, cloud execution and parallel agent workflows.
- **Gemini CLI:** Google's open-source terminal agent. It supports extensions, MCP, hooks, skills and subagents.
- **Aider:** An open-source AI pair programming tool. It follows a Git-based workflow, uses a repository map to understand the codebase, has an architect mode and supports multiple model providers.
- **OpenCode:** An open-source coding agent that supports multiple model providers, custom agents, plugins and MCP integrations.
- **Qwen Code:** Alibaba's open-source coding agent. It supports OpenAI-compatible, Anthropic and Gemini/Vertex AI model providers, along with skills, subagents and MCP.
- **Amp:** A coding agent with multi-model support, specialized subagents and remote execution environments called Orbs.
- **Goose:** An open-source agent developed by Block. It supports terminal and desktop workflows, extensions, recipes and MCP integrations, and can be used for tasks beyond software development.

## AI-powered IDEs and editor-integrated agents

These tools bring AI capabilities directly into the development environment. They combine the traditional code editor experience with agentic workflows: codebase indexing, inline context, background tasks and project rules.

- **Cursor:** An AI-powered code editor with codebase indexing, agent mode, background agents, project rules and model selection.
- **Devin Desktop (formerly Windsurf):** An AI-powered IDE built on the Windsurf editor, now centered on Cognition's Devin agents and a command center for managing local and cloud agents. It was renamed from Windsurf to Devin Desktop in June 2026.
- **GitHub Copilot:** Initially known for inline code completion, it has evolved into a broader ecosystem with chat, agent mode, coding agents, a CLI and GitHub integration.
- **Kiro:** AWS's agentic development environment. It follows a specification-driven approach, where requirements are converted into design documents and implementation tasks. It also provides steering files and hooks.
- **Google Antigravity:** Google's agentic development environment. It provides an IDE and an Agent Manager where multiple agents can work on development tasks, and agents can interact with the terminal and the browser.
- **Zed:** A high-performance code editor with integrated AI features, an agent panel and support for external coding agents.
- **JetBrains Junie:** JetBrains' coding agent, integrated with its IDE ecosystem. It supports planning, project-aware development and CLI workflows.
- **Continue:** An open-source AI development platform that allows developers to configure models, rules, context providers and tools.
- **Cline:** An open-source coding agent available as an IDE extension and a CLI. It has separate Plan and Act modes, MCP integration and support for different model providers.
- **Kilo Code:** An open-source coding agent available across IDE, CLI, desktop and cloud environments. It supports multiple models, specialized modes and configurable agent workflows.

## Cloud-based and autonomous coding agents

Another development in this ecosystem is the ability to run coding agents in remote or isolated environments. Instead of running every operation locally, development tasks can be assigned to agents that work in separate environments. They can explore repositories, modify files, execute tests and prepare changes for review.

- **Devin:** An autonomous AI software engineering agent that can work on development tasks, execute code, test implementations and prepare pull requests.
- **OpenHands:** An open-source platform for building and running autonomous software engineering agents. It provides isolated execution environments and an SDK for building custom agents.
- **Codex Cloud:** Runs coding tasks in isolated cloud environments with configured repositories, dependencies and tools.
- **GitHub Copilot coding agent:** Can work on assigned GitHub issues and development tasks and prepare changes for review.
- **Cursor Background Agents:** Run development tasks in remote environments.
- **Replit Agent:** An AI-powered development environment that can build applications, configure databases and handle deployment within the Replit ecosystem.

These categories are not completely separate. Several products now provide terminal, IDE and cloud-based experiences together.

## Model providers and their harness ecosystems

It is important to understand that a model and its harness are two different components. The model provides reasoning and code-generation capabilities. The harness provides the surrounding environment, context, tools and execution mechanisms. They are separate decisions: a model provider does not have to build a harness, and a harness does not have to be tied to one provider.

Some of the major model providers in this ecosystem include:

- **Anthropic** - Claude
- **OpenAI** - GPT
- **Google** - Gemini
- **DeepSeek** - DeepSeek models
- **Alibaba** - Qwen
- **xAI** - Grok
- **Mistral** - Mistral models
- **Meta** - Llama

Some companies have also built their own coding environments around their models, such as Claude Code, Codex, Gemini CLI and Qwen Code. Others build harnesses that accept models from multiple providers, with different levels of flexibility: OpenCode, Aider, Goose, Cline and Continue.

Supporting multiple providers also means different things in practice. Some harnesses let the developer choose one model at the start of a session, some route individual tasks or subagents to different models, and some fall back to another model or provider when a request fails or is rate-limited. Labels like "provider-flexible" or "multi-model" can therefore hide quite different levels of routing.

DeepSeek has also open-sourced its own harness, which follows a plugin-based architecture. Every part of the product, including model adapters, the tool registry, the session log and the agent loop itself, is a plugin that can be replaced through configuration. [Architecture documentation](https://deepseek-harness.github.io/deepseek-harness/en/reference/).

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

[Aider's repository map](https://aider.chat/docs/repomap.html) is a condensed map of the repository's important classes, functions, definitions and their relationships, giving the model a structural outline without sending every source file. Other harnesses combine different retrieval methods: building an index of files and chunks, using semantic search to match a description against code, looking up symbols by name through parsers or language servers, and letting the agent retrieve specific files as needed.

Retrieval is only one part of context management. Harnesses also summarize older turns, truncate or offload large tool outputs, and give subagents their own context windows so the main conversation does not fill up as quickly. This matters most in large repositories, where providing the right context can make a significant difference in the model's understanding of the existing architecture.

### 2. Memory and project instructions

Another important component is retaining project-specific information across different interactions. Four kinds of context are easy to blur together: the current session context (conversation history, tool output and edits, which is temporary), project instructions (rules in files such as [CLAUDE.md](https://code.claude.com/docs/en/memory), [AGENTS.md](https://agents.md/), GEMINI.md and Cursor rules that describe architecture, conventions and commands), persistent memory (notes the agent saves across sessions about decisions or preferences), and retrieved context (files, search results and documentation pulled in when a task needs them).

These are not managed in the same way. Some instruction files are loaded when a session starts, while others are loaded only when a particular task requires them. Memory features also differ in what gets saved, where it is stored, and whether a developer can inspect or edit it.

### 3. Planning and task decomposition

Complex development tasks often require changes across multiple files and modules. Rather than directly generating code, some harnesses first break the task into smaller steps and create an implementation plan.

Kiro follows a specification-driven approach. It converts requirements into design documents and implementation tasks through [specs](https://kiro.dev/docs/specs/). Cline also provides separate [Plan and Act modes](https://docs.cline.bot/core-workflows/plan-and-act). Planning is used to understand the problem and prepare an approach, while Act mode is used to perform the actual changes.

This separation helps when working on larger features where implementation needs to follow a defined approach.

### 4. Subagents and parallel execution

Subagents allow a primary agent to delegate specific tasks to other agents. For example, one agent can explore a repository, another can investigate a bug, while another can review an implementation. Each subagent can work with its own context window and tools, and the parent agent receives the results and uses them to continue the main task.

Subagents are not free, though. Each one needs a clear task description, starts with less context than the parent, and returns a summary rather than its full working state. That adds coordination and token overhead, and duplicated exploration can offset the speedup.

Parallel execution also introduces another problem. Multiple agents may attempt to modify the same files or depend on changes made by other agents. Git worktrees give agents separate working directories and branches so their changes do not collide. Codex, Claude Code and OpenCode have different implementations of agent delegation and parallel workflows.

### 5. Tool execution and permissions

Tools are what allow an agent to interact with its development environment. Some common tools include filesystem operations, terminal and shell commands, Git operations, browser interaction, database queries, external APIs, and testing and debugging tools.

The harness manages how these tools are made available to the model and how their execution is controlled. For example, an agent might be allowed to read files automatically but require approval before executing certain shell commands or accessing sensitive resources.

These controls act at different layers. Permission rules and approval mechanisms decide whether a tool call may run. Sandboxing restricts what a running process can access, such as which files it can write or which hosts it can reach over the network. Containers and virtual machines go further by isolating the whole execution environment. Git worktrees address a different problem: they separate parallel agents' checkouts and branches, but they do not provide security isolation.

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
- **[Git worktrees](https://git-scm.com/docs/git-worktree):** Separate Git working directories tied to the same repository, allowing agents to work on different branches without interfering with each other's files. They are not a security boundary.
- **[Context compaction](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents):** Compressing or summarizing older context when the available context window fills up, one of several techniques for managing context.
- **[Sandboxing](https://code.claude.com/docs/en/sandboxing):** Restricting what an agent's processes can read, write or reach over the network.
- **Agent instructions:** Project-specific rules and conventions supplied through instruction files and configurations.

These components serve different purposes. MCP provides external connectivity, skills provide reusable capabilities, hooks allow predefined actions to be executed, and subagents help distribute work.

Even when two harnesses use the same underlying model, differences in these components can produce considerably different results. The harness itself has become an important part of the AI development stack, rather than just an interface for interacting with models.

## Different approaches across the harness landscape

There are some interesting implementation differences across these products.

| Harness | Primary differentiator |
|---|---|
| Claude Code | Anthropic's agent with skills, hooks, subagents and layered permission controls |
| Codex | Delegated cloud tasks and parallel agent workflows |
| Cursor | Editor-integrated codebase retrieval and background agents |
| GitHub Copilot | IDE assistance connected to delegated GitHub coding agents |
| Kiro | Spec-driven flow from requirements to design to implementation tasks |
| Google Antigravity | Agent Manager coordinating agents across editor, terminal and browser |
| Gemini CLI | Open-source terminal agent with extensions, hooks and automation workflows |
| Aider | Repository map and Git-native pair programming with separate architect and editor models |
| OpenCode | Provider-flexible, plugin-extensible terminal agent with multiple sessions |
| DeepSeek Harness | Plugin architecture where model adapters, tools, sessions and the agent loop are replaceable through configuration |
| Cline | Separate Plan and Act modes |
| Amp | Multi-model agent with remote Orbs execution environments |
| Continue | Configurable models, rules, context providers and tools |
| JetBrains Junie | JetBrains IDE integration with planning and project awareness |

These differences show that every harness is solving a similar set of problems, but the way each one approaches them is quite different.

## Benchmarks versus harness performance

Another important distinction is between benchmark scores and real-world harness performance. Benchmarks such as [SWE-bench](https://www.swebench.com/) and [Terminal-Bench](https://www.tbench.ai/) measure how well an agent setup resolves real coding issues or completes terminal tasks. SWE-bench's default Verified leaderboard, for example, runs every model in the same lightweight scaffold so models are compared under fixed conditions, while Terminal-Bench lists both the model and the agent used. A benchmark result is therefore best read as the performance of a particular model-harness combination on a particular task distribution, not as a property of the model alone.

Everyday development also asks more of a harness than a benchmark run usually does: retrieve relevant context, use tools, handle failures over long sessions, maintain state and verify changes. Thus, the final output is not only dependent on the model. The environment in which it operates and the way its execution is managed also have a significant impact.

That is why the harness deserves its own place in the stack. The next post in this guide moves from the landscape into use cases, and the parts that follow go deeper into context engineering, tools and MCP, execution mechanics and orchestration.
