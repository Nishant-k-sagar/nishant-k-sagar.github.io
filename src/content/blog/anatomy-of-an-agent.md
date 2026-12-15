---
title: "Anatomy of an Agent: Models, Tools, Context, Loop, Harness, and How One Turn Works"
date: "2026-12-06"
cover: "/images/og/blog/anatomy-of-an-agent.png"
tags: ["AI Agents", "Orchestration", "Harness"]
subjects: ["AI/ML"]
status: "published"
excerpt: "An agent is more than a model with a system prompt. This post breaks down the model and the harness, the components inside the harness, and follows a single agent turn from request to final response."
featured: false
highlighted: false
seo_title: "Anatomy of an Agent: Models, Tools, Context and Harness"
seo_description: "What an agent is built of: the model, harness, instructions, context, memory, tools, control loop, runtime, guardrails, observability, and one full agent turn."
wrap_code: false
---

As you have heard the term Agent in the [first blog](/blog/what-is-agentic-development/) of the [Beginner's Guide to Agentic Development](/blog/a-beginner-s-guide-to-ai-and-agentic-engineering/), it is time to deep dive into its components. What is an agent built of? What makes an ordinary LLM application an agent? What are the different components responsible for making an agent work?

Before knowing the parts of an agent, first let's get a basic understanding of its working. How does it perform its tasks? Later, we will understand each component in a more explanatory way.

## Understanding the Working of an Agent

In the simplest way, an agent's request flow sequence looks something like this:

```mermaid
flowchart TD
    A([User Input / Request]) --> B["Receive & Process Input"]
    B --> C["Understand Request / Build Context"]
    C --> D[Reason]
    D --> E[Plan]
    E --> F[Act]
    F --> G[Observe]
    G --> H{Task Complete?}
    H -- No --> D
    H -- Yes --> I[Generate Final Response]
    I --> J([Output to User])
```

And it runs in loops. So, it becomes more generally like this:

```mermaid
flowchart TD
    A([User Input / Request]) --> B["Receive & Process Input"]
    B --> C["Understand Request & Build Context"]
    C --> D[Reason]
    D --> E[Plan]
    E --> F[Act]
    F --> G[Observe Results]
    G --> H[Evaluate Results]
    H --> I{Task Complete?}
    I -- No --> J[Update Context / Memory]
    J --> D
    I -- Yes --> K[Generate Final Response]
    K --> L([Output to User])
```

So basically, an agent is a loop that keeps processing information, reasoning about the current situation, planning the next steps, performing actions, and observing their results until it achieves the target goal or reaches a stopping condition. Thus, we can break down the agent's working into five major steps:

1. **Perceive:** Receive inputs from the user or the environment and understand the available information.
2. **Reason:** Understand the problem, identify constraints, and figure out what needs to be done.
3. **Plan:** Decide the sequence of actions required to achieve the target.
4. **Act:** Perform the required actions using available tools and capabilities.
5. **Observe:** Examine the results of those actions and evaluate whether the objective has been achieved.

And after observation, it either loops again to perform the remaining tasks or generates the final output. One important thing to understand here is that these are logical steps, not necessarily separate LLM calls. Multiple steps can happen within a single model invocation, while some tasks may require multiple model calls and tool executions.

## Anatomy of an Agent

Now that we have a basic understanding of how an agent works, let's look at what it actually consists of. At a high level, we can divide an agent into two major building blocks:

**Agent = Model + Harness**

### 1. Model

The model is the brain of the agent. It is generally an LLM responsible for understanding instructions, interpreting context, reasoning, generating responses, and deciding which actions to take. For example, GPT, Claude, Gemini, and Qwen model families.

But there is an important thing to understand here. A model is stateless by nature when it comes to independent inference calls. It does not automatically remember previous conversations, maintain task progress, or retain the state of its previous execution. Whenever we make a new inference call, we need to provide the relevant context again.

So, how does an agent maintain its state? How does it remember previous interactions? How does it execute tools and continue working on a task? This is where the harness comes into the picture.

### 2. Harness

Everything surrounding the model that enables it to work as an agent can broadly be classified as the harness. Be it the execution loop, orchestration, instructions, memory, tools, context management, runtime environment, or guardrails.

Think of it this way: the model is the brain, while the harness provides everything required by that brain to interact with its environment and perform tasks.

A model can generate a response, but the harness enables it to:

- Maintain context across multiple steps.
- Access external information.
- Execute functions and API calls.
- Maintain task state.
- Observe and evaluate execution results.
- Recover from errors.
- Operate within defined permissions and constraints.
- Continue working until the objective is achieved or execution must stop.

Thus, the harness makes the model capable of operating as an agent.

## Components of an Agent Harness

Now let's break down the major components of a harness and understand what each one does.

### 1. Instructions and System Guidelines

Before an agent starts performing any task, it needs to know how it is supposed to behave. This is where instructions and system guidelines come into play. They define the agent's identity, responsibilities, objectives, boundaries, and expected behaviour. For example, consider a coding agent. It might have instructions such as:

- You are a senior software engineer.
- Follow the existing project architecture and coding conventions.
- Write maintainable and production-ready code.
- Do not modify unrelated files.
- Run relevant tests before completing a task.
- Never expose environment variables or secrets.

These instructions establish the rules under which the agent operates. Apart from system instructions, we can also have developer instructions, task-specific instructions, tool usage guidelines, and other configurations. So basically, instructions tell the agent how it should behave and what conditions it needs to follow while performing a task.

### 2. Context Management

An LLM does not automatically know everything about the task it is working on. It needs relevant information to understand the problem and make meaningful decisions. This is where context management comes into play. Context management is responsible for collecting, organizing, and providing the required information to the model.

Context can consist of:

- System instructions.
- Developer instructions.
- User requests.
- Previous conversation history.
- Available tools and their descriptions.
- Retrieved documents and external information.
- Current task state.
- Results from previous execution steps.

For example, suppose you ask a coding agent:

> "Fix the authentication issue in my application."

Now, this instruction alone is not sufficient for the agent to fix the issue. It might need to inspect:

- Project structure.
- Authentication-related source files.
- Existing implementation.
- Error logs.
- Relevant documentation.
- Previously attempted fixes.

The harness needs to collect the relevant information and provide it to the model. This process of collecting and preparing information for the model is generally referred to as context assembly.

Another important thing is that LLMs have a limited context window. We cannot keep adding information indefinitely. As the conversation or task grows, the harness may need to summarize previous interactions, retrieve only relevant information, or remove unnecessary context. This is where context engineering becomes important. So basically, context management ensures that the model has the right information available when it needs to make a decision.

### 3. Memory and State Management

Now, context and memory might sound like the same thing, but they are not. Context is the information provided to the model during an inference call. Memory is the mechanism through which an agent can preserve and retrieve useful information across different execution steps, tasks, or sessions. And state management is responsible for tracking the current status and progress of an ongoing task. Let's understand these separately.

**A. Short-term memory**

This maintains information relevant to the current conversation or task. For example:

- Previous user messages.
- Results of previous tool calls.
- Intermediate task information.
- Current task progress.

**B. Long-term memory**

This stores information that might be useful across multiple conversations or tasks. For example:

- User preferences.
- Project architecture.
- Frequently used configurations.
- Previously learned information.

**C. Execution state**

This keeps track of where the agent currently stands. For example:

- Current task identifier.
- Completed steps.
- Pending actions.
- Current execution stage.
- Retry counters.
- Tool execution status.

One more thing: Memory does not necessarily mean that we need a vector database. Depending on the requirements, memory can be implemented using databases, files, key-value stores, conversation histories, vector databases, or a combination of these. For example, we might use Redis for short-lived state, PostgreSQL for persistent task information, and a vector database for semantic retrieval.

So basically, memory helps an agent retain useful information, while state management keeps track of its current execution progress.

### 4. Tools and Tool Execution

An LLM can understand a request, generate code, explain concepts, and decide what action should happen next. But generating a response is not the same as actually performing an operation. For example, consider this request:

> "Find all the open issues in my GitHub repository and create a summary."

An ordinary LLM without external capabilities cannot directly inspect your GitHub repository. This is where tools become important. Tools are callable functions, APIs, or other capabilities that allow an agent to interact with external systems and its execution environment. They can include:

- Functions.
- API integrations.
- Database queries.
- File system operations.
- Web search.
- Browser automation.
- Code execution.
- Shell commands.
- Sandboxed environments.

For example, a coding agent might have access to the following tools:

| Tool | Purpose |
| --- | --- |
| `read_file` | Read source files |
| `write_file` | Create or modify files |
| `search_code` | Search through a codebase |
| `run_tests` | Execute test suites |
| `terminal` | Execute shell commands |
| `web_search` | Retrieve external information |

But how does an LLM actually use these tools? The process generally looks something like this:

1. The harness provides the model with available tool descriptions and their input schemas.
2. The model determines whether a tool is required.
3. It generates a structured tool call containing the tool name and arguments.
4. The harness receives the request, validates it, and executes the corresponding tool.
5. The execution result is returned to the model as new context.
6. The model evaluates the result and decides what to do next.

Notice something important here. The model does not necessarily execute the tool itself. It only generates a request to perform an action. The harness or runtime is responsible for actually executing it. This separation is important because the harness can validate arguments, enforce permissions, restrict access, and handle execution errors.

### 5. Control Loop and Orchestration

This is arguably one of the most important components of an agent. Remember the earlier flowchart? Perceive → Reason → Plan → Act → Observe. The control loop is responsible for managing this entire process. It decides when to invoke the model, when to execute a tool, when to update the context, and when to continue or stop the execution.

Let's understand this with a simplified implementation:

```python
def run_agent(user_request):

    context = build_context(user_request)

    while True:

        response = model.generate(context)

        if response.type == "final":
            return response.content

        if response.type == "tool_call":

            result = execute_tool(
                response.tool_name,
                response.arguments
            )

            context.append({
                "tool_result": result
            })

        context = update_context(context)
```

This is only a conceptual representation of an agent loop. A production implementation would also need error handling, validation, permission checks, execution limits, and other safeguards.

Apart from the control loop, orchestration is responsible for coordinating different components of the agent. It handles things like:

- Model invocations.
- Tool execution.
- Context updates.
- Memory retrieval and persistence.
- Execution transitions.
- Retry and recovery mechanisms.
- Completion conditions.

Not every agent needs the same orchestration architecture. Some agents use a simple sequential loop, while others use state machines, graph-based workflows, parallel execution, or even multiple agents working together. So basically, orchestration manages how different components work together, while the control loop manages the agent's execution cycle.

### 6. Runtime and Execution Environment

Tools define what an agent can do, but where does it actually execute those operations? This is where the runtime and execution environment come into play.

Consider a coding agent that needs to modify a project, install dependencies, execute tests, and inspect the results. It needs an environment in which these operations can actually happen. This environment might provide:

- File system access.
- Terminal or shell access.
- Programming language runtimes.
- Package managers.
- Network access.
- Browser access.
- Containerized or sandboxed execution.
- Resource and process management.

For example, a coding agent might operate inside a Docker container with Python, Node.js, Git, and the project repository already configured. Whenever the agent requests an operation, the runtime provides the environment in which that operation is executed. It can also enforce resource limits, isolate processes, and restrict filesystem or network access. So basically, the runtime provides the actual environment in which an agent performs its operations.

### 7. Guardrails and Safety

Now, giving an agent access to tools and external systems also introduces additional risks. An agent might execute an unintended operation, access restricted information, modify the wrong files, or perform an action that should require human approval. This is where guardrails come into play. Guardrails establish boundaries around what an agent is allowed to do. They can operate at different levels.

**Input validation**

- Validate incoming requests.
- Detect malformed or unsupported inputs.
- Identify potentially unsafe instructions.

**Tool-level restrictions**

- Restrict access to specific tools.
- Validate tool arguments.
- Enforce API permissions.
- Prevent unauthorized filesystem access.

**Execution-level restrictions**

- Apply timeouts and resource limits.
- Restrict network access.
- Execute untrusted code in isolated environments.
- Limit the number of retries or execution steps.

**Human-in-the-loop approvals**

- Require confirmation before deleting files.
- Request approval before sending emails.
- Require authorization before making financial transactions.
- Pause execution before sensitive operations.

One important thing to understand is that we should not rely entirely on the LLM following instructions to enforce safety. Critical restrictions should be implemented at the application and infrastructure levels. So basically, guardrails ensure that an agent operates within its permitted boundaries.

### 8. Observability, Logging, and Evaluation

An agent can execute dozens of operations before completing a single user request. But how do we know what happened during those operations? How do we identify where something went wrong? How do we measure whether the agent is actually performing well? This is where observability and evaluation become important.

Observability provides visibility into the agent's execution process. It can capture:

- Model inputs and outputs.
- Tool calls and their results.
- Execution duration.
- Token consumption.
- Errors and retries.
- Context size.
- Task completion status.
- Human approval events.

Evaluation helps us determine whether the agent is actually performing its tasks correctly. For example, a coding agent might be evaluated using:

- Unit test results.
- Integration test results.
- Static analysis.
- Code quality checks.
- Task completion criteria.
- Human review.

Observability tells us what happened during execution, while evaluation helps us determine whether the outcome was good. So basically, these components help developers debug, measure, improve, and maintain the reliability of an agent.

## How Everything Works Together: Anatomy of One Agent Turn

Now that we have understood the major components of an agent, let's see how they actually work together. Understanding each component individually is one thing, but understanding how they interact during an actual execution is equally important.

Let's take a practical example. Suppose a user asks a coding agent:

> "Find the authentication bug in my application, fix it, and run the relevant tests."

What happens behind the scenes?

### Step 1: Receive the Request

The user submits the request. The harness receives it and initializes the task. It identifies the user's objective and retrieves any necessary session or project information.

### Step 2: Build Context

The harness prepares the information required by the model. This might include:

- System instructions.
- Coding guidelines.
- User request.
- Project information.
- Available tool descriptions.
- Relevant previous context.

The resulting information is assembled and provided to the model.

### Step 3: Reason and Decide

The model processes the request and determines what needs to be done. It might decide that it first needs to inspect the authentication implementation. So, it requests the `search_code` or `read_file` tool.

### Step 4: Execute the Tool

The harness receives the tool request. It validates the arguments, checks permissions, and executes the corresponding operation in the runtime environment. The tool returns the relevant source code or search results.

### Step 5: Observe and Update Context

The harness receives the execution result and adds it to the current context. The model can now inspect the authentication implementation. It may identify a bug and decide to examine another file or inspect the related test cases.

### Step 6: Repeat the Loop

The model requests additional tools as necessary. For example:

- Read the authentication middleware.
- Inspect the token validation logic.
- Modify the problematic implementation.
- Execute the relevant tests.

Each operation produces a result that becomes available to the model. The process continues until the task is completed or the agent reaches an execution limit or another stopping condition.

### Step 7: Evaluate and Complete

The agent receives the test results. If the tests fail, it may inspect the failure and attempt another correction. If the relevant tests pass and the completion criteria are satisfied, the agent prepares its final response. The harness records the execution outcome and returns the response to the user.

## Final Mental Model

Let's bring everything together. An agent is not simply an LLM with a system prompt or a collection of tools. It is a coordinated system in which multiple components work together to enable goal-oriented execution.

| Component | Primary responsibility |
| --- | --- |
| Model | Reasoning and decision-making |
| Instructions | Define behaviour and operating rules |
| Context Management | Supply relevant information |
| Memory & State | Preserve information and execution progress |
| Tools | Provide callable capabilities |
| Control Loop | Coordinate iterative execution |
| Runtime | Execute operations in an environment |
| Guardrails | Enforce safety and permissions |
| Observability & Evaluation | Monitor and assess performance |

A useful way to remember the architecture is:

**Model = Brain**\
**Harness = Everything that enables the brain to operate as an agent.**

And the execution process: Perceive → Reason → Plan → Act → Observe → Repeat (if required). This is the foundation of agentic development.

Once you understand these components, frameworks such as LangGraph, CrewAI, AutoGen, and other agentic frameworks become much easier to understand. Rather than treating them as magic abstractions, you can start identifying which components they provide, how they orchestrate them, and which parts you might want to implement yourself.

## Advanced reading: Agent harness engineering

These are especially interesting if you want to eventually build production-grade coding agents.

1. [Effective Harnesses for Long-Running Agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) — Anthropic. Highly recommended. Explains how agents maintain progress across multiple context windows, preserve work, and handle long-running tasks.
2. [Harness Design for Long-Running Application Development](https://www.anthropic.com/engineering/harness-design-long-running-apps) — Anthropic. Explores how harness design affects the quality of autonomous software development.
3. [Introducing Advanced Tool Use](https://www.anthropic.com/engineering/advanced-tool-use) — Anthropic. Explains advanced tool discovery, programmatic tool calling, and handling large toolsets.
4. [How We Built Our Multi-Agent Research System](https://www.anthropic.com/engineering/multi-agent-research-system) — Anthropic. A practical look at parallel agents, coordination, task delegation, and multi-agent architecture.
