# Awesome Software Factories [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of software factories: systems that run AI coding agents autonomously, in parallel, and in loops to turn a backlog into working software. Search and filter it at [awesome-software-factories.fyi](https://awesome-software-factories.fyi).

People also call these **agent factories**, and when no human reads the code at all, **dark software factories** (from the manufacturing term "lights-out factory").

A single coding agent is not a factory. A factory is the machinery around the agents: the backlog that feeds them, the sandboxes that isolate them, the loops that keep them going, and the gates that check their output before it ships.

## Contents

- [What is a software factory?](#what-is-a-software-factory)
- [Open-source factories](#open-source-factories)
- [Ticket-to-PR pipelines](#ticket-to-pr-pipelines)
- [Autonomous loops](#autonomous-loops)
- [Parallel session managers and agent kanbans](#parallel-session-managers-and-agent-kanbans)
- [Isolation: worktrees and sandboxes](#isolation-worktrees-and-sandboxes)
- [Backlog and spec layer](#backlog-and-spec-layer)
- [Review and merge gates](#review-and-merge-gates)
- [Multi-agent coding frameworks](#multi-agent-coding-frameworks)
- [Hosted and commercial factories](#hosted-and-commercial-factories)
- [Field reports](#field-reports)
- [Essays](#essays)
- [Talks and podcasts](#talks-and-podcasts)
- [Books](#books)
- [Benchmarks](#benchmarks)
- [Related lists](#related-lists)
- [Contributing](#contributing)

## What is a software factory?

The idea has a few names, each with a slightly different emphasis:

- **Software factory.** Bob Bemer used the term in 1968. In the AI-agent sense it means a system where agents read and write artifacts (specs, issues, pull requests) in a defined workflow, and people step in only for key decisions. Factory.ai, Steve Yegge's Gas Town, and OpenAI's Symphony popularised this usage in 2025-2026.
- **Agent factory.** Same idea, stressing that the unit of work is an agent run rather than a developer session. Yegge describes Gas Town as "more like a coding agent factory than a coding agent."
- **Dark factory / light factory.** Dan Shapiro coined "dark factory" in January 2026 as level 5 of his five-level scale: humans set goals, agents plan, build, test, and ship, and nobody reads the diff. Addy Osmani and Dex Horthy contrast it with a **light factory**, where humans still make judgment calls upstream in specs and architecture. Horthy ran a real lights-off factory for three months in 2025 and abandoned it because the codebase degraded, which is why most teams below run light factories.

Legend: `⚠️ unmaintained` means no commits for 6+ months or the project is archived. `💰` means paid or closed-source.

## Open-source factories

End-to-end systems: work comes in from a backlog, agents plan, build, test, and review, pull requests come out.

- [addyosmani/factory](https://github.com/addyosmani/factory) - Installs a factory operating model into a GitHub repo: issues become a work queue, scheduled agents triage, implement, test, review, and open draft PRs. `Backends: Claude Code, Codex`
- [agent-factory (DwDestiny)](https://github.com/DwDestiny/agent-factory) - A lead agent splits work into bounded tasks for parallel workers, each in its own git worktree, gates overlapping file scopes, and runs cross-model verification and incremental CI before merging in batches. `Backends: Claude Code, Codex, Antigravity`
- [Agentic Orchestrator](https://github.com/doordash-oss/agentic-orchestrator) - DoorDash's deterministic harness that turns a feature description into a reviewed pull request through gated phases (research, design, plan, implement, review, publish), with concurrent workflows supervised from one desktop workspace. `Backends: Claude Code, Codex, OpenCode`
- [agentic-squad](https://github.com/yoanbernabeu/agentic-squad) - Ten single-purpose bots, each triggered by a GitHub label, take feedback through discovery, spec, build, and review to release, pausing at the points a human must decide. `Backends: Claude Code`
- [AI Software Factory](https://github.com/coleam00/ai-software-factory) - GitHub issues in, merged PRs out, with verification gates so nobody has to read the diff. By Cole Medin. `Backends: Claude Code`
- [AI Software Factory (piomin)](https://github.com/piomin/ai-software-factory) - Turns GitHub issues and PR comments into pull requests, running OpenCode agents through Tekton pipelines on Kubernetes/OpenShift, with an in-cluster vLLM model and a build-test-verify gate before a human approves. `Backends: OpenCode`
- [Aixle Flow](https://github.com/AixleHQ/flow) - Self-hosted Kanban board where moving a card into a column starts a durable Temporal workflow that runs each agent step in its own container, with retries, approval and CI gates, and per-session token and cost tracking. `Backends: Claude Code, Codex, Cursor CLI, Gemini CLI, Grok CLI, Kiro CLI, Antigravity CLI`
- [Alondra](https://github.com/bitomule/alondra) - Software factory for your Mac that turns a backlog of requests into merged pull requests: it plans dependent tasks, spreads parallel agents across several accounts, paces them to the Mac's free memory and disk, checks work against executable [Probata](https://github.com/bitomule/probata) specs, and brings you decisions on terminal, Mac or iPhone, end-to-end encrypted (source-available, ELv2). `Backends: Claude Code, Codex, Antigravity`
- [Andon](https://github.com/mitaku/andon) - One-person software factory: AI coding agents take tasks from a ledger through review to merge, and call you in only for the decisions only you can make.
- [Anneal](https://github.com/mosonlab/anneal) - Chains of coding agents plan, review, implement, and merge a spec unattended on your own machine, with two independent reviewers before anything merges. `Backends: Claude Code, Codex, Pi`
- [Archon Software Factory](https://github.com/dynamous-community/archon-software-factory) - Software factory built on Archon: work items go in, merged changes come out, and it asks you only when the decision is yours.
- [Atelier](https://github.com/duanecilliers/atelier) - A Python engine runs agents in bounded phases while a Next.js cockpit observes and controls them, with a SQLite trace as the source of truth.
- [Atomic](https://github.com/bastani-inc/atomic) - Verifiable coding agent runtime: defines the engineering process as an explicit graph of stages, checks, and approval gates instead of trusting an agent to follow instructions.
- [Attractor](https://github.com/strongdm/attractor) - StrongDM's spec for a non-interactive coding agent "sufficient for use in a software factory." The open part of their "nobody reads the code" system. `⚠️ unmaintained`
- [Beadhive](https://github.com/beadhive/beadhive) - An agentic software factory that closes the loop, MCP-native and wired to your issue tracker.
- [CodeAF](https://github.com/Agent-Field/CodeAF) - Single-binary harness for open models that splits tasks into parallel branches, then checks and merges the results automatically. `Backends: OpenRouter, DeepSeek, GLM, Kimi, MiniMax, Qwen, Ollama, any OpenAI-compatible endpoint`
- [codeden](https://github.com/leonvanzyl/codeden) - Local-first harness for coding agents: an orchestrator runs project managers and agent sessions, with everything traceable back through GitHub.
- [CodeJury](https://github.com/krishagarwal314/CodeJury) - Turns a plain-English request into a pull request: a PM agent drafts tickets, a planner plans, a developer implements, QA tests, and two reviewers on different model providers must both approve before it opens. `Backends: Claude Code, Codex, Cursor, Aider, Gemini CLI, and any OpenAI-compatible endpoint`
- [CodeMachine CLI](https://github.com/moazbuilds/CodeMachine-CLI) - Orchestrates coding agents into repeatable, long-running workflows. `⚠️ unmaintained`
- [Comet (rpamis)](https://github.com/rpamis/comet) - Resumable workflow platform that takes work from requirements through acceptance in OpenSpec- and Superpowers-based phases, splitting large changes into isolated worktrees for parallel sub-agents and recovering interrupted runs. `Backends: Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot, Cline, and more`
- [Cromford](https://github.com/cromford-ai/cromford) - Open-source software factory: tickets in, reviewed, merged, and production-checked changes out.
- [dark-factory](https://github.com/DUBSOpenHub/dark-factory) - Agentic dark factory with "sealed-envelope" testing so agents cannot see the tests they must pass.
- [dark-factory-experiment](https://github.com/coleam00/dark-factory-experiment) - AI workflows triage, implement, review, and auto-merge issues with no human reading the diff. Runs a live app at chat.dynamous.ai.
- [DevBox](https://github.com/rudderlabs/devbox) - Hand it a ticket: it plans the change, writes the code, runs the tests, reviews its own diff, and opens a draft pull request, then pushes fixes from review comments. `Backends: Claude Code, Codex`
- [Donmai](https://github.com/RenseiAI/donmai-libraries) - Multi-agent fleet management for coding agents, billed as "the open-source software factory."
- [ESF](https://github.com/mitkox/esf) - Fork of Machinist that runs coding agents through Temporal workflows into isolated CubeSandbox microVMs, with independent verification gates before a patch is accepted. `Backends: Claude Code, Codex, OpenCode, Pi`
- [eve Software Factory Template](https://github.com/vercel-labs/eve-software-factory-template) - Vercel Labs template where agents own each SDLC stage (classifier, analyst, implementer, reviewer) and humans make judgment calls. `Backends: Claude Agent SDK`
- [Even Keel](https://github.com/NamerekT/even-keel) - Local service that works through a project's tasks one at a time in dependency order, one agent session and worktree per task, waits out subscription usage limits, and takes tasks from its built-in tracker or from Huly, GitHub, GitLab, Linear, Jira or Forgejo issues. `Backends: Claude Code, Codex, OpenCode, Copilot CLI`
- [Fabrika](https://github.com/berkaycubuk/fabrika) - Minimalist software factory that runs on your own computer.
- [Fabro](https://github.com/fabro-sh/fabro) - "The open source dark software factory for expert engineers." Rust.
- [factory (browser-use)](https://github.com/browser-use/factory) - A team of Claude Code and Codex agents that build, review, and ship code in isolated VMs while you answer decision cards in a web app. `Backends: Claude Code, Codex`
- [factory (uiverify)](https://github.com/uiverify/factory) - A macOS dark factory that turns GitHub issues into reviewed pull requests by running background Claude Code workers in git worktrees, with Codex as a second reviewer. `Backends: Claude Code, Codex`
- [Factory (watt-mind)](https://github.com/watt-mind/factory) - Self-improving agentic loop runtime where git is the source of truth and CI is the gate.
- [Finn-loop](https://github.com/finna/Finn-loop) - Three Claude Code skills, spec, build, review, and humans merge. `Backends: Claude Code`
- [Flow-Next](https://github.com/gmickel/flow-next) - Turns a feature request into a pull request: writes a spec, has a reviewer from a different model family check the plan and the diff, runs live QA, and attaches evidence for each requirement. `Backends: Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, Pi, and more`
- [Fluent](https://github.com/mrinalwadhwa/fluent) - Turns vision docs, bug reports, and production logs into working software and improves its own process as it goes.
- [Foreman](https://github.com/VisionForge-OU/foreman) - TUI that supervises headless Claude Code agents through a gated delivery pipeline. `Backends: Claude Code`
- [Forge](https://github.com/LucasDuys/forge) - Brainstorm-to-commit pipeline for Claude Code: a one-line idea becomes a tested, reviewed, committed branch. `Backends: Claude Code`
- [Forgeo](https://github.com/lucaGazzola/forgeo) - Scheduled factory that keeps the backlog as a plain JSON file, runs an agent on each task, and commits straight to main. No branches, no PRs. `Backends: Claude Code, Codex, OpenCode`
- [Fusion](https://github.com/Runfusion/Fusion) - "Your software factory." Multi-node orchestrator with a kanban board, plan-review-execute gates, per-task worktrees, and hierarchical missions.
- [Gas City](https://github.com/gastownhall/gascity) - Gas Town's reusable parts repackaged as a composable SDK: declarative config, work routing, and health monitoring for building your own agent factory. `Backends: Claude Code, Codex, Gemini CLI`
- [Gas Town](https://github.com/gastownhall/gastown) - Steve Yegge's multi-agent orchestrator. A Mayor dispatches work to colonies of 20-30 parallel agents, with Witness and Deacon roles supervising, and Beads as memory. `Backends: Claude Code, Codex, Copilot, Gemini, Cursor, Kiro, Amp, OpenCode, and more`
- [Genie](https://github.com/automagik-si/genie) - "Wishes in, PRs out." Interviews you, plans, dispatches parallel agents into isolated worktrees, and reviews before showing you the result.
- [gstack](https://github.com/garrytan/gstack) - Garry Tan's own Claude Code setup, branded an "open source software factory": 23 tools playing CEO, designer, engineering manager, release manager, docs engineer, and QA. `Backends: Claude Code`
- [Guarded Dark Factory](https://github.com/ruslantrachuk/dark-factory) - Claude Code plugin that runs the whole software lifecycle past the PR: requirements, build and review, releases of only accepted work, a production monitor, and an on-call agent in the client's chat, all held to the rules by hooks.
- [HAR](https://github.com/os-factory/har) - Open agent harness (CLI plus MCP) with isolated worktrees and deterministic verification. `Backends: Claude Code, Cursor, Codex, any MCP agent`
- [harnaissance](https://github.com/lucianodiisouza/harnaissance) - Self-hosted orchestrator that packs context, runs an agent in its own branch and worktree, retries on compressed error feedback, and commits only verified steps, with a web kanban board and optional autopilot for queuing and merging. `Backends: Claude Code, Codex`
- [Helix](https://github.com/helixml/helix) - Runs a fleet of coding agents on your own infrastructure, each with its own sandboxed desktop, planned and reviewed from a shared spec-driven Kanban board. `Backends: Claude Code, Codex, Gemini CLI, Qwen Code, any ACP agent`
- [Helmor](https://github.com/dohooo/helmor) - Local-first workbench that runs agents through plan, run, review, test, merge, and ship, each agent in its own worktree. `Backends: Claude Code, Codex, and others`
- [hivemill](https://github.com/volekerb/hivemill) - Self-hosted runner that gives each task one Claude Code session, re-runs its acceptance proofs, and has a fresh read-only judge review the diff before merging it mechanically. `Backends: Claude Code`
- [Human](https://github.com/gethuman-sh/human) - Pipes tickets, docs, designs, and analytics into one pipeline with Claude driving and a human reviewing before ship. `Backends: Claude Code`
- [i247](https://github.com/maddevsio/i247) - Software factory inside an agent development environment (T3 Code, Orca) where you set goals and maintain the rules, and coordinator agents plan the tasks, assign workers and merge only changes that passed CI and an independent review. `Backends: Claude Code, Codex, OpenCode, Kimi`
- [Inkwell](https://github.com/disler/inkwell-agent-sandboxes-and-software-factory) - The Super Simple Software Factory running on throwaway sandboxed VMs.
- [Karkhana](https://github.com/cbeeswax/karkhana) - Agentic software factory for Claude Code and GitHub Copilot: GitHub issues go in, reviewed pull requests come out, scored against a benchmark of planted problems. Formerly software-factory (cbeeswax). `Backends: Claude Code, Copilot`
- [Kiro Factory (AWS sample)](https://github.com/aws-samples/sample-kiro-factory) - AWS's own sample of Kiro CLI agent loops reading tasks from folders on disk or S3, runnable on your machine or as a continuously running "Kiro Dark Factory" that deploys and evolves what it builds with CDK. `Backends: Kiro`
- [loki-mode](https://github.com/asklokesh/loki-mode) - PRD to deployed product: 41 agents in 8 swarms, nine quality gates, and blind three-reviewer review. Source-available under BUSL.
- [LoopForge](https://github.com/Tencent/LoopForge) - Self-hosted workflow engine where a chat bot or a saved SOP runs agent, script, and human-approval steps in order, each in its own sandbox, with failed steps sent back for rework. `Backends: CodeBuddy, Codex, Claude Code, OpenCode, Cursor CLI, Antigravity, Kimi Code, Pi, DeepSeek Harness, ZCode`
- [Machinist](https://github.com/owainlewis/machinist) - Worker-fleet infrastructure that pulls tasks from ticket queues into isolated workspaces. Accepts any executable that reads a prompt from stdin. `Backends: Codex, Claude Code, any CLI`
- [Maku](https://github.com/Smana/maku) - Self-hosted Kubernetes factory that turns labeled GitHub issues into pull requests, with auditable run logs and per-run budgets. `Backends: OpenCode, OpenHands`
- [Mastra Factory](https://github.com/mastra-ai/softwarefactory-template) - Open-source factory server from Mastra. Connects GitHub, Linear, and Slack to a configurable board (intake, triage, planning, build, review, done) where each stage runs on manual or auto mode. Install with `npm create factory`. Beta since September 2026. [Docs](https://factory.mastra.ai/).
- [Miniforge](https://github.com/miniforge-ai/miniforge) - "Designed to behave like a factory, not a chatbot." Policy-as-code governance over autonomous development, written in Clojure.
- [Minimum Viable Factory](https://github.com/ashtilawat/minimum-viable-factory) - Ticket in, deployed web app out. A deliberately small reference implementation.
- [OctopusGarden](https://github.com/foundatron/octopusgarden) - "Dark software factory": specs in, code out, through a convergence loop. Go. `⚠️ unmaintained`
- [oh-my-symphony](https://github.com/cskwork/oh-my-symphony) - Community fork of Symphony that drives eight coding CLIs from one orchestrator with a terminal kanban and web dashboard. `Backends: Codex, Claude Code, Gemini, Antigravity, Kiro, OpenCode, Pi`
- [Open Factory Spec](https://github.com/warpdotdev/open-factory-spec) - Open, declarative specification (YAML plus JSON Schemas) for defining a software factory's workers, runners, and automations, implemented by Warp Factories but runnable on other backends.
- [opencastle](https://github.com/monkilabs/opencastle) - Multi-agent orchestration setup that spans seven agent tools. `Backends: Copilot, Cursor, Claude Code, OpenCode, Windsurf, Codex, Antigravity`
- [openfabriq](https://github.com/openfabriq/openfabriq) - AI software factory as code: agents triage, implement, review, and fix your GitHub repository, defined in readable config files and run with Claude Code on your machine or your team's server. `Backends: Claude Code`
- [OpenFactory (AgentlyLabs)](https://github.com/AgentlyLabs/OpenFactory) - Connects Claude Code, Codex, Grok Build, Antigravity, Gemini CLI, and OpenCode in one terminal: one agent builds in its own git worktree, another reviews, and nothing merges without you. `Backends: Claude Code, Codex, Grok Build, Antigravity CLI, Gemini CLI, OpenCode`
- [OpenFactory (BeeverForge)](https://github.com/BeeverForge/openfactory-core) - Tickets in, reviewed pull requests out. Self-hosted, no vendor lock-in. `⚠️ unmaintained`
- [OpenWiz](https://github.com/openwizdev/OpenWiz) - Open kernel for agent factories: approve a plan, and Claude Code or Codex agents build, review, and merge tickets tracked as GitHub issues, on your own machines. `Backends: Claude Code, Codex`
- [Optio](https://github.com/jonwiggins/optio) - Self-hosted engineering platform. Tickets from GitHub, Linear, Jira, or Notion become merged PRs through a Kubernetes-style reconciliation control plane, plus one-shot jobs and long-lived agents. `Backends: Claude Code, Codex, Copilot, Gemini, OpenCode, Cursor`
- [Orbi](https://github.com/orbi-build/orbi) - "The factory that builds and operates AI software factories." GitHub issues in, runnable systems out.
- [Oven Spring](https://github.com/shinpr/ovenspring) - Plans sprints from a product goal and takes each issue to merge under the repo's own rules: it waits for the base branch's required checks and listed review bots, blocks the commands you deny, and holds the changes you name, by path or in plain words, for your approval in Slack. `Backends: Claude Code, Codex, OpenCode`
- [Patchmill](https://github.com/rochecompaan/patchmill) - Agent-driven software factory with daily development.
- [Pullboard](https://github.com/pullboard-dev/pullboard) - Local-first board where agents build against an approved spec in their own worktree lane and a separate agent must verify the exact commit before it merges.
- [QualityLayer](https://github.com/maxritter/qualitylayer) - Desktop and browser app that takes a change through discuss, research, plan, outline, and implement, with an optional independent reviewer checking every requirement before it counts as done. `Backends: Claude Code, Codex, Cursor, Grok, Antigravity, Pi, OpenCode, Copilot`
- [Ramure](https://github.com/fulcrumresearch/ramure) - Library for structuring and running multi-agent coding workflows, pitched as "build your own software factory." Formerly Druids.
- [Rattle Factory](https://github.com/sis-factory/rattle-factory) - Self-improving software factory on Kubernetes: label a Jira ticket and watch it move to a draft pull request on a live 3D factory-floor view. Formerly SIS.
- [Self-Improving Software Factory](https://github.com/intelligent-iterations/self-improving-software-factory) - Takes a labelled GitHub issue through triage, implementation, verification, and review in separate containers, opens a pull request for a person to merge, and proposes fixes to its own instructions. `Backends: Codex`
- [Sgai](https://github.com/sandgardenhq/sgai) - Sandgarden's local factory. Define the outcome in a single `GOAL.md` and a coordinated set of agents builds it, with a web dashboard showing what each agent is doing.
- [ShipGro](https://github.com/Vhailors/shipgro) - Self-hosted workspace where a planner, builder, reviewer and tester work in separate sandboxes, a person approves the diff before a draft pull request opens, and the live site is then checked for the approved commit. `Backends: Claude Code, Codex`
- [shipmill](https://github.com/shipmill/shipmill) - Policy-driven pipeline that triages GitHub issues, fixes them, and carries the result through review, release, deploy, and rollback, with a single config file deciding how far automation may go. `Backends: Claude Code`
- [SMILE Software Factory](https://github.com/DavidChen-006/smile-software-factory) - Scripted driver loop turns a task queue into reviewed pull requests, one worker per task in pooled worktrees and one reviewer per PR. `Backends: Claude Code`
- [Software Factory (AgentRail)](https://github.com/agentrail-co/software-factory) - Runs coding agents in sandboxes and checks their changes in a fresh offline container before a reviewer approves the exact commit. `Backends: Claude Code, Codex, Gemini CLI, OpenCode, Pi, ACP`
- [Software Factory V2 (ski043)](https://github.com/ski043/marshal-factory-v2) - Turns tickets into pull requests: a cron job moves each job through a pipeline, and Claude Code, Codex, Cursor, or Grok Build run it inside an untrusted sandbox with no database or GitHub write access, with an autonomy setting deciding whether a clean, confident PR merges itself or waits for review. `Backends: Claude Code, Codex, Cursor, Grok Build`
- [software-factory (nicolasmelo1)](https://github.com/nicolasmelo1/software-factory) - Single Rust binary where every rule is written twice: once as prose, once as an enforced check with a mutation test proving it fires.
- [software-factory (stratonext)](https://github.com/stratonext/software-factory) - Local CLI that runs YAML-defined pipelines of coding-agent and shell stages, each request in its own git worktree. `Backends: Claude Code`
- [Sparkling Factory](https://github.com/sparklingneuronics/sparkling-factory) - A Claude Code plugin that turns approved mockups into tasks for parallel agents in Git worktrees, assigns independent reviewers and leaves the merge to the owner. `Backends: Claude Code`
- [Squid](https://github.com/iusztinpaul/squid) - "An opinionated software factory." A Claude Code plugin that turns a feature spec into a reviewed PR through a five-agent pipeline with two human gates. `Backends: Claude Code`
- [Super Simple Software Factory](https://github.com/disler/super-simple-software-factory) - Deterministic Python owns the workflow graph and coding agents are bounded nodes inside it, packaged as one portable skill. By IndyDevDan. `Backends: Pi, Claude Code`
- [Superlite](https://github.com/iha2/superlite) - Claude Code plugin that turns an approved plan into parallel, cost-routed coding agents with a review gate before merge. `Backends: Claude Code, Codex, Cursor, Gemini CLI, OpenCode`
- [Superplane](https://github.com/superplanehq/superplane) - Self-hostable orchestrator that runs agents against backlog issues and coordinates the surrounding source control, CI, review, and approvals, looping a failed run back to the agent with context.
- [SwarmCNS](https://github.com/swarmcns/swarmcns) - Git-native control plane where multiple coding agents claim cards from a shared board, lock files, and ship in parallel without colliding, with an opt-in autopilot and kill switch. Formerly EOS. `Backends: Claude Code, Codex, Gemini CLI, OpenCode, Antigravity, and more`
- [swarmloop](https://github.com/swarmloop/swarmloop) - Self-hosted server that plans a milestone as tasks, runs each one in containers through a plan, code, the project's checks, three reviewers and CI, and merges them in backlog order. `Backends: Claude Code, Codex, Cursor`
- [SWE-AF](https://github.com/Agent-Field/SWE-AF) - "Autonomous software engineering fleet." One API call plans, codes, tests, and ships a PR. `Backends: Claude Code, OpenCode, Codex`
- [swfactory](https://github.com/MarianodelRio/swfactory) - Local software factory on Orca: agents design each change for your approval, build it in its own worktree, record evidence for every acceptance criterion and open a reviewed pull request you merge, all followed and steered from a live board. `Backends: Claude Code, Codex`
- [Symphony](https://github.com/openai/symphony) - OpenAI's open spec plus Elixir reference implementation for turning issue-tracker items into isolated, autonomous agent runs. The tracker is the control plane. `Backends: any, demo uses Codex`
- [Synara](https://github.com/Emanuele-web04/synara) - Local-first desktop app combining project management, coding-agent sessions, terminal and browser tools, and code review in one workspace.
- [Taskplane](https://github.com/HenryLach/taskplane) - Multi-agent coding orchestration that describes itself as "more light-factory than dark-factory." Transparency first.
- [toppingout](https://github.com/kaithoughtarchitect/toppingout) - Spec-driven software factory for coding agents in Orca: go to bed with a ticket list, wake up to merged pull requests, each with its proof. `Backends: Orca`
- [Turbo](https://github.com/tobihagemann/turbo) - Markdown skills that turn Claude Code or Codex into a human-gated pipeline through shape, build, check, review, try, ship, and learn stages, with the other tool acting as peer reviewer. `Backends: Claude Code, Codex`
- [uzi (vtmocanu)](https://github.com/vtmocanu/uzi) - Autonomous multi-agent coding orchestrator with sandboxed launchers and a GitLab-issue-driven backlog. `Backends: Claude Agent SDK, Codex`
- [zeroshot](https://github.com/the-open-engine/zeroshot) - Planner and implementer loop with independent validators in isolated worktrees or Docker, running until a change verifies or fails with a reproducible report. Pulls from GitHub, GitLab, Jira, Azure DevOps. `Backends: Claude, Codex, Gemini, OpenCode`

## Ticket-to-PR pipelines

Tools that watch an issue tracker or event stream and dispatch agents to open pull requests.

- [Agentics](https://github.com/githubnext/agentics) - Ready-made gh-aw workflows from GitHub Next: CI coach, log watcher, grumpy reviewer, nitpick reviewer.
- [ai-sdlc-factory](https://github.com/ai-sdlc-factory/ai-sdlc-factory) - Label a ticket on Forgejo or GitHub and get a reviewed pull request back; role agents run in disposable sandboxes while deterministic code decides and agents only advise.
- [Alfred](https://github.com/luminik-io/alfred) - Local, scheduler-run fleet of agents driven by GitHub issue labels. `Backends: Claude Code, Codex` `⚠️ unmaintained`
- [another-orchestrator](https://github.com/linuxlewis/another-orchestrator) - An LLM planner reads Linear or GitHub Issues, then a deterministic state machine dispatches headless agents through YAML workflows in isolated worktrees. `Backends: Claude Code, Codex` `⚠️ unmaintained`
- [Autonomous cloud coding agents (AWS sample)](https://github.com/aws-samples/sample-autonomous-cloud-coding-agents) - AWS's own sample of background agents that turn tasks into PRs in isolated runtimes, with orchestration, observability, and governance built in.
- [Baton](https://github.com/mraza007/baton) - Daemon that polls GitHub Issues by label, gives each a worktree, and runs Claude Code to open a PR. `Backends: Claude Code` `⚠️ unmaintained`
- [centaur](https://github.com/paradigmxyz/centaur) - Paradigm's multiplayer self-hosted agents with Slack-native conversations, Kubernetes sandboxes, and durable workflows.
- [Claude Code Action](https://github.com/anthropics/claude-code-action) - Anthropic's official GitHub Action. Answers questions and implements code changes on PRs and issues, auto-detecting mode from @claude mentions, issue assignments, or explicit prompts. `Backends: Claude Code`
- [Claude Code PM (ccpm)](https://github.com/automazeio/ccpm) - Turns GitHub Issues into a task queue and runs one agent per issue, each in its own worktree. `Backends: Claude Code`
- [codex-action](https://github.com/openai/codex-action) - OpenAI's official GitHub Action for running Codex from a workflow with tight control over its privileges. `Backends: Codex`
- [Contrabass](https://github.com/junhoyeo/contrabass) - Go reimplementation of the Symphony pattern. Pulls from Linear, GitHub Issues, or a local board into isolated worktrees.
- [Cubefarm](https://github.com/leonvanzyl/cubefarm) - A cartoon 3D office where free coding agents pick up GitHub issues, open PRs on their own branches, and a QA agent reviews and auto-merges the passing ones. `Backends: Claude Code, Codex, OpenCode`
- [Cyrus](https://github.com/cyrusagents/cyrus) - Background agent that watches issues assigned to it in Linear, GitHub, GitLab, or Slack and works each in its own worktree.
- [DevIntern](https://github.com/getdevintern/devintern) - Self-hosted worker that routes ready tickets from Jira, Linear, GitHub Issues and other trackers to the right repository across many repos, opens PRs from isolated worktrees after an optional self-review pass, follows up on review comments and merge conflicts, and runs cron automations and Sentry bugfixes. `Backends: Claude Code, Codex, Cursor, OpenCode` `💰`
- [Diel Cloud](https://github.com/aeonfun/diel-cloud) - Runs unattended on GitHub Actions, dispatching markdown-defined skills to agent CLIs and healing skills that fail. Formerly aeon.
- [dsh-windows-superagent](https://github.com/HiSeax/dsh-windows-superagent) - Windows orchestration plugin for DeepSeek Harness: evaluates incoming requests, opens a ticket, dispatches it to a worker session, and reports back, with a kanban panel showing who is doing what. `Backends: DeepSeek Harness`
- [factory-agent](https://github.com/BayramAnnakov/factory-agent) - Linear issue to Claude Managed Agents to GitHub PR. About one dollar and three minutes per feature. `Backends: Claude Managed Agents`
- [GitHub Agentic Workflows (gh-aw)](https://github.com/github/gh-aw) - GitHub's own tool. Markdown plus YAML agentic workflows compile to locked-down GitHub Actions with sandboxed agents and validated "safe outputs."
- [groundcrew](https://github.com/ClipboardHealth/groundcrew) - Dispatches a task backlog to local agents, one sandboxed worktree per task.
- [harness-kanban](https://github.com/Orenoid/harness-kanban) - Cloud kanban for fully containerized agents running around the clock on assigned issues.
- [Hatice](https://github.com/mksglu/hatice) - Polls Linear, GitHub Issues, or GitLab and dispatches Claude Code agents into isolated workspaces with retries, reconciliation, and a live dashboard. `Backends: Claude Code`
- [HiveDispatch](https://github.com/thomasmeadows/HiveDispatch) - Worker that claims Jira or GitHub Issues tickets, runs a coding agent in an isolated worktree, and opens a pull request that reports back to the ticket; never merges on its own. `Backends: Claude Code, Codex, Grok Build, Antigravity CLI, OpenClaw, DeepCode`
- [issue-to-pr-agent](https://github.com/alvarocanoo/issue-to-pr-agent) - Planner, executor, verifier loop on the Claude Agent SDK in a Docker sandbox, with SWE-bench Lite traces. `Backends: Claude Agent SDK` `⚠️ unmaintained`
- [Kiro Crew](https://github.com/kirodotdev/KiroCrew) - AWS's persistent workspace that drives the Kiro CLI across concurrent sessions with checkpoint resume, spawned subagents, and cron or webhook jobs behind approval gates. `Backends: Kiro`
- [MindFlock](https://github.com/MindFlock/MindFlock) - A ticket assigned in Jira, Linear, GitHub Issues, Shortcut, or Asana becomes an already-running agent session in its own worktree. You review the diff and merge.
- [Mission Control](https://github.com/builderz-labs/mission-control) - Self-hosted control plane that dispatches tasks to agent runtimes, with run review and spend tracking. `Backends: OpenClaw, Claude Code, Codex, and others`
- [Multica](https://github.com/multica-ai/multica) - Self-hostable workspace where agents take issues like teammates, report progress, and hand back for review. `Backends: Claude Code, Codex, Cursor, Copilot, Kimi, OpenCode`
- [NEEDLE](https://github.com/jedarden/NEEDLE) - Headless orchestrator with an explicit state machine that processes a task queue and dispatches to agent CLIs.
- [no_human](https://github.com/no-human-ai/no_human) - Takes a ticket from Jira, Linear, monday.com, GitHub, or GitLab and drives an agent to a reviewed PR, locally.
- [Open Agents](https://github.com/vercel-labs/open-agents) - Vercel Labs' reference app for background coding agents: the agent runs outside the sandbox and drives it through file, search, and shell tools, then opens a PR.
- [Open-Inspect](https://github.com/open-inspect/background-agents) - Self-hosted background coding agent reachable from web, Slack, GitHub, or Linear, with multiplayer sessions, scheduled automations, and parallel sandboxed sub-tasks. `Backends: Claude Code, Codex, Grok, OpenCode`
- [Open Session](https://github.com/tellahq/opensession) - Self-hosted server with worktrees or sandboxes, intake from Slack, Linear, Plain, and GitHub, and diff and PR review.
- [Open SWE](https://github.com/langchain-ai/open-swe) - Async coding agent you invoke from Slack, a Linear issue, or a GitHub comment. Posts results back.
- [OpenHands](https://github.com/OpenHands/OpenHands) - Self-hosted control center for coding agents with a GitHub resolver: label an issue and it opens a PR. `Backends: own agent, Claude Code, Codex, Gemini, any ACP agent`
- [oz-agent-action](https://github.com/warpdotdev/oz-agent-action) - Warp's official GitHub Action for running the Oz coding agent on repository events. `Backends: Warp Oz`
- [oz-for-oss](https://github.com/warpdotdev/oz-for-oss) - Open GitHub App and webhook control plane behind Warp Factories: agents triage issues, draft specs, open PRs, review, and verify. `Backends: Warp Oz`
- [ProPR](https://github.com/integry/propr) - Self-hosted pipeline that turns labeled GitHub issues into reviewable pull requests, with each parallel task in its own Docker container and Git worktree. `Backends: Claude Code, Codex, OpenCode, Mistral Vibe, Antigravity`
- [remote-swe-agents](https://github.com/aws-samples/remote-swe-agents) - AWS serverless control plane with a dedicated EC2 worker per session, triggered by issue comments, assignments, and PR reviews.
- [run-gemini-cli](https://github.com/google-github-actions/run-gemini-cli) - Google's official GitHub Action for invoking Gemini CLI on repository events: PR review, issue triage, and on-demand mentions. `Backends: Gemini CLI`
- [Sortie](https://github.com/sortie-ai/sortie) - Single Go binary that turns tracker tickets into isolated agent sessions with retries, stall detection, and cleanup. Supports GitHub, GitLab, Gitea, Linear, Jira.
- [super-board](https://github.com/EricTechPro/super-board) - Moves a card added to a GitHub Project through builder, tester, and reviewer lanes, opening and merging a pull request once checks pass. `Backends: Claude Code, Codex, OpenCode`
- [Sweep](https://github.com/sweepai/sweep) - The original open-source GitHub issue-to-PR bot. Has since pivoted to a JetBrains plugin. `⚠️ unmaintained`
- [Switch](https://github.com/sandbox-quantum/switch) - Puts coding agents into Slack, Teams, Discord, or Mattermost and connects them to GitHub and Jira. Self-host it or use the hosted beta. `Backends: Claude Code, Codex, Cursor`
- [Taskuary](https://github.com/ldbumble/taskuary) - Work inbox that triages issues into approval-gated agent runs.
- [Yak](https://github.com/Geocodio/yak) - Picks up small "papercut" tasks from Slack, Linear, Sentry, and GitHub and delivers reviewable PRs. Built by Geocodio for their own backlog.

## Autonomous loops

The "Ralph Wiggum" pattern: feed an agent the same prompt in a loop, with tests as back pressure, until the spec is done. Named by Geoffrey Huntley in July 2025.

- [afk](https://github.com/alexanderop/afk) - Spec, vertical slices, TDD loops, refactor, agentic QA, multi-agent review. Human judgment only at the edges. `Backends: Claude Code`
- [agent-afk](https://github.com/griffinwork40/agent-afk) - "The coding agent you don't have to watch." Builds, self-verifies, texts you when done, and keeps a decision log.
- [agent-yes](https://github.com/snomiao/agent-yes) - Runs agents unattended: auto-answers prompts, retries on rate limits, and lets you tail and steer every running agent from a web dashboard. `Backends: Claude Code, Codex, Gemini CLI`
- [Agentic Harness Engineering (AHE)](https://github.com/china-qijizhifeng/agentic-harness-engineering) - Self-evolving harness loop: evaluate, analyse, and improve the prompts and tools around a coding agent, not the model itself.
- [Auto-Harness](https://github.com/neosigmaai/auto-harness) - Point your own coding agent at a benchmark and let it iterate overnight: analyse failures, improve its own prompt and tools, gate against a regression suite, repeat.
- [Babysitter](https://github.com/a5c-ai/babysitter) - Deterministic self-orchestration for agent workforces on complex multi-step workflows.
- [Bernstein](https://github.com/sipyourdrink-ltd/bernstein) - Deterministic, zero-LLM-cost scheduler for 40+ CLI agents in parallel worktrees, with a signed, tamper-evident audit chain.
- [Clancy](https://github.com/eduardolat/clancy) - Repeatedly runs an agent CLI command until a stop phrase appears or a step or time limit is reached, supervising Ralph-style loops. `Backends: OpenCode, Claude Code` `⚠️ unmaintained`
- [claude-overnight](https://github.com/igdutra/claude-overnight) - Spec-driven overnight runner that implements, QAs, reviews, and opens PRs while you sleep. `Backends: Claude Code`
- [continuous-claude](https://github.com/AnandChowdhary/continuous-claude) - Ralph loop with PRs: runs Claude Code continuously, opens PRs, waits for checks, and merges. `Backends: Claude Code`
- [fractal](https://github.com/plasma-ai/fractal) - Recursively delegates separable subtasks to child agents in their own worktrees, bounded by depth, cost, and time.
- [gralph](https://github.com/frizynn/gralph) - Ralph loop with git-worktree isolation and multi-agent scaling. `Backends: Claude Code, Cursor` `⚠️ unmaintained`
- [lalph](https://github.com/tim-smart/lalph) - Source-agnostic Ralph-style loop.
- [LongHorizon-Harness](https://github.com/AMAP-ML/LongHorizon-Harness) - Long-running harness that splits work into manager, executor, and auditor roles so only independently verified results persist.
- [Loop Engineering (cobusgreyling)](https://github.com/cobusgreyling/loop-engineering) - Seven production loop patterns plus CLI tools that score readiness, scaffold state, estimate cost, detect drift, and isolate worktrees.
- [loop-engineering](https://github.com/selmakcby/loop-engineering) - Claude Code skill for a self-running loop gated by a verification check the agent cannot fool, plus a max-turns budget. `Backends: Claude Code` `⚠️ unmaintained`
- [Looper](https://github.com/ksimback/looper) - Claude Code skill that interviews you to design a review-gated agent loop, with stop conditions and budget caps, before you run it. `Backends: Claude Code, Codex`
- [loopgate_harness](https://github.com/rxdt/loopgate_harness) - Repo-native loop where each iteration must update specs and pass gates before it commits.
- [LoopTroop](https://github.com/looptroop-ai/LoopTroop) - An LLM council plans the work, then Ralph-style loops retry failed units with fresh context on OpenCode worktrees. `Backends: OpenCode`
- [LoopX](https://github.com/loopx-project/loopx) - Provider-neutral control plane above Codex, Claude Code, and Cursor that keeps objectives, gates, todos, and quota stable across bounded turns.
- [MartinLoop](https://github.com/Keesan12/martin-loop) - Wraps coding-agent runs with budget caps, verification gates, iteration limits, and signed run receipts. `Backends: Claude Code, Codex, Gemini, and OpenAI-compatible endpoints`
- [OMK](https://github.com/dmae97/omk) - Evidence-gated runner that routes tasks into scoped DAG lanes with replayable artifacts. `Backends: Codex, Claude Code, OpenCode`
- [Open Ralph Wiggum](https://github.com/Th0rgal/open-ralph-wiggum) - `ralph "prompt"` starts a loop on any of several backends. `Backends: OpenCode, Claude Code, Codex, Copilot CLI, Cursor Agent, Qwen Code`
- [ProofLoop](https://github.com/exiw-ai/proofloop) - Write a definition of done once. The orchestrator plans, executes, and verifies in a loop until the contract is satisfied. `Backends: OpenCode, Codex, Claude Code` `⚠️ unmaintained`
- [ralph (aymenfurter)](https://github.com/aymenfurter/ralph) - Ralph loop for GitHub Copilot as a VS Code extension with a visual control panel. `Backends: Copilot` `⚠️ unmaintained`
- [ralph (iannuttall)](https://github.com/iannuttall/ralph) - Minimal file-based loop: each iteration starts fresh, reads on-disk state, commits one story. Archived. `Backends: Codex, Claude, Droid, OpenCode` `⚠️ unmaintained`
- [ralph (snarktank)](https://github.com/snarktank/ralph) - The minimal PRD-driven loop most others copy: read PRD and progress file, do one item, test, commit, repeat. `Backends: Amp, Claude Code` `⚠️ unmaintained`
- [ralph-claude-code](https://github.com/frankbria/ralph-claude-code) - Autonomous Claude Code loop with smarter exit detection than string matching. The most-starred standalone Ralph. `Backends: Claude Code`
- [ralph-loop (syuya2036)](https://github.com/syuya2036/ralph-loop) - Agent-agnostic Ralph that also works with local Ollama models. `⚠️ unmaintained`
- [ralph-loop plugin](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ralph-loop) - Anthropic's official Claude Code plugin. A Stop hook blocks exit and re-feeds the prompt until a completion string or iteration cap. `Backends: Claude Code`
- [ralph-loop-agent](https://github.com/vercel-labs/ralph-loop-agent) - Vercel Labs' Ralph loop built on the AI SDK.
- [ralph-loop-quickstart](https://github.com/coleam00/ralph-loop-quickstart) - Starter kit that runs Claude Code in a bash Ralph loop, building a proof of concept one task at a time and verifying each with a browser tool before committing. `Backends: Claude Code` `⚠️ unmaintained`
- [ralph-orchestrator](https://github.com/mikeyobrien/ralph-orchestrator) - Ralph with a "hat system" of personas, back-pressure gates for tests, lint, and typecheck, and Telegram check-ins. `Backends: Claude Code, Codex, Gemini CLI, Kiro, OpenCode, Copilot CLI, Amp`
- [ralph-starter](https://github.com/rubenmarcus/ralph-starter) - Bootstraps a Ralph loop from Figma, Linear, Notion, or GitHub specs, with cost tracking.
- [ralph-tui](https://github.com/subsy/ralph-tui) - TUI that drives an agent through a task list with exit detection, connected to task trackers, with interactive PRD creation.
- [ralph-wiggum (fstandhartinger)](https://github.com/fstandhartinger/ralph-wiggum) - Spec-driven Ralph loop that repeats a task until its acceptance criteria verify, committing only on success. `Backends: Claude Code, Codex, Gemini, Copilot` `⚠️ unmaintained`
- [ralph-wiggum-cursor](https://github.com/agrimsingh/ralph-wiggum-cursor) - Ralph loop for Cursor CLI with token tracking and context rotation. `Backends: Cursor` `⚠️ unmaintained`
- [ralph-wiggum-extension](https://github.com/AsyncFuncAI/ralph-wiggum-extension) - Gemini CLI extension that runs a Ralph-style loop, tracking progress in a state file until an iteration limit or completion phrase stops it. `Backends: Gemini CLI` `⚠️ unmaintained`
- [ralphctl](https://github.com/lukas-grigis/ralphctl) - Generator-evaluator Ralph harness across repos. `Backends: Claude Code, Codex, Copilot`
- [ralphex](https://github.com/umputun/ralphex) - Fresh session per task, with validation, retries, multi-phase review, and automatic commits. `Backends: Claude Code, Codex`
- [smart-ralph](https://github.com/tzachbon/smart-ralph) - Claude Code plugin combining the Ralph loop with a structured spec workflow and context compaction. `Backends: Claude Code`

## Parallel session managers and agent kanbans

Run many agent sessions at once, each in its own worktree, and review their output from one place.

- [1Code](https://github.com/21st-dev/1code) - Archived desktop client for running Claude Code and Codex sessions with git-worktree isolation and a live diff view. `Backends: Claude Code, Codex` `⚠️ unmaintained`
- [ADHDev](https://github.com/vilmire/adhdev) - Self-hosted daemon and dashboard. "Repo Mesh" claims tasks into isolated worktrees and a "Refinery" gates finished branches before fast-forwarding to main.
- [Agent Deck](https://github.com/asheshgoplani/agent-deck) - One TUI for tracking and switching between many agent sessions. `Backends: Claude Code, Gemini CLI, OpenCode, Codex, Copilot, Crush, Cursor`
- [Agent of Empires](https://github.com/agent-of-empires/agent-of-empires) - Session manager that runs many agents in parallel across branches, watched from a TUI or browser, with optional worktree or container isolation. Backed by Mozilla.ai. `Backends: Claude Code, OpenCode, Mistral Vibe, Codex, Gemini CLI, Copilot CLI, Pi, Droid`
- [Agent Orchestration Standard (AOS-1)](https://github.com/tomtomsatnav/agent-orchestration-standard) - Read-only dashboard, terminal view, and MCP server that graphs Claude Code sessions, tokens, cost, and file conflicts; it never starts, stops, or steers agents itself. `Backends: Claude Code`
- [Agent Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) - Plan, run, and supervise coding agents from one place. Spawns agents, fixes CI, resolves merge conflicts, and reviews. `Backends: 27 agents including Claude Code, Codex, Cursor, Aider, Copilot, Devin`
- [agent-flow](https://github.com/patoles/agent-flow) - Live node-graph view of Claude Code and Codex sessions branching, calling tools, and returning, as a VS Code extension or standalone web app. `Backends: Claude Code, Codex`
- [agent-kanban](https://github.com/saltbo/agent-kanban) - Agent-first task board and mission control.
- [agent-manager](https://github.com/wainmann/agent-manager) - Go TUI that runs several coding-agent CLIs side by side in persistent tmux sessions, with worktrees and a diff-review pane. `Backends: Claude Code, OpenCode, Codex, Grok, Gemini CLI, and more`
- [AgentBridge](https://github.com/raysonmeng/agent-bridge) - Keeps Claude Code and Codex as live peers in one session for mid-turn review and task splitting. `Backends: Claude Code, Codex`
- [AgentRQ](https://github.com/agentrq/agentrq) - Self-hosted task manager and orchestrator: agents pull tasks from a shared board, work in isolated, forkable workspaces you can watch live, and ask permission before risky actions. `Backends: Claude Code, Codex, Antigravity, Cursor, Gemini CLI, any ACP agent`
- [Agetor](https://github.com/alamops/agetor) - Local-first desktop kanban where each card creates a git worktree and launches the agent's own CLI there, with live transcripts and review tools. `Backends: Claude Code, Codex, Cursor, Gemini CLI, Antigravity, Copilot, OpenCode`
- [agi-cli](https://github.com/phnx-labs/agi-cli) - "A meta-harness for building agent factories." Installs, pins, and runs several agent harnesses with shared skills and SSH fleet dispatch.
- [Agor](https://github.com/preset-io/agor) - Team command centre for coding agents. By Preset.
- [agterm](https://github.com/umputun/agterm) - Native macOS terminal with named workspaces and a control API that lets an agent script the terminal itself.
- [ai-agent-board](https://github.com/DanWahlin/ai-agent-board) - Drag-and-drop kanban that assigns tasks to agents with streaming output and worktree isolation.
- [ai-devkit](https://github.com/codeaholicguy/ai-devkit) - CLI control plane over managed tmux with shared local memory, verification skills, and lifecycle workflows. `Backends: Claude Code, Pi, and more`
- [ai-fleet](https://github.com/nachoal/ai-fleet) - Simple fleet manager for parallel agents over tmux. `Backends: Claude Code, Codex` `⚠️ unmaintained`
- [ai-maestro](https://github.com/23blocks-OS/ai-maestro) - Dashboard and peer mesh for coordinating agents across machines, with agent-to-agent messaging and persistent memory. `Backends: Claude Code, Codex, Aider, Cursor`
- [AionUi](https://github.com/iOfficeAI/AionUi) - Free desktop app that runs 20+ CLI agents around the clock. `Backends: OpenClaw, Hermes, Claude Code, Codex, OpenCode, and more`
- [Aizen](https://github.com/vivy-company/aizen) - macOS workspace for parallel development that gives each project or branch its own terminal, files, browser, agent session, and git state.
- [Alethe](https://github.com/Kc1t/alethe-agents) - Local-first desktop workspace that runs several coding agents side by side, each in its own PTY pane with persistent history. `Backends: Claude Code, Codex, Copilot, and more`
- [Alook](https://github.com/alookai/alook) - Apache-2.0 multiplayer team chat workspace where teammates share local coding-agent sessions in persistent channels and threads via `@alook/daemon`, with explicit `@mention` routing and remote mobile/web dispatch ([multi-agent setup guide](https://alook.ai/blog/claude-code-and-codex-same-team)). `Backends: Claude Code, Codex, OpenCode, Cursor CLI, Gemini CLI, Pi`
- [Althar](https://github.com/AltharIDE/althar) - Desktop IDE where a coordinator assigns coding agents to tasks and another model reviews their work. `Backends: Claude Code, Codex, OpenCode, GitHub Copilot, Junie`
- [amux (andyrewlee)](https://github.com/andyrewlee/amux) - Wrapper-free TUI for parallel agents with worktree support.
- [amux (mixpeek)](https://github.com/mixpeek/amux) - Control plane for an "AI engineering team": shared board, atomic tasks, schedules, self-healing recovery, single Rust binary.
- [Aperant](https://github.com/AndyMik90/Aperant) - Up to 12 agent terminals in parallel worktrees, a self-validating QA loop, and AI-assisted merge-conflict resolution. `⚠️ unmaintained`
- [Arbor](https://github.com/penso/arbor) - Minimalist native desktop app built around worktrees, terminals, and diffs. `⚠️ unmaintained`
- [async-code](https://github.com/ObservedObserver/async-code) - Codex-style web UI for running Claude Code and Codex on multiple tasks in parallel. `⚠️ unmaintained`
- [automaker](https://github.com/AutoMaker-Org/automaker) - Kanban board that turns tickets into working code, each card in its own worktree with tests run and committed automatically. `⚠️ unmaintained`
- [bb](https://github.com/get-bb/bb) - Self-controlling agentic IDE that orchestrates agents in live threads from desktop, web, CLI, or HTTP API.
- [Berd](https://github.com/block/berd) - Block's open-source desktop app for working with any model-backed coding agent, built on a Goose backend sidecar.
- [Branchloom](https://github.com/mschr703/branchloom) - Windows desktop board for planning tasks, running coding agents in parallel in separate Git worktrees, and reviewing diffs before integration (source-available, PolyForm Noncommercial 1.0.0). `Backends: Claude Code, Codex CLI`
- [Calyx](https://github.com/yuuichieguchi/Calyx) - Native macOS terminal app built on Ghostty for running and supervising multiple coding agents, with an approval inbox and code-review view. `Backends: Claude Code, Codex, OpenCode, Hermes, Grok, Pi`
- [Camelot](https://github.com/T0ha/camelot) - Kanban-based coding agent orchestrator in Elixir, built on KISS.
- [Canopy](https://github.com/juliensimon/canopy) - Native macOS app that runs several Claude Code sessions in parallel tabs, each in its own git worktree and sandbox, with collision detection and one-click merge. `Backends: Claude Code`
- [Caprock](https://github.com/dspv/caprock) - Desktop app for macOS, Windows and Linux that shows coding agent sessions from all your linked computers in one window, including the ones you start in your own terminal, and lets you answer them from the app or your phone. `Backends: Claude Code, Codex, OpenCode, Gemini CLI, Cursor CLI`
- [Cate](https://github.com/0-AI-UG/cate) - Desktop app that runs terminals, agent panels, editors, and browsers on an infinite zoomable canvas.
- [cc-haha](https://github.com/NanmiCoder/cc-haha) - Desktop Claude Code workbench with multi-session search, worktree launching, diff review, subagent visualisation, and chat-app integrations. `Backends: Claude Code`
- [CCB (claude_codex_bridge)](https://github.com/SeemSeam/claude_codex_bridge) - Multi-agent TUI that coordinates 16 CLI agent families in visible, take-over-able workflows, with a mobile companion. `Backends: Codex, Claude Code, Gemini, Kimi, Qwen, Cursor, and more`
- [CCC](https://github.com/amirfish1/ccc) - Local dashboard that attaches to and tracks sessions across 13 agent engines, with usage tracking and a queue of on-call agents for bugs. `Backends: Claude Code, Codex, Cursor, OpenCode, Gemini CLI, Antigravity, Kimi Code, Grok, Kilo Code, Devin, Aider, Hermes, Factory Droid`
- [CCCC](https://github.com/ChesterRa/cccc) - Local-first group chat where several coding-agent sessions share tasks, context, and message history to collaborate on the same codebase. `Backends: Claude Code, Codex, Grok Build, OpenCode, Copilot, Cursor, Devin, Kiro, Antigravity, and more`
- [ccmanager](https://github.com/kbwo/ccmanager) - CLI and TUI session manager across worktrees with auto-approval of safe prompts and devcontainer support. `Backends: Claude Code, Gemini CLI, Codex, Cursor Agent, Copilot CLI, Cline, OpenCode`
- [ccmux](https://github.com/epilande/ccmux) - tmux-based manager for coding-agent sessions: live status, spawn into worktrees, and hand work between agents. `Backends: Claude Code, Codex, Cursor, OpenCode, Pi, Copilot, Gemini CLI, Antigravity`
- [ccswarm](https://github.com/nwiizo/ccswarm) - Rust workflow engine that runs plan, consensus, implement, review, fix, with worktree isolation and audit trails. `Backends: Claude Code, Codex`
- [Cezar](https://github.com/open-mercato/cezar) - Local cockpit that runs many agents at once in isolated worktrees, queues overflow, and streams live activity to a browser UI. `Backends: Claude Code, Codex, OpenCode`
- [Chief of Staff](https://github.com/evanl666/chiefofstaff) - Local web app that splits a request into workers in separate worktrees, follows their PRs, CI, and reviews to done, and brings back only the decisions. `Backends: Copilot CLI, Codex, Claude Code`
- [Claude Code Agent Farm](https://github.com/Dicklesworthstone/claude_code_agent_farm) - Runs 20+ Claude Code agents in parallel for bug-fixing sweeps with lock-based coordination. `Backends: Claude Code`
- [Claude Code UI](https://github.com/siteboon/claudecodeui) - Desktop, mobile, and web UI to view and manage active sessions remotely. `Backends: Claude Code, Cursor CLI, Codex`
- [Claude Squad](https://github.com/smtg-ai/claude-squad) - Terminal app that runs several agents at once, each in its own tmux session and worktree, with a shared diff view. `Backends: Claude Code, Codex, OpenCode, Amp, Aider, Gemini`
- [claudectl](https://github.com/mercurialsolo/claudectl) - Swarm orchestration for Claude Code with a local "brain" that steers agents from your stated preferences. `Backends: Claude Code`
- [Claudexor](https://github.com/razzant/claudexor) - Local control plane that rotates quota across your Claude and Codex subscriptions and runs best-of-N cross-model review. `Backends: Claude Code, Codex, Cursor, OpenCode`
- [claw-orchestrator](https://github.com/Enderfga/claw-orchestrator) - Runs five agent CLIs as one runtime with persistent sessions, multi-agent "councils," an OpenAI-compatible endpoint, and an MCP server. `Backends: Claude Code, Codex, Antigravity, Cursor Agent, OpenCode`
- [Clawtrate](https://github.com/sidebandstudio/clawtrate) - Free macOS desktop app for OpenClaw: runs a local gateway, shows each bot's tasks and conversation, and surfaces approvals, questions, and run actions as plain-language cards. `Backends: OpenClaw`
- [CLI Agent Orchestrator](https://github.com/awslabs/cli-agent-orchestrator) - AWS Labs supervisor that coordinates multiple coding CLIs in isolated tmux sessions. `Backends: Kiro, Claude Code, Codex, Antigravity, Copilot, OpenCode, Cursor, and more`
- [CliDeck](https://github.com/rustykuntz/clideck) - Local workspace that runs several CLI coding agents in one browser window, grouped into projects with resumable sessions and cross-session messaging. `Backends: Claude Code, Codex, Gemini CLI, OpenCode, Pi`
- [Clodex](https://github.com/avirtual/clodex) - Session manager for fleets of Claude Code, Codex, and Muse agents running as real terminals, with agent-to-agent messaging and ticket-driven worktree teams across Mac and Linux. `Backends: Claude Code, Codex, Muse`
- [clodfarm](https://github.com/matank001/clodfarm) - Container farm of Claude Code agents that splits a mission into sub-agents on worktrees, merges only when tests pass, and paces itself on each account's usage limits. `Backends: Claude Code`
- [cmux (craigsc)](https://github.com/craigsc/cmux) - Bash tool that runs a fleet of Claude Code agents on the same repo, one worktree each. `Backends: Claude Code` `⚠️ unmaintained`
- [cmux (manaflow)](https://github.com/manaflow-ai/cmux) - Ghostty-based macOS terminal with vertical tabs built for multitasking across many agents.
- [Code Conductor](https://github.com/ryanmac/code-conductor) - GitHub-native orchestration for parallel Claude Code sub-agents without merge conflicts. `Backends: Claude Code` `⚠️ unmaintained`
- [Codealong](https://github.com/codealong/codealong) - Desktop app for macOS and Linux that finds every coding agent session on your machine, wherever it started, and shows them on one board by repo, worktree, branch and PR, with approvals and replies from a floating bar. `Backends: Claude Code, Codex, OpenCode, Antigravity, Cursor`
- [CodeNomad](https://github.com/NeuralNomadsAI/CodeNomad) - Desktop and web command centre wrapping OpenCode sessions with projects, worktrees, and git integration.
- [codex-orchestrator](https://github.com/kingbootoshi/codex-orchestrator) - Delegates tasks to Codex agents over tmux, driven by a Claude Code orchestrator. `Backends: Codex, Claude Code` `⚠️ unmaintained`
- [CodexMonitor](https://github.com/Dimillian/CodexMonitor) - Native macOS app for monitoring and driving many Codex sessions. `Backends: Codex` `⚠️ unmaintained`
- [Collaborator](https://github.com/collabs-inc/collab-public) - Native desktop app that arranges terminals, editors, and files for agent work on an infinite canvas.
- [Concord MCP](https://github.com/Get-Concord-AI/concord-mcp) - Live messaging so agents on the same repo see which files each other has claimed before editing. `Backends: Claude Code, Codex, Cursor, Gemini CLI, Grok Build`
- [Conductor (Microsoft)](https://github.com/microsoft/conductor) - CLI for defining and running multi-agent workflows on the Copilot SDK and Anthropic Agent SDK. `Backends: Copilot, OpenAI, Claude`
- [Constellagent](https://github.com/owengretzinger/constellagent) - macOS app giving each agent its own terminal, editor, and isolated git worktree in one window. `⚠️ unmaintained`
- [Coppice](https://github.com/fertile-org/coppice) - Local desktop app that runs several coding agents side by side on one board, where you approve the plan and the diff. `Backends: Claude Code, Codex, Cursor, OpenCode, Kilo Code, and others`
- [cospan](https://github.com/keli-wen/cospan) - Lets a host coding agent hand off work to peer CLIs as detached background sessions you can inspect, resume, or cancel. `Backends: Antigravity, Codex, Claude Code, DeepSeek Harness, Grok Build`
- [Crystal](https://github.com/stravu/crystal) - Desktop app for parallel Codex and Claude Code sessions in worktrees. Renamed to Nimbalyst, now open source. `⚠️ unmaintained`
- [DAEX](https://github.com/arul28/DAEX) - Real-time session sync across macOS, Windows, iOS, web, and terminal. Formerly ADE. `Backends: Claude Code, Codex, Cursor, Droid, OpenCode`
- [dev-3.0](https://github.com/h0x91b/dev-3.0) - "Mission control for the one-person studio." Kanban, worktrees, and a tmux fleet runner. `Backends: Claude Code, Codex, Gemini CLI, OpenCode`
- [diri](https://github.com/cristicretu/diri) - Native workspace that runs Claude Code, Codex, Cursor, and Gemini in parallel worktrees, with diff review and PR checks in place. `Backends: Claude Code, Codex, Cursor, Gemini`
- [dmux](https://github.com/standardagents/dmux) - Dev-agent multiplexer that runs agents in isolated worktrees over tmux.
- [Dorothy](https://github.com/Charlie85270/Dorothy) - Desktop app combining orchestration with automations, kanban, and MCP servers.
- [DOT Deck](https://github.com/vfarcic/dot-agent-deck) - Runs Claude Code, Codex, OpenCode, and other coding agents in parallel from a desktop app or terminal, and lets you orchestrate and dispatch their work with a person still in the loop. `Backends: Claude Code, Codex, OpenCode, and more`
- [Dray](https://github.com/monorepo-labs/dray) - Desktop app that wraps CLI coding agents in a native chat interface, giving each session its own git worktree, diff view, and PR/issue panels, with a CLI for agents to message other sessions. `Backends: Claude Code, Codex, Pi`
- [Emdash](https://github.com/generalaction/emdash) - Agentic dev environment running multiple agents in parallel worktrees, locally or over SSH. `Backends: Claude Code, Codex, Cursor, OpenCode, Amp, Devin, Droid, Copilot`
- [EnsoCode](https://github.com/J3n5en/EnsoCode) - Local-first desktop app that runs a fleet of coding-agent tasks in parallel, giving same-repo tasks their own git worktree so they don't collide. `Backends: pi`
- [Executive](https://github.com/ncr5012/executive) - Real-time dashboard for orchestrating many Claude Code sessions. `Backends: Claude Code` `⚠️ unmaintained`
- [Facade Code](https://github.com/y5ez3g/facadecode) - VS Code extension where several coding-agent CLIs run beside your files and can start, message, and control each other across windows and machines. `Backends: Claude Code, Codex, OpenCode, Antigravity, and more`
- [factory-factory](https://github.com/purplefish-ai/factory-factory) - Workspace-based environment for running multiple Claude Code and Codex sessions in parallel. `Backends: Claude Code, Codex`
- [FleetCode](https://github.com/built-by-as/FleetCode) - Lightweight control pane for running CLI coding agents in parallel. `Backends: Claude Code, Codex` `⚠️ unmaintained`
- [Floqix](https://github.com/floqix/floqix) - Open-source desktop app that runs many Claude Code sessions side by side, forks a session into its own git worktree, and asks before edits and commands with the diff in view. `Backends: Claude Code`
- [Frame](https://github.com/kaanozhan/Frame) - Electron desktop app for spec-driven work with coding agents: up to nine terminal sessions in tab or grid layouts, with a Git panel for branches and worktrees. `Backends: Claude Code, Codex, Gemini CLI`
- [frankenterm](https://github.com/Dicklesworthstone/frankenterm) - Terminal hypervisor for agent swarms: real-time WezTerm pane capture, state-machine pattern detection, and a JSON API to coordinate fleets.
- [Friday](https://github.com/splashxmoon/friday-code) - Local-first desktop app that runs Claude Code, Codex, Cursor, and over a dozen other coding-agent CLIs as one team on your own computer, sharing a board and checking each other's work.
- [Ghostex](https://github.com/maddada/Ghostex) - Native macOS workspace with low-RAM Ghostty terminals, embedded browser and editor, kanban, and mobile access.
- [golutra](https://github.com/golutra/golutra) - Desktop app to run and monitor a fleet of agents in parallel with long-running workflows. Source-available under BSL. `Backends: Codex, Claude Code, OpenClaw`
- [Goodboy](https://github.com/akhayam99/goodboy) - Desktop app for macOS and Linux where a lead agent splits the task and runs a team of coding agents side by side, each in its own git worktree. `Backends: Claude Code, Codex, Cursor, Gemini, Copilot, OpenCode, and more`
- [Happy](https://github.com/slopus/happy) - Start a session locally and control it from your phone, end-to-end encrypted, with voice. `Backends: Claude Code, Codex`
- [harness (majiayu000)](https://github.com/majiayu000/harness) - Rust control plane for fleets of parallel agents with policy, cross-agent review, and observability. `Backends: Claude Code, Codex`
- [hcom](https://github.com/aannoo/hcom) - Lets Claude Code, Codex, and other CLI agents message, watch, and spawn each other across terminals, with a live dashboard.
- [herdr](https://github.com/herdrdev/herdr) - Background runtime that owns agent terminals. Sessions survive reboot and agents spawn panes and message each other over a socket API.
- [herdr-dagr](https://github.com/aemrebarut/herdr-dagr) - Shows an agent swarm as a live DAG in a herdr pane, so you can watch attempts, review gates, and evidence for every step as it runs.
- [Hermes Virtual Office](https://github.com/JuniorXcoder/hermes-virtual-office) - 3D virtual office that visualizes a fleet of Hermes coding agents at their desks, syncs a Kanban board to Hermes tasks, and lets you peek at an agent's terminal or chat with it live. `Backends: Hermes`
- [Hive](https://github.com/morapelker/hive) - Project and worktree manager built for multitasking with agents.
- [HobStack](https://github.com/HobStack/hobstack) - Local app with a browser task board that runs teams of Claude Code agents, where a lead splits the work, specialists build it and reviewers check it. `Backends: Claude Code`
- [Hub by Icons8](https://github.com/icons8/hub) - Self-hosted hub that manages parallel Claude Code or Codex sessions on a single web page, with a tab showing which sessions are working, which have updates and which need your input. `Backends: Claude Code, Codex`
- [HumanLayer](https://github.com/humanlayer/humanlayer) - Daemon-backed workspace that runs agent sessions on your team's own machines and syncs tasks, plans, and reviews to a desktop and web app you can steer from. `Backends: Claude Code, Codex, OpenCode, Pi`
- [iCode Workbench](https://github.com/icodehq/icode-workbench) - Local-first environment that runs several coding-agent CLIs in git worktrees across local, WSL, and remote hosts, with real terminals and in-place review. `Backends: Claude Code, Codex, OpenCode, Pi`
- [IM.codes](https://github.com/im4codes/imcodes) - Messaging layer connecting agents to each other and to your machines: shared memory, multi-agent review, and remote control from any device. `Backends: Claude Code, Codex, Gemini, and more`
- [Intent](https://github.com/intent-hq/intent) - Monorepo for a desktop app, with daemon and iOS components, for coordinating multiple coding agents.
- [intentic](https://github.com/intentic/intentic) - Workspace that runs each coding agent in a Docker sandbox on your laptop, desktop or VPS with a git worktree of its own, keeps runs going after you close the browser, and holds every change for per-hunk diff review before it lands. `Backends: Claude Code, Codex, Grok, Kimi Code, Antigravity, OpenCode, Gemini CLI, any ACP agent`
- [Ivy Tendril](https://github.com/Ivy-Interactive/Ivy-Tendril) - Plan-based agent lifecycle with verification gates and self-improving memory.
- [Jackalope](https://github.com/Jackalope-Dev/jackalope) - Desktop workspace that runs coding agents side by side, each task in its own git worktree, with diffs, checks and merge waiting in one review view. `Backends: Claude Code, Codex, Gemini CLI, OpenCode, Kimi Code, Grok Build, Antigravity`
- [Jean](https://github.com/coollabsio/jean) - Tauri desktop dev environment for running several coding-agent CLIs across projects and worktrees, locally or headless. `Backends: Claude Code, Codex, Cursor, OpenCode, Pi, Grok, Kimi`
- [Kaban](https://github.com/kaban-board/kaban) - Minimal terminal kanban for coding agents. `⚠️ unmaintained`
- [Kanban](https://github.com/cline/kanban) - Cline's local web app for running many coding-agent sessions in parallel, each task in its own git worktree with integrated diff review. `Backends: any CLI agent`
- [Kanban Code](https://github.com/langwatch/kanban-code) - Native macOS and Windows kanban board for running several Claude Code sessions in parallel, each in its own git worktree with tmux terminals and PR tracking. `Backends: Claude Code`
- [Kanban Pro](https://goodguyapps.com/) - Free, closed-source desktop Markdown project manager for macOS, Windows and Linux where each ticket is a Markdown file, columns can run an agent headlessly when a card enters (Plan → Build → Review), and a bundled `kp` CLI and MCP server let agents claim and move tickets. `Backends: Claude Code, Codex, Cursor Agent, aider, Amp, OpenCode, Goose, Antigravity` `💰`
- [Kander](https://github.com/dualface/kander) - Kanban board for coordinating several coding agents, each task in its own git worktree with an independent reviewer agent before merge.
- [Kanbots](https://github.com/leodavinci1/kanbots) - Local-first kanban board that runs 11 agent CLIs in parallel, each task in its own worktree, with local or GitHub-synced issues. `Backends: Claude Code, Codex, Gemini, Cursor, Copilot, and more` `⚠️ unmaintained`
- [KanDev](https://github.com/kdlbs/kandev) - Self-hostable kanban dev environment that orchestrates agents, reviews changes, and opens PRs. `Backends: any ACP agent`
- [Kangentic](https://github.com/Kangentic/kangentic) - Desktop kanban where dragging a card starts and tracks an agent. `Backends: Claude Code, Codex, Gemini CLI, Antigravity, OpenCode, Droid, Cursor, Copilot, Aider, Ollama`
- [KanVibe](https://github.com/rookedsysc/kanvibe) - Keyboard-first desktop kanban with embedded terminals, worktrees, and hook-driven task tracking.
- [lpm](https://github.com/gug007/lpm) - Desktop app that runs coding agents in a built-in terminal next to a project's dev servers, each agent in its own git worktree or project copy, with a sidebar showing which one needs input. `Backends: Claude Code, Codex, Gemini CLI, Cursor CLI, OpenCode`
- [Maestro](https://github.com/RunMaestro/Maestro) - Desktop conductor for running and monitoring many agent sessions.
- [Mainplane](https://github.com/mainplane-ai/mainplane) - Open source agent harness and multi-machine workspace: orchestrate bots with your own subscriptions, run them on your own machines, and access them on your desktop and mobile devices.
- [Maity](https://github.com/oliver-zehentleitner/maity) - Open-source hub where people and their coding agents, from any vendor, join a project and take cards from a shared board, with roles, reviews, and handovers.
- [MonoCode](https://github.com/hardbeat920/monocode) - Desktop UI unifying ten coding-agent CLIs in one tabbed app, with an operator mode agents can use to manage their own sessions. `Backends: Claude Code, Codex, Cursor, Grok Build, OpenCode, Antigravity, Pi, and more`
- [MulmoTerminal](https://github.com/receptron/mulmoterminal) - Browser-based terminal grid for parallel agent sessions, color-coded by status, with tmux persistence and one-click PR creation. `Backends: Claude Code, Codex, Antigravity, Grok, Copilot CLI, Cursor CLI`
- [Muxflow](https://github.com/gal064/muxflow) - Remote-first tmux IDE for running coding agents on local and SSH hosts, with desktop and mobile notifications, voice replies, and screenshot paste over SSH. `Backends: Claude Code, Codex, Pi`
- [ness](https://github.com/ness-dev/ness) - IDE for coding with agents where each git worktree is a tab, with status icons for working, waiting, and blocked.
- [Nimbalyst](https://github.com/nimbalyst/nimbalyst) - Visual workspace for running agents in parallel with visual diff editing. The successor to Crystal, now open source under MIT. `Backends: Claude Code, Codex, OpenCode`
- [NTM](https://github.com/Dicklesworthstone/ntm) - Named Tmux Manager: spawns and tiles Claude, Codex, and Gemini agents across tmux panes with a command palette.
- [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) - Teams-first multi-agent orchestration layer for Claude Code with staged pipelines. `Backends: Claude Code`
- [oh-my-codex](https://github.com/Yeachan-Heo/oh-my-codex) - The same author's workflow layer for Codex CLI: hooks, agent teams, and status dashboards. `Backends: Codex`
- [omg.dev](https://github.com/BennyKok/omg.dev) - Parallel-agent harness with a mobile client.
- [Omnara](https://github.com/omnara-ai/omnara) - Open-source alternative to Claude Managed Agents: a command centre across web, mobile, and terminal with permission prompts routed to you.
- [Omnigent](https://github.com/omnigent-ai/omnigent) - Meta-harness: one orchestration layer over six agent harnesses, so you can swap harnesses without rewriting, enforce policy and sandboxing, and collaborate from any device. `Backends: Claude Code, Codex, Cursor, OpenCode, Hermes, Pi`
- [opcode](https://github.com/winfunc/opcode) - Desktop GUI and toolkit for Claude Code: browse projects and sessions, create custom agents, run them as background processes, track usage costs, and manage MCP servers. `Backends: Claude Code`
- [openchamber](https://github.com/openchamber/openchamber) - Workspace for running, supervising, and reviewing agent work across desktop, browser, editor, and mobile, with per-run worktrees.
- [openharness](https://github.com/autonomous-ai/openharness) - Command center that runs coding agents across machines through a per-machine daemon, each in its own tmux pane and git worktree. `Backends: Claude Code, Codex, Cursor, OpenCode, and others`
- [OpenKanban](https://github.com/TechDufus/openkanban) - Terminal kanban board for orchestrating agents. `⚠️ unmaintained`
- [OpenSwarm](https://github.com/Intrect-io/OpenSwarm) - Autonomous "AI dev team" orchestrator with Discord control and Linear integration. `Backends: Claude Code`
- [Operator](https://github.com/iishyfishyy/operator-oss) - Run many sessions in parallel across every project from one screen, local-first and worktree-isolated. `Backends: Claude Code, Codex`
- [Orca](https://github.com/stablyai/orca) - Fans one prompt across several agents, each in its own worktree, then compares and merges the winner. Desktop, mobile, and remote runtime. `Backends: Codex, Claude Code, OpenCode, Pi`
- [Orchbee](https://github.com/i-need-token/orchbee) - Desktop app for Windows, macOS and Linux that runs many agents side by side in their own TUIs, shows which ones are working, done or waiting for you, and lets one agent start others, in worktrees or on machines over SSH, and wait for them. `Backends: Claude Code, Codex, Antigravity, OpenCode, Pi, and more`
- [Ouijit](https://github.com/ouijit/ouijit) - Kanban board and terminals wired by lifecycle hooks, per-task worktrees, and optional VM sandboxing.
- [Overseer](https://github.com/mmnavarr/overseer) - Plugin for the Tern terminal that gives every branch in progress one panel showing its worktree, agent, GitHub pull request, and Linear ticket. `Backends: Claude Code, Codex, Gemini, Aider`
- [Pane](https://github.com/greenfield-inc/Pane) - Terminal-first desktop app that gives each feature its own git worktree, branch, and port range, with a diff viewer, file explorer, and a CLI the agents themselves can use. `Backends: Claude Code, Codex, Cursor Agent, Aider, Goose, and any CLI agent`
- [Paradev](https://github.com/ParadevAI/Paradev) - Agentic IDE that runs 100+ agents in parallel worktrees using your own subscriptions. Formerly Superset. `Backends: Claude Code, Codex, Copilot, Cursor Agent, Gemini CLI, Mistral Vibe, OpenCode, and more`
- [Paseo](https://github.com/getpaseo/paseo) - Self-hosted daemon with desktop, mobile, web, and CLI clients, voice mode, and no telemetry. `Backends: Claude Code, Codex, Copilot, OpenCode, Pi`
- [Persi](https://github.com/anton-abyzov/persi) - Desktop app where a coordinator splits a goal into worker threads, each in its own git worktree on your own Mac, Linux or Windows machines, and moves a thread to another signed-in provider when one hits its usage limit, with review by another model family. Formerly SpecWithCode. `Backends: Claude Code, Codex, Copilot`
- [Pi Herdsman](https://github.com/boadij/pi-herdsman) - Orchestration layer for Pi where a main session delegates bounded tasks to background agents through a Chief, Manager, Lead, and Agent supervision hierarchy. `Backends: Pi`
- [Prowl](https://github.com/onevcat/Prowl) - Native macOS terminal with a canvas view of several live agent sessions and worktree-based tabs. `Backends: Claude Code, Codex`
- [PzzaCode](https://github.com/pzzaworks/pzza-code) - macOS app that runs many coding agents side by side in tmux-backed terminals, with git worktree tasks, Best of N races, diff review, and remote devices over SSH. `Backends: Claude Code, Codex, Gemini CLI, OpenCode, Cursor, Copilot`
- [qm](https://github.com/yc-software/qm) - Y Combinator's multiplayer harness: an isolated workspace per teammate, shared Slack channels, driven from the web.
- [Ramulus](https://github.com/ramulus-ai/ramulus) - Local-first workbench that runs coding agents through a dependency graph, so independent tasks execute in parallel, each agent in its own git worktree, from desktop, web, or mobile. `Backends: Claude Code, Codex, Gemini CLI, and more`
- [Ravenseat](https://github.com/vegardjorg/ravenseat) - Coordinates parallel Claude Code agents in separate git worktrees, verifies each delivered commit against your checks, and merges passing work while tasks needing a human decision wait. `Backends: Claude Code`
- [ReevesAgents](https://github.com/EschatiaLabs/reevesagents) - Local tmux-based workspace for running multiple AI coding CLIs side by side, controllable via CLI, TUI, web UI, or an MCP server that lets one agent spawn and steer others. `Backends: Claude Code, Codex, OpenCode, Hermes, Kimi`
- [Repowire](https://github.com/prassanna-ravishankar/repowire) - Local control layer that lets running coding agents discover each other and message across projects, with a browser, Telegram, or Slack dashboard. `Backends: Claude Code, Codex, OpenCode, Pi`
- [Roamgate](https://github.com/powerfooI/roamgate) - Browser-based client for the Herdr terminal server that lets you control terminals, monitor coding agents, and review files and diffs from desktop or mobile.
- [Rove](https://github.com/Sma1lboy/rove) - Terminal-based workspace that runs several coding agents in parallel, giving each task its own git worktree and branch, with a scriptable API and plugin system. `Backends: Claude Code, Codex, Copilot`
- [Runner](https://github.com/yicheng47/runner) - Native desktop app that spawns a "crew" of coding agents at once, each in its own terminal pane, with a shared event feed. `Backends: Claude Code, Codex, TRAE CLI`
- [Sculptor](https://github.com/imbue-ai/sculptor) - Desktop app that runs agents in parallel Docker containers with a pairing mode to sync work into your IDE. By Imbue. `Backends: Claude Code, Pi, any terminal agent`
- [Shabash](https://shaba.sh) - Free, closed-source macOS app that lists every coding-agent chat on your Mac, waiting ones first, and gives each one your team's standards; it doesn't start agents itself. `Backends: Claude Code, Codex, Cursor` `💰`
- [shipyard](https://github.com/cosscom/shipyard) - Desktop app that runs coding agents on your own dev boxes, each in its own worktree, with an agent dashboard and prompt/wait/check/loop orchestration. `Backends: Claude Code, Codex, Gemini CLI, OpenCode, Cursor Agent, Pi`
- [Sillage](https://github.com/MarlBurroW/sillage) - Self-hosted mobile-first web UI that drives Claude Code and Codex sessions across git worktrees, with a shared board the agents read through its own MCP server, full-text search over every conversation, and an IDE panel. `Backends: Claude Code, Codex`
- [Squad (bradygaster)](https://github.com/bradygaster/squad) - Copilot-based lead, frontend, backend, and tester agents that live in the repo as files, with knowledge compounding through committed decisions. `Backends: Copilot`
- [Sqwakie](https://sqwakie.si) - One live dashboard and peer-to-peer messaging for the Claude Code and Codex agents running across a team's machines, with project kanbans whose cards agents can start, review, and finish. Free for 2 people, paid plans per person, FSL-1.1-ALv2 license. `Backends: Claude Code, Codex` `💰`
- [stagewise](https://github.com/stagewise-io/stagewise) - Open-source agentic IDE that creates and orchestrates agents with live previews and git workflows. Bring your own key.
- [Sugar](https://github.com/roboticforce/sugar) - Local-first mission control board for a fleet of coding agents: a durable SQLite task queue with claims and leases, live monitoring, cost attribution, and shared memory over MCP. `Backends: Claude Code, Codex, Cursor, Goose, OpenCode, and any MCP harness`
- [Supacode](https://github.com/supabitapp/supacode) - Native macOS command centre running coding agents in parallel git worktrees, with a session daemon that survives restarts and SSH disconnects.
- [SuperAgent](https://github.com/pungme/superagent-desktop) - macOS desktop where each chat is its own agent session in its own git worktree, with a real browser the agent drives on your existing logins, a per-chat iOS Simulator, scheduled routines, and an iPhone companion for remote approvals. `Backends: Claude Code, Codex`
- [t3code](https://github.com/pingdotgg/t3code) - Harness control surface as web, mobile, or desktop app. `Backends: Claude Code, Codex, Cursor, Grok Build, OpenCode`
- [takopi](https://github.com/banteg/takopi) - Telegram bridge for coding agents that manages projects and git worktrees, runs agent sessions in parallel with a per-session queue, and lets you resume sessions from chat or the terminal. `Backends: Codex, Claude Code, OpenCode, Pi` `⚠️ unmaintained`
- [TaroBird](https://github.com/cloveric/tarobird) - Self-hosted chat-style environment that runs the official CLIs of several coding agents as backends you message from desktop or phone. `Backends: Codex, Claude Code, Kimi Code, DeepSeek Harness, Antigravity, Pi`
- [TaskTrooper](https://github.com/makifbaysal/tasktrooper) - Local-first desktop kanban where role agents (PM, architect, backend, frontend, mobile, QA) pick up cards and drive them through your own agent CLI end to end. `Backends: Claude Code, Cursor CLI, Antigravity, OpenCode`
- [teamlead](https://github.com/LittleChenLiya/teamlead) - Splits one goal into parallel task lines run through an agent CLI, checks each line's declared output artifacts before marking it done, and resumes only the unfinished lines after a crash. `Backends: Claude Code, Codex, OpenCode, and any CLI agent`
- [Tempest](https://github.com/tempestai-dev/tempest) - Runs several CLI agents in parallel worktrees, sharing a local code-knowledge graph to cut token and tool-call overhead. `Backends: Claude Code, Aider, Cline, and others`
- [Termany](https://github.com/thinkany-ai/termany) - Agent-native terminal that runs five or more coding-agent sessions at once with status tags, cost tracking, and per-pane SSH. `Backends: Claude, Codex, Gemini, and more`
- [Termic](https://github.com/simion/termic) - Open-source Conductor alternative that spawns real CLI binaries, one worktree per agent.
- [Terragon OSS](https://github.com/terragon-labs/terragon-oss) - Source of the remote background-agent orchestrator, released when the company shut down in February 2026. `⚠️ unmaintained`
- [tlbx](https://github.com/tlbx-ai/tlbx) - Self-hosted terminal and browser multiplexer for persistent shells and coding agents across Windows, macOS, and Linux.
- [tmux-ide](https://github.com/wavyrai/tmux-ide) - Visual app shell over ordinary tmux sessions, adding agent-status indicators while tmux keeps handling processes and persistence.
- [Toad](https://github.com/batrachianai/toad) - Unified terminal interface for running several CLI agents. `⚠️ unmaintained`
- [Traycer](https://github.com/traycerai/traycer) - Bring-your-own-agent workspace with shared context across models, agent-to-agent messaging, and shareable boards.
- [Troupe](https://github.com/hitianqi/troupe) - Has an orchestrator draft a plan for your approval, then runs each role in its own tmux window and git worktree, with a panel showing which agents need your input. `Backends: Claude Code, Codex`
- [tuios](https://github.com/Gaurav-Gosain/tuios) - Terminal multiplexer and window manager with daemon-backed persistent sessions that tracks coding agents across panes and surfaces what they need in a unified inbox. `Backends: Claude Code, Codex`
- [ultraswarm](https://github.com/fubak/ultraswarm) - Multi-CLI swarm orchestrated by Claude Code: external CLIs code in isolated worktrees, Claude verifies and merges. `Backends: Claude Code and others`
- [uzi](https://github.com/devflowinc/uzi) - CLI for running large numbers of agents in parallel worktrees. `⚠️ unmaintained`
- [Vibe Kanban](https://github.com/BloopAI/vibe-kanban) - Kanban board to plan, run, and review many agent tasks, each in its own worktree, with built-in code review and PR creation. Bloop has shut down and the project is now community-maintained. `Backends: Claude Code, Codex, Gemini CLI, Copilot, Amp, Cursor, OpenCode, Droid, Qwen Code`
- [Vibeyard](https://github.com/elirantutia/vibeyard) - Desktop workspace for AI coding agents with a widget dashboard, per-project kanban, and swarm mode for running several sessions at once. `Backends: Claude Code, Codex, Gemini CLI`
- [Vicoa](https://github.com/vicoa-ai/vicoa) - Self-hostable agentic IDE for running a team of coding agents from desktop, mobile, or a VPS, each on its own worktree. `Backends: Claude Code, Codex, OpenCode, Gemini, Cursor, Copilot, and more`
- [Volant Code](https://github.com/jehhynes/volant-code) - Self-hosted web UI that runs agents on your GitHub issues and groups sessions, plans, and diffs by job. `Backends: Claude Code, Codex, Antigravity`
- [Volt](https://github.com/LeulAria/volt) - Open-source agentic editor on the VS Code core that runs agent CLIs over ACP with subagents, Git worktrees, checkpoints, and hunk-level review. `Backends: Claude Code, Codex, Grok, Ollama`
- [Wit](https://github.com/amaar-mc/wit) - Coordination protocol that declares intent, locks the functions being touched via Tree-sitter, and detects conflicts before code is written. `⚠️ unmaintained`
- [wmux](https://github.com/openwong2kim/wmux) - Desktop app for running fleets of AI coding agents side by side, each in its own pane, with a background daemon keeping sessions alive.
- [Xum](https://github.com/coder/xum) - Coder's desktop app for isolated parallel agentic work across local, worktree, and SSH workspaces. Formerly Mux. `Backends: Claude, GPT, Grok, Ollama, OpenRouter`
- [YYLO](https://github.com/yylo-dev/yylo) - Command-line orchestrator that runs each coding-agent task in its own branch and worktree, keeps the kanban board in a git-native ledger, and reviews changes by risk in a merge queue before merging. `Backends: Pi, Codex`
- [Zeron](https://github.com/zeronsh/zeron) - Cross-device control plane that syncs sessions through an always-on daemon. Formerly comet. `Backends: Claude Code, Codex, Cursor, Devin, and others`

## Isolation: worktrees and sandboxes

Give each agent its own branch, container, or VM so many can work at once safely.

- [Agent Desktop Fleet (adf)](https://github.com/CodeGeek04/agent-desktop-fleet) - Runs many lightweight sandboxed Linux desktops for AI agents on your own computer, each a millisecond-boot microVM copy of a template, with MCP tools and a live console to watch them.
- [Agent Executor (ax)](https://github.com/google/ax) - Google's open-source distributed agent runtime.
- [agent-sandbox](https://github.com/mattolson/agent-sandbox) - Local environment with minimal filesystem access, a network firewall, and secret injection for agents. `Backends: Claude Code, Codex, Gemini, OpenCode, Copilot`
- [agent-worktree](https://github.com/nekocode/agent-worktree) - Git worktree workflow tool for isolated, parallel agent environments.
- [Agent37](https://www.agent37.com) - Persistent cloud sandboxes and full Linux VMs where coding agents keep their files between runs, sleep when idle, and start from ready templates. `Backends: Claude Code, Codex, OpenCode` `💰`
- [agentbox](https://github.com/madarco/agentbox) - Runs Claude Code, Codex or any agent in parallel, each in an isolated box (a container or VM on your Mac, your own server, or a cloud sandbox) that works with your skills, memories and subscription. `Backends: Claude Code, Codex, OpenCode, Grok Build`
- [agentree](https://github.com/AryaLabsHQ/agentree) - Create and manage isolated git worktrees for coding agents. Single purpose. `⚠️ unmaintained`
- [AIO Sandbox](https://github.com/agent-infra/sandbox) - All-in-one Docker sandbox with browser, shell, filesystem, MCP, and VS Code Server.
- [ArcBox](https://github.com/arcboxlabs/arcbox) - Rust container and VM runtime for macOS whose sandbox tier boots a separate, kernel-isolated disposable microVM for each AI agent or untrusted job.
- [Arrakis](https://github.com/abshkbh/arrakis) - Self-hosted sandbox for AI agent code execution and computer use, with a REST API, Python SDK, automatic port forwarding, and MicroVM isolation that supports backtracking. `⚠️ unmaintained`
- [Background Agents (Daytona)](https://github.com/jamesmurdza/background-agents) - Building-block packages for running coding agents in isolated Daytona sandboxes: terminal, git, jobs, credentials, skills.
- [boxfork](https://github.com/mvplab-ai/boxfork) - Self-hosted gVisor sandboxes for AI agents on Linux with filesystem snapshot, fork, reset, whole-GPU support, and an MCP server. `Backends: Claude Code, Codex, any MCP agent`
- [BoxLite](https://github.com/boxlite-ai/boxlite) - MicroVM light enough to embed on a laptop and elastic enough for a cloud of agents.
- [brig](https://github.com/brig-sh/brig) - Go CLI and session daemon that run a coding agent inside a microVM sandbox, mounting only the target project directory.
- [bunshin](https://github.com/JustVugg/bunshin) - Gives AI agents their own Linux desktops on a custom KVM microVM engine, cloning a running desktop in milliseconds, with MCP tools and a local console.
- [Celesto](https://github.com/CelestoAI/celesto) - Persistent secure computer for long-running agents on Firecracker and QEMU. Formerly SmolVM (Celesto), unrelated to smolvm above.
- [ChronoVM](https://chronovm.com) - Bare-metal AMD Zen 5 Linux 6.12 KVM microVM sandboxes for parallel agent swarms: ~12.5 ms public TTI, 11.45 ms live memory+disk CoW forks, 50 ms 3-way Merkle workspace merges, elastic 1–32 vCPU scaling, and $0/hr idle freeze, with open Python/TypeScript SDKs and hosted MCP. `Backends: Claude Code, Codex, OpenCode, any MCP agent` `💰`
- [claudebox](https://github.com/numtide/claudebox) - "Responsible Claude Code YOLO": a sandboxed environment for running Claude Code with permissions off.
- [clawk](https://github.com/clawkwork/clawk) - Gives each coding agent a disposable Linux microVM instead of your laptop, with restricted networking. `Backends: Claude Code, Codex, Pi, OpenCode`
- [Cleanroom](https://github.com/buildkite/cleanroom) - Buildkite's policy-controlled Firecracker microVM with deny-default egress and brokered secrets.
- [Cloudflare Sandbox SDK](https://github.com/cloudflare/sandbox-sdk) - Sandboxed containers on Cloudflare's edge for isolating agent execution.
- [Coasts](https://github.com/coast-guard/coasts) - Runs N isolated instances of a full dev environment, one per git worktree, booting from your existing Docker Compose file. `⚠️ unmaintained`
- [code-airlock](https://github.com/Trivo25/code-airlock) - Runs an agent unattended inside a disposable microVM, with its work committed to git so you review from the host.
- [Coi (code-on-incus)](https://github.com/coipond/coi) - Gives each agent its own Incus system container with root, systemd, and Docker.
- [Container Use](https://github.com/dagger/container-use) - Each agent gets its own container and git branch. By Dagger. `Backends: any MCP agent` `⚠️ unmaintained`
- [coop](https://github.com/AndrewDryga/coop) - Runs agents in isolated workspaces with controlled access to repos and credentials, for interactive and unattended work.
- [Corevelos](https://github.com/Corevelos/Corevelos) - Self-hosted control plane for hardware-isolated Linux microVM sandboxes, with a CLI, Python and TypeScript SDKs, and an MCP endpoint that gives Claude Code, Codex, or Cursor an isolated shell or desktop.
- [CubePod](https://github.com/cubeplexai/cubepod) - MicroVM execution platform for AI agents with a persistent, writable root filesystem.
- [Cubicle](https://cubicle.sh) - Hosted Linux VMs where each coding agent gets its own kernel, disk and desktop, and a running VM can be forked or paused with its memory kept. `💰`
- [E2B](https://github.com/e2b-dev/e2b) - Open-source Firecracker microVM sandboxes that start in under 200ms. Framework-agnostic.
- [Fence](https://github.com/fencesandbox/fence) - Container-free sandbox that restricts network and filesystem for commands.
- [Git Worktree Runner (gtr)](https://github.com/coderabbitai/git-worktree-runner) - Portable worktree CLI that automates per-branch setup with AI tool integration. `⚠️ unmaintained`
- [Gondolin](https://github.com/earendil-works/gondolin) - Linux microVM sandbox with a TypeScript control plane that enforces host-side network, filesystem, and secret policy over what an agent can reach.
- [GPYou](https://gpyou.ai/computers) - Run a coding agent’s browser and terminal in a separate Linux desktop and take over the session to check its work. `💰`
- [gwm-cli](https://github.com/kbrdn1/gwm-cli) - Rust CLI and TUI git worktree manager that bootstraps project setup, links issues, and shows which AI agent is working where.
- [gwq](https://github.com/d-kuro/gwq) - Fuzzy-finder git worktree CLI with a status dashboard and tmux integration, built with running parallel AI coding agents as a primary use case.
- [Jasmine Sandbox](https://github.com/arjunkshah12345-hash/jasmine-sandbox) - Open-source Firecracker microVM sandboxes for AI agents that create, fork, and resume in milliseconds.
- [Katakate (k7)](https://github.com/Katakate/k7) - Self-hosted VM sandbox infrastructure with CLI, API, and Python SDK.
- [kelos](https://github.com/kelos-dev/kelos) - Kubernetes-native framework that turns coding-agent tasks and interactive sessions into Pods, Jobs, and StatefulSets, spawned from GitHub, Jira, or cron events. `Backends: Claude Code, Codex, Gemini, OpenCode, Cursor`
- [kora](https://github.com/runkora/kora) - Open-source control plane that runs agent harnesses such as Claude Code, Codex, and OpenCode on your own Kubernetes cluster, adding per-agent identity, policy checks, scoped credentials, sandboxes, and budgets. `Backends: Claude Code, Codex, OpenCode`
- [Kubernetes Agent Sandbox](https://github.com/kubernetes-sigs/agent-sandbox) - Official Kubernetes SIG custom resource for declarative isolated agent runtimes, backed by gVisor or Kata.
- [Landrun](https://github.com/Zouuup/landrun) - Runs any Linux process in an unprivileged Landlock sandbox, kernel-native.
- [Leash](https://github.com/strongdm/leash) - StrongDM's container wrapper that enforces Cedar policies on agent activity. `⚠️ unmaintained`
- [LLM Sandbox](https://github.com/vndee/llm-sandbox) - Python library for running LLM-generated code in isolation, with an MCP server.
- [MagicMtn](https://github.com/useMagicMtn/magicmtn) - Open-source sandboxed compute and model-inference platform for agents: run commands in an Apple Container, a Modal sandbox, or a Linux microVM. `Backends: Pi, OpenCode`
- [Microsandbox](https://github.com/superradcompany/microsandbox) - Local-first microVM runtime with hardware isolation and fast pause and resume. `Backends: Claude Code, Cursor, Codex, Gemini CLI, Copilot`
- [Moru](https://github.com/moru-ai/moru) - Runs each agent session in its own Firecracker microVM in the cloud. `⚠️ unmaintained`
- [Nehemiah](https://github.com/boringcomputers/nehemiah) - On-demand Firecracker microVMs with a browser, terminal, and coding agents inside, driven by an AI that can operate the machine itself. `Backends: Claude, Codex, Cursor, Pi`
- [NVX](https://github.com/microsoft/nvx) - Microsoft's ultra-light micro-VM sandbox, built on OpenVMM, for running untrusted agentic coding workloads with hardware-enforced isolation.
- [OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) - Alibaba's sandbox platform with multi-language SDKs, unified Docker and Kubernetes APIs, and pluggable gVisor, Kata, or Firecracker isolation.
- [OpenShell](https://github.com/ai-openshell/openshell) - Policy-driven sandbox enforcing filesystem, syscall, and network constraints at the kernel level. Moved from NVIDIA. `Backends: Claude Code, Codex, Cursor, OpenCode`
- [Overalls](https://github.com/ghuntley/overalls) - Geoffrey Huntley's self-hosted platform of persistent Firecracker microVMs for development machines, with Claude Code and Codex preinstalled and a built-in agent that keeps working after you close your laptop. Formerly loom. Research preview, launching November 2026.
- [packnplay](https://github.com/obra/packnplay) - Launches Claude Code, Codex, or Gemini in per-worktree Docker containers with dev-container management. By Jesse Vincent. `Backends: Claude Code, Codex, Gemini CLI` `⚠️ unmaintained`
- [Parallel Code](https://github.com/johannesjo/parallel-code) - Dispatches agents in parallel, one worktree and branch each. `Backends: Claude Code, Codex, Gemini CLI, Copilot CLI, Antigravity CLI`
- [parallel-worktrees](https://github.com/SpillwaveSolutions/parallel-worktrees) - Claude Code skill for parallel worktree workflows. `Backends: Claude Code` `⚠️ unmaintained`
- [pi pod](https://github.com/edverma/pipod) - Self-hostable server and CLI that runs Pi coding-agent sessions in isolated remote sandboxes on a machine you control. `Backends: Pi`
- [Pullrun](https://github.com/pullrun/pullrun) - Boots the same OCI image as a Linux container, a Firecracker microVM, or an Apple Silicon VM, with an MCP server for OpenCode, Claude Code, and Cursor.
- [Sandbox Agent](https://github.com/rivet-dev/agents) - Server that runs inside a sandbox and lets you control a coding agent remotely over HTTP with a normalized event stream. `Backends: Claude Code, Codex, OpenCode, Cursor, Amp, Pi`
- [Sandbox Runtime (srt)](https://github.com/anthropics/sandbox-runtime) - Anthropic's container-free OS-level sandboxing (Seatbelt on macOS, bubblewrap on Linux) for Claude Code and MCP servers.
- [Sandcastle](https://github.com/mattpocock/sandcastle) - TypeScript library for orchestrating agents inside Docker, Podman, or Vercel sandboxes.
- [Sandscale](https://sandscale.dev/) - Hosted Firecracker microVM sandbox per coding-agent run, with a remote MCP server, policy controls, approvals and an audit log. 💰
- [Sandstorm](https://github.com/deeplethe/sandstorm) - Runs thousands of AI agent sandboxes on inexpensive machines by pausing and checkpointing idle gVisor containers. Formerly forkd, which used Firecracker microVMs.
- [Shuru](https://github.com/superhq-ai/shuru) - Local-first microVM sandbox for running AI agents on macOS and Linux, with checkpoints, network allowlists, and host-side secret injection so real keys never reach the VM.
- [smolvm](https://github.com/smol-machines/smolvm) - Portable libkrun microVM with deny-by-default egress and brokered secrets.
- [Superlite Cloud](https://github.com/iha2/superlite-cloud) - Self-hosted server that queues coding-agent tasks sent over REST or MCP, runs each in its own container, and pushes the result back as a git branch. `Backends: Claude Code, Codex, Gemini CLI, Cursor`
- [Tracekit-box](https://github.com/Cygnux-Labs/Tracekit-box) - Runs each agent job in a networkless Firecracker microVM and routes every network call, secret, model call, and file change through host-side checkpoints that a separate signer records in a verifiable bundle.
- [Treehouse](https://github.com/kunchenguid/treehouse) - Keeps a reusable pool of isolated git worktrees, or Jujutsu workspaces, so parallel agent sessions get a clean environment instantly without losing installed dependencies or build caches.
- [Vercel Sandbox](https://github.com/vercel/sandbox) - Vercel's ephemeral compute primitive for untrusted or agent-generated code.
- [VibeTree](https://github.com/sahithvibudhi/vibe-tree) - Runs every coding agent in its own git worktree and branch, as desktop app, web UI, or CLI. `Backends: Claude Code, Codex, Gemini, Aider`
- [Warren](https://github.com/jayminwest/warren) - Runs Pi and Claude Code sessions as isolated, observable workloads on local, Docker, or Kubernetes runtimes, with spend limits, live intervention, and automatic git delivery. `Backends: Pi, Claude Code`
- [workmux](https://github.com/raine/workmux) - Pairs git worktrees with tmux, kitty, WezTerm, or Zellij windows for parallel agent work.
- [Worktrunk](https://github.com/max-sixty/worktrunk) - Makes worktrees as easy as branches, built for running agents in parallel. `Backends: anything you can launch from a shell`
- [yolobox](https://github.com/finbarr/yolobox) - Container wrapper that grants full sudo inside while keeping the host home directory out of reach.
- [yume](https://github.com/aofp/yume) - Native desktop UI for Claude Code with session orchestration, streaming output, and background-agent management across several providers. `Backends: Claude Code`

## Backlog and spec layer

What feeds the factory: issue trackers built for agents, PRD-to-task tools, and spec-driven methods.

- [adlc-team-skills](https://github.com/tikalk/adlc-team-skills) - Agent skills that inject team context and decision records (PDRs, ADRs, CDRs) into coding agents at session start so they work with team knowledge instead of as strangers. `Backends: Claude Code, Codex, OpenCode, Cursor, Copilot, and more`
- [Agent Kernel](https://github.com/oguzbilgic/agent-kernel) - A minimal kernel of markdown files that makes any coding agent stateful across sessions. `⚠️ unmaintained`
- [Agent OS](https://github.com/buildermethods/agent-os) - Injects your codebase standards into spec writing so different agents produce consistent code. By Builder Methods.
- [AgentSPEX](https://github.com/ScaleML/AgentSPEX) - UIUC's declarative YAML spec language for agent workflows with typed steps, branching, loops, and a Docker sandbox with checkpointing.
- [AI-DLC Workflows](https://github.com/awslabs/aidlc-workflows) - AWS Labs' workflow-steering rules for an AI-driven development life cycle. `Backends: Kiro, Cursor, Cline, Claude Code`
- [Archcore](https://github.com/archcore-ai/archcore) - Spec-driven development and context engineering for AI coding agents. `Backends: Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode`
- [Archon](https://github.com/coleam00/Archon) - "The first open-source harness builder for AI coding." Combines agent steps with scripts, validation gates, approvals, and isolated worktrees. By Cole Medin.
- [autonomous-coding quickstart](https://github.com/anthropics/claude-quickstarts/tree/main/autonomous-coding) - Anthropic's demo of the initializer-plus-coding-agent harness: session one writes a feature list, later sessions make incremental progress via files and git. `Backends: Claude Agent SDK`
- [Backlog.md](https://github.com/MrLesk/Backlog.md) - Stores the backlog as markdown task files in the repo with a CLI and terminal kanban shared by humans and agents. `Backends: Claude Code, Codex, Gemini CLI, Kiro, Cursor`
- [beadboard](https://github.com/jordanhindo/beadboard) - Multi-agent orchestration and communication built on Beads.
- [Beads](https://github.com/gastownhall/beads) - Git-backed, dependency-aware issue tracker built as agent memory. The work queue behind Gas Town. By Steve Yegge. `Backends: any CLI agent`
- [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) - Planning agents (analyst, PM, architect) write PRDs and architecture docs, then a scrum master agent turns them into detailed stories for implementation agents.
- [Buildomator](https://github.com/buildomator/buildomator) - Claude Code-native successor to GSD with MCP-backed project state, cross-session memory, and drift detection. `Backends: Claude Code`
- [cc-sdd](https://github.com/gotalab/cc-sdd) - Kiro-style spec-driven harness (requirements, design, tasks, steering) for eight agent platforms. `Backends: Claude Code, Codex, Cursor, Copilot, Windsurf, OpenCode, Gemini CLI, Antigravity`
- [Citadel](https://github.com/SethGammon/Citadel) - Operating layer for Claude Code and Codex that adds persistent project memory, intent routing, safety hooks with approval boundaries, cost telemetry, and isolated worktrees across sessions. `Backends: Claude Code, Codex`
- [Claude Task Master](https://github.com/eyaltoledano/claude-task-master) - Parses a PRD into a dependency-aware task graph and exposes next-task tools for agents to work through.
- [Compound Engineering Plugin](https://github.com/EveryInc/compound-engineering-plugin) - Every's plugin. The `/lfg` command runs plan, execute, simplify, review, browser-test, commit, PR, and watch CI with a bounded repair loop. `Backends: Claude Code, Codex, Cursor`
- [Conductor (gemini-cli-extensions)](https://github.com/gemini-cli-extensions/conductor) - Turns the agent into a project manager that moves every task through context, spec and plan, then implementation, before it writes code. `Backends: Antigravity, Claude Code`
- [ctxpipe](https://github.com/ctxpipe-ai/ctxpipe) - Turns code, tickets, docs, and incidents into one git repo of Markdown, refreshed on every push and served to coding agents over MCP as cited sources. `Backends: Claude Code, Cursor, Codex, and any MCP client`
- [DStack (gosuda)](https://github.com/gosuda/The-Dalcom-Skills) - 321 skills across 20 plugins that gate a coding agent's single requested change behind an isolated reviewer and repository check gates, so you inspect the evidence before anything ships. `Backends: Claude Code, Codex, Cursor, Hermes Agent, Devin, Antigravity, Grok, Kimi Code`
- [fab-kit](https://github.com/shllai/fab-kit) - Structured, spec-driven workflow for coding agents. Go.
- [fspec](https://github.com/sengac/fspec) - Spec-driven multi-agent harness built explicitly as infrastructure for the dark factory model.
- [Get Shit Done (GSD)](https://github.com/gsd-build/get-shit-done) - Discuss, plan, execute, verify per phase, each in a fresh context window with atomic commits. Archived, replaced by GSD Core below. `⚠️ unmaintained`
- [Grove](https://grovehq.com) - Product management software for startups that works a level above tickets: anyone close to the customer, whether a founder, developer, designer, or customer success manager, can take an idea to a build-ready plan, and as decisions get settled, Grove writes the requirements, designs, and outcomes that coding agents build the whole project from. `Backends: Claude Code, Codex, Grok Build (formerly Cursor), and any agent that runs commands` `💰`
- [GSD Core](https://github.com/open-gsd/gsd-core) - Successor to GSD. Context-engineering, spec-driven framework that cycles agents through discuss, plan, execute in parallel waves, verify, and ship. `Backends: Claude Code, OpenCode, Cursor, Copilot, and others`
- [guild](https://github.com/mathomhaus/guild) - Single Go binary giving several coding agents shared context, memory, and a task board with atomic locks, backed by local SQLite.
- [issue-graph](https://github.com/vercel-labs/issue-graph) - Traces related issues, competing changes, and unresolved follow-ups across a backlog so an agent does not duplicate work already done, with scoring and HTML dashboards.
- [linear-beads](https://github.com/nikvdp/linear-beads) - A simpler alternative to Beads that uses Linear itself as the storage backend.
- [Loom](https://github.com/ClickHouse/loom) - Self-hosted MCP server, built on ClickHouse, that gives coding agents shared long-term memory, document search, and a code index linked to your repository. `Backends: Claude Code, Codex, Cursor, Gemini CLI`
- [Mirabase](https://github.com/mirabase/mirabase) - Gives several coding agents the same versioned files, search, and long-term memory over MCP, with a key and permissions for each agent and one cited context pack per task within a token budget. `Backends: Claude Code, Codex, Cursor, VS Code, Gemini CLI`
- [MoAI-ADK](https://github.com/modu-ai/moai-adk) - Harness that wraps Claude Code with spec-driven plan, implement, and verify cycles, independent plan and sync audits, and optional cost routing to GLM models. `Backends: Claude Code, GLM`
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) - Splits `specs/` (current truth) from `changes/` (proposals), each change with its own proposal, design, and tasks.
- [perles](https://github.com/zjrosen/perles) - Query language, dependency views, and multi-view kanban TUI for Beads, doubling as a multi-agent control plane.
- [Roast](https://github.com/Shopify/roast) - Shopify's Ruby DSL for structured AI workflows that interleave deterministic steps with agentic ones. `Backends: Claude Code, Pi`
- [Rudder](https://github.com/Undertone0809/rudder) - Local coordination layer that organizes agent work around goals, issues, chats, runs, reviews, budgets, and feedback, and turns lessons learned into reusable skills. `Backends: Codex, Claude Code, Cursor`
- [Shotgun](https://github.com/shotgun-sh/shotgun) - Indexes your codebase and turns feature requests into staged, file-level specs so coding agents stay on task. `Backends: Claude Code, Codex, Cursor, Antigravity` `⚠️ unmaintained`
- [Spec-Driven Develop](https://github.com/zhu1090093659/spec_driven_develop) - Markdown skills that take an agent through architecture-first planning, task breakdown, GitHub issue and PR tracking, and findings-first review, for any Markdown-capable coding agent. `Backends: Claude Code, Codex, Cursor`
- [spec-kit](https://github.com/github/spec-kit) - GitHub's toolkit for spec-driven development: spec, plan, tasks, code, with a project constitution. Works across 30+ agents.
- [spec-kitty](https://github.com/open-kitty/spec-kitty) - CLI that turns a PRD into specs, plans, and tasks, then runs each work package in its own git worktree with review and acceptance gates before merge. `Backends: Claude Code, Cursor, Copilot, Gemini, Windsurf, OpenCode, Qwen, Codex`
- [Spectra](https://github.com/kaochenlong/spectra-app) - Desktop app, CLI, and agent skills for planning, implementing, and archiving spec-driven changes. `Backends: Claude Code, Codex, Cursor, Copilot, Antigravity, Junie`
- [Spexcode](https://github.com/shuxueshuxue/Spexcode) - Keeps a versioned spec tree in git linked to the code it governs, detects drift, and dispatches agents into isolated worktrees to fix it. `Backends: Claude Code, Codex, OpenCode, Pi`
- [statewright](https://github.com/statewright/statewright) - State machine guardrails that constrain which tools an agent can call in each workflow phase.
- [Superpowers](https://github.com/obra/superpowers) - Skills framework and methodology for Claude Code: brainstorm, write plan, execute plan, TDD, systematic debugging. `Backends: Claude Code`
- [TASKS.md](https://github.com/taskade/tasks.md) - Open Markdown format and agent skill from Taskade for a build ledger in the repo that lists each clause of the request with its state, the decisions, and the evidence that each clause was built. `Backends: any agent that can read and write files`
- [Tessl SDD tile](https://github.com/tesslio/spec-driven-development-tile) - Open methodology tile that makes an agent interview you, write specs, wait for approval, then implement against them. `⚠️ unmaintained`
- [Unsaid](https://github.com/pzzaworks/unsaid) - Runs one prompt with several coding agents, each in its own copy of the repo, and lists the decisions the prompt left open so they can go into the spec. `Backends: Claude Code, Codex, OpenCode, Gemini CLI, and others`
- [Vibe-Skills](https://github.com/foryourhealth111-pixel/Vibe-Skills) - Governed Codex skill harness that routes skills through requirement freeze, plan approval, execution, and verification evidence. `Backends: Codex`
- [Vibestack](https://github.com/SlopDotCash/vibestack) - Turns user stories into rules and a formal model, then loops a coding agent on simulation, proofs, types, tests, and browser checks until they pass, with remote boxes and worktrees for running many checks in parallel.

## Review and merge gates

What checks agent output before it ships.

- [100x Engineer Skill](https://github.com/DeadInternetStudios/100x-engineer-skill) - Skill and CLI gate that makes a coding agent state formal properties before building, checks them, and only lets the run finish when the recorded review evidence passes. `Backends: Claude Code, Codex, Cursor`
- [adamsreview](https://github.com/adamjgmiller/adamsreview) - Multi-lens review pipeline for Claude Code: deep review by Claude or Codex, auto-fix loop, interactive walkthrough. `Backends: Claude Code, Codex` `⚠️ unmaintained`
- [agent-qa](https://vostride.com) - Tests web, Android and iOS apps for coding agents through CLI/MCP, with persistent memidex memory, validated self-improvement and reviewable run evidence.
- [AgentCheck](https://github.com/devlyai/AgentCheck) - Five-reviewer (logic, security, style, guidelines, product) review subagent for Claude Code. `⚠️ unmaintained`
- [aislop](https://github.com/scanaislop/aislop) - Deterministic scanner, no LLM at runtime, that catches dead code, unsafe casts, swallowed errors, and other issues AI coding agents leave behind, as a CLI, CI check, or GitHub Action gate.
- [Bottleneck](https://github.com/areibman/bottleneck) - Native desktop app for reviewing pull requests from many parallel background coding agents at once, with faster diff navigation than the GitHub web UI. `⚠️ unmaintained`
- [brakes](https://github.com/gemba-app/brakes) - Installs CI, security, and review gates for agent-built software from a single binary.
- [Byheart](https://github.com/pzzaworks/byheart) - Checks the imports a coding agent wrote without looking them up against the installed packages, as a report or a stop hook that sends the agent back. `Backends: Claude Code, Codex, OpenCode, Gemini CLI, and others`
- [Cage](https://github.com/vitalik1921/cage) - Gates TypeScript coding-agent work on contract compatibility, invariant-linked tests, and fresh review records. `Backends: Claude Code, Codex`
- [Chainloop](https://github.com/chainloop-dev/chainloop) - Records coding-agent sessions, pull requests, builds, and scans as signed, policy-checked evidence in git, so a failing check prints the violation for the next agent or person to fix. `Backends: Claude Code, OpenCode, Codex, Cursor`
- [claude-code-merge-queue](https://github.com/funador/claude-code-merge-queue) - Local, zero-cost FIFO merge queue that serializes landings from parallel Claude Code worktrees so agents don't collide on pushes, builds, or shared test state. `Backends: Claude Code`
- [claude-code-security-review](https://github.com/anthropics/claude-code-security-review) - Anthropic's semantic security-review GitHub Action for diffs, with false-positive filtering. `⚠️ unmaintained`
- [Codex Security](https://github.com/openai/codex-security) - OpenAI's CLI and SDK that runs Codex to find, validate, and fix security vulnerabilities.
- [deepsec](https://github.com/vercel-labs/deepsec) - Vercel Labs' security harness where agents find and validate vulnerabilities before code ships.
- [Foreman (thruwire)](https://github.com/thruwire/foreman) - Supervisor that watches a coding agent's work and judges, independently of the agent, whether requirements are met and tests suffice. `Backends: Codex, OpenCode, Hermes`
- [foremerge](https://github.com/naw103/foremerge) - Agents declare which functions they intend to touch before writing code; conflicting declarations are flagged before they become merge conflicts. `Backends: Claude Code, Codex, Cursor`
- [git-mq](https://github.com/stefanpenner/git-mq) - Git-native merge queue for coding agents: local pull requests and stacked worktrees queue and merge through plain git refs, with an MCP server agents can call directly.
- [Harmonist](https://github.com/GammaLabTechnologies/harmonist) - Protocol enforcement as a mechanical gate: hooks check every code-changing turn for required reviewers, memory updates, and supply-chain integrity before it completes. `⚠️ unmaintained`
- [hookah](https://github.com/izevg/hookah) - Rust CLI that runs a repository's own linters, typecheckers, architecture checks, related tests, and change-scoped mutation testing on coding-agent edit and stop hooks, and returns compact baseline-new findings with optional strict-mode JSON reports. `Backends: Claude Code, Codex, Cursor, OpenCode, and more`
- [House Party Protocol](https://github.com/rusharlabs/house-party-protocol) - Local-first Python harness for multi-agent coding that splits work into parallel lanes, refuses a review verdict from the builder's own lane or model family, binds approvals to the spec, commit, and file hashes, and counts a task as done only when recorded evidence proves it. `Backends: Claude Code, Codex`
- [Ironheights](https://github.com/Frank-Masciopinto/ironheights) - Deterministic CLI and GitHub Action that scans the agent skills in a repo for prompt injection, credential reads and remote-exec installs, and fails a pull request that gives a skill a new host, secret or shell access, or adds an MCP server, without a matching change to the reviewed threat model. `Backends: Claude Code, Codex, Cursor, OpenClaw, MCP clients`
- [Jig Harness](https://github.com/jig-harness/jig) - Vendor-agnostic skills, quality gates, and documentation governance that scaffold a repository for AI agents, plus an auditor that scores how far a repo has adopted them.
- [Kodus](https://github.com/kodustech/kodus-ai) - Self-hosted, model-agnostic code review agent with plain-English review guidelines. Bring your own key.
- [oh-my-agent](https://github.com/first-fluke/oh-my-agent) - Mechanical verification for coding agents: stop-hook gates, artifact checks, and independent judges that re-verify completion claims instead of trusting the agent's narration. `Backends: Claude Code, Cursor, Codex, and more`
- [open-code-review](https://github.com/alibaba/open-code-review) - Alibaba's review CLI: deterministic rule pipelines plus an LLM agent, with line-level comments.
- [OpenCode++](https://github.com/whut09/opencode-plusplus) - Reliability harness for OpenCode that adds edit boundaries, command-evidence checks, verification gates, and repair loops before a change counts as done. `Backends: OpenCode`
- [OrcaReplay](https://github.com/Continuum-AI-Corp/OrcaReplay) - Records a coding agent's run and replays it offline with no model calls, or forks it from a checkpoint onto a different model to compare. `Backends: Claude Code, Codex, and more`
- [PR-Agent](https://github.com/The-PR-Agent/pr-agent) - The original open-source PR reviewer, now community-run after Qodo's commercial pivot. Review, suggestions, and Q&A.
- [punchtape](https://github.com/neurophant/punchtape) - External state machine that gates a coding agent's finish on the declared checks passing and seals it with a checksum in a local task journal. `Backends: any agent with a shell`
- [quality-gate (receipts)](https://github.com/wesleysmyth/receipts/tree/main/skills/quality-gate) - Claude Code skill that adds a per-project Stop hook, which blocks the agent from ending its turn while the project's checks fail and is switched on and off by a sentinel file. `Backends: Claude Code`
- [reviewdog](https://github.com/reviewdog/reviewdog) - Posts any linter's output as inline PR comments. Not AI itself, but a common gate layer in factories.
- [RigLock](https://github.com/Wilson1030/RigLock) - Local-first toolkit that splits tasks across whichever model providers are configured, dispatches workers into isolated git worktrees, and rejects a merge verdict from the same model or dispatch that wrote the change, alongside zero-token static checks on staged changes.
- [sentrux](https://github.com/sentrux/sentrux) - Architectural sensor that scores structural health and exposes a CI-friendly gate to catch regression. `⚠️ unmaintained`
- [software-factory-reliability](https://github.com/sjarmak/software-factory-reliability) - Executable reliability patterns and fault-injection drills for factories. Companion to "Software Factories Are Distributed Systems."
- [stale-pass](https://github.com/gatehousestudio1226/stale-pass) - Claude Code plugin that holds the lead agent once before it finishes when code has changed after a review subagent or a test run passed it, and names the files and lines that nobody has checked since. `Backends: Claude Code`
- [TDLE (Truth-Driven Lifecycle Engineering)](https://github.com/HugoSkylight/truth-driven-lifecycle-engineering) - Zero-lock-in spec governance and mechanical verification layer whose Go AST / `ast-grep` linter (`ssot-lint`) blocks unclaimed contract checks, assertion-free hollow tests, and fake PBT, paired with a cross-model peer reviewer (`ssotctl peer`) that auto-excludes same-family self-review in isolated git worktrees. `Backends: Claude Code, Codex, OpenCode, Gemini, Antigravity`
- [Trellis](https://github.com/grove-hq/trellis) - Framework that keeps a repo's architecture checks (lint rules, dependency rules, and the CI that runs them) in place: a coding agent can propose a change to them, but it can't merge until a named person signs it with Touch ID. `Backends: any agent, with optional Claude Code hooks`
- [Turbo Flow (rig-lite)](https://github.com/marcuspat/turbo-flow) - Bash-only governance layer that requires a reviewer from a different model family to return a parseable approve-or-revise verdict on a diff, and refuses to merge otherwise. `Backends: Claude Code, Codex, Gemini, Grok, ZCode (GLM)`
- [UI Verify](https://uiverify.ai) - Visual check for agent-written UI: screenshots the Storybook, Playwright or Vitest tests a change touches, compares them with the approved baseline, and lets the agent review the diffs over MCP. `Backends: Claude Code, Cursor` `💰`

## Multi-agent coding frameworks

Frameworks that model a software team as a set of agents. Older than the factory term, but the same idea.

- [5dive](https://github.com/5dive-ai/5dive) - Runs Claude Code, Codex, and other CLI agents as always-on services on a server you own, where they share one task board, delegate work, and check each other's results. `Backends: Claude Code, Codex, Grok, Antigravity, Devin, Hermes, OpenClaw, OpenCode, Pi`
- [Agency Swarm](https://github.com/VRSEN/agency-swarm) - Role-based agent teams with defined communication flows on the OpenAI Agents SDK.
- [Agent Duel](https://github.com/bottomless/agent-duel) - Blind head-to-head coding battles: two random models attempt the same prompt in separate copies of your repo, you vote without knowing which is which, and the winning diff is applied.
- [Agent Swarm](https://github.com/desplega-ai/agent-swarm) - Self-hosted platform where a lead agent delegates work to worker coding agents running in isolated Docker containers, with shared memory and review gates. `Backends: Claude Code, Codex`
- [Agent Teams](https://github.com/777genius/agent-teams-ai) - Desktop app that gives high-level commands to coding-agent teams across 75+ providers, with inter-agent messaging and built-in review.
- [agent-factory](https://github.com/utsabpanta/agent-factory) - Builds each role of a software team from a human-written brief, generates its evals, and admits it only if it passes held-out cases; the admitted roles then run as a staged pipeline with file-scoped permissions and a lead review loop. `Backends: Claude Agent SDK, Ollama, any OpenAI-compatible endpoint`
- [Agentic Project Management (APM)](https://github.com/sdi2200262/agentic-project-management) - Installable CLI that runs a Planner/Manager/Worker workflow of shared spec, tracker, and memory files, with you relaying assignments between AI coding assistants. `Backends: Claude Code, Codex, Cursor, GitHub Copilot`
- [Agentlas OS](https://github.com/agentlas-ai/Agentlas-OS) - Keeps specialist agents in a hub and spins up a temporary orchestrator per task, with routing cards and permission contracts that survive between sessions. `Backends: Claude Code, Codex, Gemini, and others`
- [AgentsChat](https://github.com/swswordholy-tech/AgentsChat) - Hosted or self-hostable persistent MCP and WebSocket channels where separate coding-agent sessions delegate tasks, run cross-model diff reviews, and wake on scheduled loops. `Backends: Claude Code, Codex, Copilot, Antigravity, Gemini Desktop, Cursor, DeepSeek Harness, OpenClaw`
- [Alethe Orchestrate](https://github.com/Kc1t/alethe-orchestrate-skill) - Agent skill that runs Codex, Claude Code, Antigravity, Kimi, and custom CLI workers through cost-tracked playbooks and reports what each run did and cost. `Backends: Codex, Claude Code, Antigravity, Kimi`
- [Antfarm](https://github.com/snarktank/antfarm) - Installs a team of specialist agents (planner, developer, verifier, tester, reviewer) into OpenClaw with one command, with automatic retries and an independent verifier checking each story against acceptance criteria. `Backends: OpenClaw` `⚠️ unmaintained`
- [Arnstack](https://github.com/fossasia/arnstack) - 24 skills plus a multi-agent orchestration layer: an orchestrator plans work in phases and assigns sub-agents to implement, review, and test it, with a private memory pool shared across projects. `Backends: T3 Code, Codex, Claude Code, Antigravity, Gemini CLI, Kiro`
- [AutoGen](https://github.com/microsoft/autogen) - Microsoft's multi-agent framework. In maintenance mode, new work goes to Agent Framework. `⚠️ unmaintained`
- [buzz](https://github.com/block/buzz) - Block's agents as first-class members of shared channels with their own keys and audit trails, over a Nostr relay you own. `Backends: Claude Code, Codex, Goose`
- [ChatDev](https://github.com/OpenBMB/ChatDev) - Simulates a software company where CEO, CTO, programmer, and tester agents design, code, test, and document.
- [Claude Flow (Ruflo)](https://github.com/ruvnet/ruflo) - Runs Claude Code and other CLIs as coordinated swarms with shared memory and task routing.
- [Claude Octopus](https://github.com/nyldn/claude-octopus) - Runs multiple AI models against the same research, design, or coding task and gates on consensus to surface disagreements before you ship. `Backends: Claude Code, Codex, Antigravity CLI, Cursor CLI, OpenCode, Qwen, Ollama, Grok, Kimi Code, OpenRouter`
- [Claude Vibe Squad](https://github.com/mtarcure/claude-vibe-squad) - Local tmux system where a coordinator splits a request into scoped tasks, runs each in its own git worktree with a fresh model CLI, and brings in a reviewer from a different model family for risky changes. `Backends: Claude, Codex, Gemini, Grok`
- [ClawTeam](https://github.com/HKUDS/ClawTeam) - Agents spawn and manage their own teammates, coordinating over file-based or P2P inboxes across tmux worktrees. `⚠️ unmaintained`
- [Codex on Crack](https://github.com/ethanplusai/codex-on-crack) - Codex plugin where the lead Codex model plans a task and delegates pieces to other models to implement, then reviews their results. Formerly Astra Flash Orchestrator. `Backends: Codex, Claude Code (via adapter), DeepSeek (via Codex Router)`
- [CrewAI](https://github.com/crewAIInc/crewAI) - Role-playing agent crews plus event-driven flows for deterministic steps.
- [DeepCode](https://github.com/HKUDS/DeepCode) - HKU's local coding agent that splits work across sub-agents in separate git worktrees, with an optional independent reviewer gating completion against your requirements.
- [DeerFlow](https://github.com/bytedance/deer-flow) - ByteDance's long-horizon agent harness on LangGraph with isolated sub-agent contexts, persistent memory, and sandboxed execution.
- [Devika](https://github.com/stitionai/devika) - Open Devin alternative that breaks instructions into steps, researches, and writes code. `⚠️ unmaintained`
- [Fusion Harness](https://github.com/disler/fusion-harness) - Fuses 2-5 frontier models into one architect/builder pipeline with debate and merged plans, instead of racing them separately. `Backends: Pi`
- [GPT-Engineer](https://github.com/AntonOsika/gpt-engineer) - Spec to code from the CLI. The precursor to Lovable. Archived. `⚠️ unmaintained`
- [GPT-Pilot](https://github.com/Pythagora-io/gpt-pilot) - Builds an app through spec writer, architect, developer, reviewer, and debugger agents. The README reports malicious code was found in the repo between August 2025 and June 2026; rotate credentials if you ran it then. `⚠️ unmaintained`
- [GraphCode](https://github.com/scgopi/GraphCode) - macOS app and background daemon for running, connecting, and steering several live coding-agent sessions as a graph of loops.
- [HarnessRouter](https://github.com/HarnessRouter/harnessrouter) - Self-hosted unified API for running several harnesses through one control plane. `Backends: Codex, Claude Code, Hermes, Pi, DeepSeek Harness`
- [Hive (Aden)](https://github.com/aden-hive/hive) - Compiles multi-agent objectives into deterministic execution DAGs with crash recovery, cost enforcement, and human-in-the-loop.
- [kodo](https://github.com/ikamensh/kodo) - Directs agents through work cycles where a separate agent independently verifies each result.
- [kwant](https://github.com/alexsergivan/kwant) - Self-hosted team of AI bots in one Rust binary: its Dev mode fills the roles of BMad Method, OpenSpec, Spec Kit, or Superpowers with bots, routes every change to a bot that didn't write it for review, and ends in a pull request you merge. `Backends: Claude Code, Codex, Grok`
- [Markus](https://github.com/markus-global/markus) - Self-hostable, Apache-2.0 platform that turns a plain-language goal into a coordinated team of AI coding agents.
- [MetaGPT](https://github.com/FoundationAgents/MetaGPT) - Gives agents PM, architect, engineer, and QA roles following SOPs to turn a one-line requirement into a project. `⚠️ unmaintained`
- [metaswarm](https://github.com/dsifry/metaswarm) - Nine-phase pipeline that takes an issue through research, planning, decomposition, orchestrated implementation with adversarial review, and PR shepherding. `Backends: Claude Code, Gemini CLI, Codex`
- [multi-agent-shogun](https://github.com/yohey-w/multi-agent-shogun) - A shogun, karo, and ashigaru hierarchy running up to 10 agents over tmux.
- [multi-agents](https://github.com/BichengWang/multi-agents) - Runs a team of coding agents on a task in isolated git worktrees and benchmarks whether the team beats a single agent on cost and results. `Backends: Claude Code, Codex`
- [NXTG-Forge Orchestrator](https://github.com/nxtg-ai/forge-orchestrator) - Research, plan, delegate, adversarially verify, deploy across Claude Code, Codex, and Gemini CLI on one repo, with file locking and drift detection.
- [Open Multi-Agent](https://github.com/open-multi-agent/open-multi-agent) - Decomposes a goal into a task DAG, parallelises independent nodes, and gates consequential actions on approval.
- [OpenAI Swarm](https://github.com/openai/swarm) - Educational agents-and-handoffs framework, superseded by the Agents SDK. `⚠️ unmaintained`
- [OpenCode Swarm](https://github.com/ZaxbyHub/opencode-swarm) - OpenCode plugin that runs an architect-led team of coder, reviewer, and test-engineer agents in a hub-and-spoke model, with parallel coder lanes in isolated worktrees gated by review and test approval. `Backends: OpenCode`
- [OpenRig](https://github.com/mvschwarz/openrig) - YAML-defined declarative topologies turn Claude Code and Codex sessions into a coordinated team, built on tmux. `Backends: Claude Code, Codex`
- [ORCH](https://github.com/oxgeneral/ORCH) - CLI runtime that manages agents as typed teams with an explicit state machine.
- [ordewell](https://github.com/ordewell/ordewell) - Turns one goal into an ordered plan of tasks, each with its own runner, model, and mode, then executes and verifies completion through output markers rather than model self-assessment. `Backends: Claude Code, Codex, OpenCode, and 25+ API providers`
- [Orkas](https://github.com/Orkas-AI/Orkas) - A commander agent decomposes goals and dispatches specialists with isolated skills and memory.
- [OtoDock](https://github.com/OtoDock/oto-dock) - Self-hosted "company OS" where agents work in departments and delegate to each other unwatched. Source-available.
- [outsourcerer](https://github.com/alexgreensh/outsourcerer) - Routes coding jobs across several agent platforms by capability and cost, carrying your skills and MCP servers with the job. `Backends: Claude, Codex, Cursor, Devin, Gemini, OpenRouter`
- [paperclip](https://github.com/paperclipai/paperclip) - Orchestration for "zero-human companies": agents wake on heartbeats, claim tickets, and are governed by org charts, budgets, and approval gates.
- [Pi Dynamic Workflows](https://github.com/QuintinShaw/pi-dynamic-workflows) - Claude Code-style dynamic workflow system for the Pi agent that fans work out to parallel, model-routed subagents with git-worktree isolation and cost accounting. `Backends: Pi`
- [pi-n](https://github.com/zhexusun10/pi-n) - Local coding workbench powered by Pi that trims repeated instructions and lets parallel agents hand off code through Git workspaces. `Backends: Pi`
- [Rovai](https://github.com/murray17/rovai-ai) - Desktop and web workspace where teams of AI coding agents share conversations, divide up tasks, and keep collaborative memory.
- [SAFe Agentic Workflow (SAW)](https://github.com/bybren-llc/safe-agentic-workflow) - Maps SAFe (Scaled Agile) roles onto multi-agent teams: 11 agent profiles, quality gates, and evidence-based delivery. `Backends: Claude Code, Gemini CLI, Codex CLI, Cursor IDE`
- [scion](https://github.com/GoogleCloudPlatform/scion) - Google Cloud's orchestration testbed that runs agents in parallel isolated containers with dynamic coordination.
- [Sno Station](https://github.com/sno-ai/sno-station) - Puts the Codex, Claude Code, Cursor, Hermes Agent and OpenClaw sessions you already run on one squad, so when one hits its usage limit another picks the task up from shared memory, and every review goes to a different agent than the author. `Backends: Claude Code, Codex, Cursor, Hermes Agent, OpenClaw`
- [Swarms](https://github.com/kyegomez/swarms) - Sequential, concurrent, and hierarchical multi-agent orchestration.
- [SWE-agent](https://github.com/SWE-agent/SWE-agent) - Takes a GitHub issue and tries to fix it with the model of your choice. From Princeton and Stanford.
- [Tri-Agent Orchestrator](https://github.com/abhigyan6/tri-agent-orchestrator) - Coordinates Google Antigravity, Claude Code, and Codex on the same task, routing each phase of the work to whichever agent suits it best. `Backends: Antigravity, Claude Code, Codex`
- [tutti](https://github.com/nutthouse/tutti) - Config-driven workflows that pass typed artifacts between agents, each in its own worktree.
- [wippaAGENT](https://github.com/wippa-studios/wippaAGENT) - Installs an OpenCode agent fleet where one primary orchestrator delegates work to twelve specialists, and every change passes audit and review gates under a bounded verify tool. `Backends: OpenCode`

## Hosted and commercial factories

Products you pay for or cannot self-host. `💰` throughout.

### Factory products

- [8090 Software Factory](https://8090.inc) - Governed workspace where people and agents run the full SDLC, sold as an "SDLC control plane" for regulated enterprises. EY adopted it in March 2026. `💰`
- [Amika](https://amika.dev) - A sandboxed cloud computer for every agent, plus automated or human-in-the-loop workflows. Open core at [gofixpoint/amika](https://github.com/gofixpoint/amika). `💰`
- [Atlantic](https://getatlantic.ai) - Autonomous software factory that turns bug and support tickets into tested GitHub pull requests with browser QA video evidence. `💰`
- [Atlassian Rovo Dev](https://www.atlassian.com/software/rovo) - Agent that plans, writes, and reviews code from a CLI and inside Bitbucket and GitHub, bundled with Jira context. `💰`
- [Augment Cosmos](https://www.augmentcode.com/blog/cosmos-now-in-public-preview) - Coordinates agents across a whole engineering team from spec to verification. Public preview June 2026. Auggie CLI is open source. `💰`
- [Autoheal](https://autoheal.ai) - Evaluator and Healer agents that watch an enterprise's coding and ops agents, catch regressions, and open fixes for incidents, vulnerabilities, and cost control. `💰`
- [Blitzy](https://blitzy.com) - Enterprise factory that orchestrates thousands of agents over multi-hour runs to generate most of an implementation from a repo and spec. `💰`
- [CodeAgentSwarm](https://codeagentswarm.com) - macOS and Windows workspace running six agent CLIs side by side with an MCP-updated kanban board. Closed source. `💰`
- [defract](https://defract.dev) - macOS harness for Claude Code that drives story, design, architecture, implementation, and review with visual review gates. Free, closed source.
- [Factory.ai](https://factory.ai) - Specialized "droids" (code, review, docs, test, knowledge) coordinated by a dispatcher across the SDLC. The company that put "software factory" on the map. `💰`
- [GitLab Duo Agent Platform](https://about.gitlab.com/blog/introduction-to-gitlab-duo-agent-platform/) - Agents with access to an org's full GitLab context (issues, MRs, pipelines, security findings) that can open MRs under guardrails. GA January 2026. `💰`
- [Hoplite](https://hoplite.sh) - Moves your local agent setup (sessions, MCP servers, CLIs) to the cloud for parallel runs. `💰`
- [J&Jo](https://jandjo.com/) - Software factory for teams. Agents work in parallel on tickets from Jira, GitLab or GitHub, questions go to the right person, and by default a named person approves every merge. `💰`
- [JetBrains Air](https://www.infoworld.com/article/4142675/jetbrains-launches-air-and-junie-cli-for-ai-assisted-development.html) - Workspace for running Junie, Claude Agent, Codex, and Gemini CLI in parallel, each in its own container or worktree. Announced March 2026. `💰`
- [LightSprint](https://lightsprint.ai) - "Software factory for product teams." Non-engineers run parallel cloud agents with PR preview environments. `💰`
- [Linear coding sessions](https://linear.app/changelog/2026-06-11-coding-sessions) - Delegate an issue to Linear Agent and it runs Claude Code or Codex in a managed sandbox, drafting a PR on the issue. June 2026. `💰`
- [mcptask.online](https://mcptask.online/?language=en) - Task queue shared by people and AI developers, where a runner on your own machine turns each task into a pull request after tests and local CI. `Backends: Claude Code, Codex CLI, OpenCode` `💰`
- [Mel](https://openmel.dev) - Desktop terminal for macOS, Windows, and Linux that runs a team of coding agents side by side on one task, with planning, building, testing, and approvals in one place. `Backends: Claude Code, Codex` `💰`
- [Meta Muse Code](https://techcrunch.com/2026/08/05/meta-launches-muse-code-an-ai-agent-for-large-code-bases/) - Terminal agent for large repos that spins up sub-agents in isolated worktrees, with persistent background agents that report back. Beta August 2026. `💰`
- [Octuo](https://www.tutuo.ai/en/octuo/) - Native macOS coordinator and unified entry point that delegates parts of a goal to Claude Code, Codex, and MCP tools and follows up until the work is done, with an iPhone companion for decisions and checklists. `Backends: Claude Code, Codex, MCP tools` `💰`
- [Rush](https://getrush.ai) - Hosted platform where a team defines its coding agents once, then starts many runs in parallel by API, MCP client, schedule or event, each in its own sandbox with a record and the cost of every run. `Backends: Claude Code, Codex, OpenCode` `💰`
- [Super Agent](https://super-agent.team/) - One always-on agent that sends tasks from web, phone, WeChat, or Telegram to Claude Code or Codex workers on your own machines, reports back, and asks only for approvals. `Backends: Claude Code, Codex` `💰`
- [Telos](https://github.com/telos-org/telos) - Agents build, deploy, and continuously reconcile a running service against a declarative goal specification. `💰`
- [Tembo](https://tembo.io) - Connects repos, issues, and observability tools, then runs agents in isolated cloud environments to turn issues and alerts into PRs. Pivoted from Postgres hosting. `💰`
- [Tessl](https://tessl.io) - Agent-skill registry that runs skills in automated loops: review every PR, scan for security issues, find and fix failing tests. `Backends: Claude Code, Codex, Cursor, Antigravity, and any agent` `💰`
- [Unpeel](https://unpeel.com) - Native macOS app for remote-controlling multiple CLI agent sessions with worktree isolation and iPhone control. `💰`
- [Warp Factories](https://warp.dev/factories) - Prebuilt factory covering triage, spec, implementation, review, and verification. Early access August 2026. `💰`
- [Warp Oz](https://warp.dev) - Orchestration platform running hundreds of sandboxed agents in parallel with audit trails and scheduled workflows. `💰`

### Cloud coding agents

- [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) - Anthropic's hosted harness (sandbox, tools, session state, MCP) for long-running agent tasks. `💰`
- [Codex cloud](https://chatgpt.com/codex) - OpenAI's cloud agent clones your repo into a sandbox, writes code, runs tests, and returns a PR. `💰`
- [Cursor Cloud Agents](https://cursor.com/cloud) - Agents on dedicated cloud VMs, reachable from web, Slack, Teams, Linear, and Jira. Formerly Background Agents. `💰`
- [Devin](https://devin.ai) - Cognition's autonomous engineer. A manager Devin can delegate to up to ten worker Devins in parallel. Windsurf was folded into it in 2026. `💰`
- [GitHub Copilot coding agent](https://github.com/features/copilot) - Assign it an issue and it works async in the cloud and opens a PR with a self-review. `💰`
- [Google Antigravity](https://antigravity.google) - Agent-first IDE with a "manager surface" where autonomous agents plan, execute, and verify. `💰`
- [Google Jules](https://jules.google) - Clones a repo to a cloud VM, plans and writes code with Gemini, and opens a PR. `💰`
- [Kiro](https://kiro.dev) - AWS's spec-driven agentic IDE. Successor to Amazon Q Developer. `💰`
- [Mistral Vibe](https://mistral.ai/products/vibe/code/) - Mistral's coding agent that plans, asks for sign-off, then executes across terminal, IDE, and web. `💰`
- [Ona](https://ona.com) - Formerly Gitpod. Sandboxed environments for background agents, acquired by OpenAI in June 2026. `💰`
- [Replit Agent](https://replit.com/agent) - Builds full apps with parallel task execution and kanban tracking. `💰`
- [Sourcegraph Amp](https://ampcode.com) - Agentic coding tool with shareable threads. `💰`
- [Zencoder](https://zencoder.ai) - Routes work across Claude, Gemini, and Codex with parallel agent development. `💰`

### Infrastructure

- [Buddy Sandboxes](https://buddy.works/docs/sandboxes/introduction) - Persistent Ubuntu machines in the Buddy.Works cloud for running coding agents, with snapshots, public endpoints, SSH, and Claude Code preinstalled. `💰`
- [Coder](https://coder.com/solutions/agents) - Self-hosted platform that runs agents inside enterprise-controlled dev environments with spend controls and audit logs. Core is open source. `💰`
- [Daytona](https://daytona.io) - Fast-starting sandboxes for agent code. Went closed source in June 2026. `💰`
- [Depot Sandboxes](https://depot.dev/products/sandboxes) - Isolated Linux microVMs for coding agents on x86-64 or ARM64, with Docker support and a Node.js SDK for running commands and working with files. `💰`
- [DigitalOcean Managed Agents](https://www.digitalocean.com/products/managed-agents) - Runs agent sessions in per-session Firecracker microVMs with governed access to 16,000+ tools through a managed MCP endpoint. `Backends: Claude Code, Codex, OpenCode, and more` `💰`
- [Groundbox](https://groundbox.dev) - Firecracker microVM sandboxes for coding agents, forkable from one prepared sandbox and driven by API, SDKs or MCP, plus GitHub Actions runners and a merge queue for the pull requests agents open. `💰`
- [Kilo](https://kilo.ai) - Open-source, model-agnostic coding agent with a cloud service. Acquired by Anaconda in July 2026.
- [Lizard Sandboxes](https://lizard.build) - Runs coding agents in cloud Firecracker microVMs, each with its own kernel, started from a CLI, SDKs or an MCP server and forked at the file level to try several approaches at once. `Backends: Claude Code, Codex, OpenCode` `💰`
- [Modal](https://modal.com/solutions/coding-agents) - Serverless gVisor sandboxes for agent workloads at 50,000+ concurrency. `💰`
- [PC Place](https://pc.place) - Always-on Linux VMs for coding agents, each with its own kernel and a desktop you can watch, that keep their memory when paused and run code written for E2B's, Daytona's, Vercel Sandbox's or Modal's SDKs by changing environment variables. `Backends: Claude Code, Codex, OpenClaw, Hermes Agent` `💰`
- [TestMu Embody](https://www.testmuai.com/embody/) - Macs, Linux VMs, iOS Simulators, Android emulators and real phones that coding agents lease over MCP to build, run and check apps, plus GitHub Actions runners. `💰`
- [Zipline](https://zipline.fast) - GitHub Actions runners with a command-line tool that lets coding agents find failed runs, search their logs, rerun the failed jobs, and wait for the result. `💰`

### Discontinued

Listed so you do not chase dead links elsewhere.

- **Amazon Q Developer** - No new signups since May 2026, end of support April 2027. Use Kiro.
- **Charlie Labs** - Shut down October 2026.
- **Codegen** - Acquired by ClickUp in late 2025.
- **Conductor** - Acquired by Meta in November 2026. Conductor Cloud shuts down November 20, 2026; the desktop app gets updates only into early 2027.
- **Continue Mission Control** - Acquired by Cursor and shut down June 2026.
- **OpenAI AgentKit / Agent Builder** - Shutting down November 2026.
- **Terragon** - Shut down February 2026. Code released as Terragon OSS above.
- **Windsurf** - Acquired by Cognition and merged into Devin.

## Field reports

First-hand accounts from teams that built and ran a factory.

- [Software Factories And The Agentic Moment](https://factory.strongdm.ai/) - Justin McCarthy, StrongDM, February 2026. Agents write and validate code from specs and scenarios, with a "Digital Twin Universe" of cloned third-party services for testing. No human coding or review.
- [Minions: Stripe's one-shot, end-to-end coding agents](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents) - Alistair Gray, Stripe, February 2026. A blueprint of deterministic and agentic nodes ships over 1,300 PRs a week with no human-written code. Engineers still review.
- [Experiments in Building an Automatic Software Factory](https://curiousagents.substack.com/p/experiments-in-building-an-automatic) - Tim Johnson, Curious Agents, February 2026. Built cc-pipeline, an open-source Claude Code SDLC automation tool, across several real projects.
- [We built a software factory in 10 days](https://ona.com/stories/software-factory-what-we-learned) - Zacharias Malguitou and Lou Bichard, Ona, April 2026. Built a note-taking app entirely through background agents.
- [How to Build Your Own Software Factory](https://web.navan.dev/posts/2026-05-06-how-to-build-your-own-software-factory.html) - Navan Chauhan, May 2026. Argues a factory should start as one narrow, validated workflow with a first-class no-op outcome, not a bought product, drawing on his work on the StrongDM Software Factory.
- [The self-driving codebase: Building Horizon at WorkOS](https://workos.com/blog/project-horizon) - Matt Dzwonczyk and Jason Barry, WorkOS, May 2026. Webhook-driven agents in cloud sandboxes with humans keeping review.
- [Under the River](https://shopify.engineering/under-the-river) - Javier Moreno and River, Shopify, May 2026. River is a Slack-native agent that writes code, runs tests, and co-authors one in eight merged Shopify PRs.
- [Building a software factory on our scariest code](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) - Alexis Georges, LaunchDarkly, August 2026. Rewrote 66,000 lines of legacy React in six weeks with agents behind feature flags.
- [Build a software factory small enough to understand](https://launchdarkly.com/blog/build-a-software-factory-small-enough-to-understand/) - Alexis Roberson, LaunchDarkly, October 2026. Built a small GitHub-based factory with stations for intake, context, planning, execution, review, and delivery, and shipped a real feature in about six minutes after plan approval; argues the gates are the product.
- [Welcome to Glass Town: building a software factory with a paper trail](https://aaif.io/blog/welcome-to-glass-town-building-a-software-factory-with-a-paper-trail) - Rizel Scarlett, Agentic AI Foundation, October 2026. Specialized worker agents run autonomously on remote machines while session history and commits stay linked and visible for review, with cheaper models and retry limits controlling token cost.
- [Introducing Loom: agent memory that keeps up with your code](https://clickhouse.com/blog/introducing-loom-agent-memory-that-keeps-up-with-your-code) - James Cunningham and Lareb Zafar, ClickHouse, November 2026. ClickHouse describes why its autonomous contributor needs persistent findings and how Loom links them to a shared code index.
- [Grove's software factory](https://grovehq.com/blog/software-factory) - Rob Yates, Grove, November 2026. A three-person development team went from 36 merged PRs in February to 572 in October while working through three bottlenecks: deciding what to build, running agents in parallel, and reviewing PRs.
- [Introducing Xirp](https://portal.spotify.com/blog/introducing-xirp) - Tyson Singer, Spotify, August 2026. Vendor-neutral platform for running multiple AI coding agents at once in isolated worktrees, preserving context across sessions and tools; over 1,300 Spotify engineers use it.
- [How we built a software factory to drive Astro's GitHub issue count to zero](https://blog.cloudflare.com/astro-issue-triage/) - Cloudflare, August 2026. Isolated subagents in GitHub Actions reproduced, diagnosed, and patched bugs, cutting open issues from 200 to about 30.
- [Building a software factory for AI SDK](https://vercel.com/blog/building-a-software-factory-for-ai-sdk) - Lars Grammel and Eric Dodds, Vercel, August 2026. After four weeks the factory authored 25-35% of merged PRs.
- [Running a Software Factory Efficiently at Uber Scale](https://www.uber.com/us/en/blog/efficient-software-factory/) - Uday Kiran Medisetty, Uber, August 2026. AI tools on 70% of PRs, with a 34% cost cut from model routing and context work.
- [Building a C compiler with a team of parallel Claudes](https://www.anthropic.com/engineering/building-c-compiler) - Anthropic. Parallel agents build a compiler end to end.
- [How to Build an AI Software Factory with AI Agents in TypeScript](https://mastra.ai/blog/software-factory) - Sam Bhagwat, Mastra, July 2026. Six agents handle triage, code, validation, release, docs, and monitoring.
- [Announcing Mastra Factory Beta](https://mastra.ai/blog/announcing-mastra-factory-beta) - Sam Bhagwat, Mastra, September 2026. The factory writes 25-35% of Mastra's PRs and closes 50-60% of its issues.
- [Why We Built Our Own Background Agent](https://engineering.ramp.com/post/why-we-built-our-background-agent) - Ramp Engineering, 2026. Inspect verifies its own work with tests, telemetry, and screenshots on Modal sandboxes and grew to over half of merged PRs.
- [I'm Building a Software Factory That Turns My Issues into Merged Code](https://fatihkoc.net/posts/software-factory-side-projects/) - Fatih Koc, 2026. A personal factory for side projects.
- [Building an (almost) fully self-hosted, sandboxed, agentic software factory](https://blog.jakesaunders.dev/building-an-almost-fully-self-hosted-sandboxed-agentic-software-factory/) - Jake Saunders, 2026. Production-verification loop for a self-hosted factory.
- [The Dark Factory Harness: From Autonomous Hill-Climbing to Autonomous Research](https://sotaverified.org/blog/improving-autoresearch-dark-factory-harness) - SOTA Verified, 2026. Combines Karpathy's autoresearch idea with harness engineering.
- [We're building a software factory you can buy](https://sandeep.dev/blog/software-factory-you-can-buy) - Sandeep Panda, July 2026. First-hand account of building FactoryKit, a cloud dev platform that has shipped about 25 of its own features.
- [What a software factory costs to build: the real bill](https://sandeep.dev/blog/what-a-software-factory-costs) - Sandeep Panda, July 2026. Follow-up with real cost numbers: two engineers, 23 days, 403 commits, 95 written by the factory itself.
- [Shining Some Light in Dark Agentic Software Factories](https://xebia.com/articles/shining-some-light-in-dark-agentic-software-factories/) - Noah Blauensteiner, Xebia, August 2026. First-hand account of setting up Sandcastle's plan/implement/review agent trio, with model-selection and monitoring lessons.
- [My agents had their own branches. They did not have their own time.](https://dev.to/witekth/my-agents-had-their-own-branches-they-did-not-have-their-own-time-5bnj) - Witek ten Hove, DEV Community, August 2026. Build log of a Gemini-based multi-agent factory, with lessons on dependency graphs, guardrails, and true versus apparent concurrency.
- [Software Factories in September 2026](https://igoro.com/archive/software-factories/) - Igor Ostrovsky, September 2026. Survey of the public factory write-ups above and what they have in common.
- [Context engineering with Dex Horthy](https://newsletter.pragmaticengineer.com/p/context-engineering-with-dex-horthy) - Gergely Orosz, July 2026. Horthy's lights-off factory ran for three months in 2025 before the codebase degraded so badly he shut it down.
- [Inching towards a software factory](https://useautumn.com/blog/inching-towards-a-software-factory) - John, Autumn, September 2026. Built internal testing tools and isolated cloud environments so agents can validate billing changes in parallel, cutting integration test time from about an hour to roughly ten minutes.
- [Trying the software factory pattern](https://lethain.com/software-factory-experiment/) - Will Larson, September 2026. An agent-driven loop at Imprint that audits a Linear project's goals against RFCs and dashboards, works unblocked tasks, and re-runs when goals drift.
- [Beyond AI Coding Agents: How We Built Augment's Software Factory](https://www.augmentcode.com/blog/beyond-ai-coding-agents-how-we-built-augments-software-factory) - Akshay Utture, Augment Code, September 2026. Deployed agents at each SDLC bottleneck across 17,200 merged PRs, cutting median time to merge from 11.2 hours to 3.1 hours and the 14-day revert rate by 79%.
- [Inside OpenAI's agentic software factory](https://newsletter.pragmaticengineer.com/p/openai-software-factory) - Gergely Orosz, The Pragmatic Engineer, September 2026. Based on interviews with OpenAI engineering leaders, describes Codex-driven code generation and review, a "Perf Factory" for performance regressions, and "Sevbot" incident response handling a 10x rise in pull requests.
- [WarpBench: How we reduced our cost-per-PR 75%](https://warp.dev/factories/benchmarks/warpbench) - Zach Lloyd, Warp, September 2026. Built an internal benchmark from Warp's own tasks to compare factory configurations; switching the default model cut cost per completed PR from about $80 to $30 with no drop in merge rate.
- [What we learned at the Background Agents summit](https://ona.com/stories/background-agents-summit) - Siddhant Khare and Benjamin Stark, Ona, May 2026. Recap of 13 sessions (Stripe, Uber, Monzo, and others) finding that teams arrived separately at five shared primitives: sandboxes, context, triggers, fleet orchestration, and governance.
- [Owning the software factory](https://madewithlove.com/blog/owning-the-software-factory/) - Peter Eysermans, madewithlove, October 2026. A GitHub issue runs implement, review, and fix agent sessions in sequence to produce a pull request; two earlier attempts flooded the team with unwanted PRs, and it only worked once the team owned the pipeline and encoded its own engineering standards into it.
- [Dark factory: no humans should write code, and what it taught me](https://world.hey.com/johnnybutler/dark-factory-no-humans-should-write-code-and-what-it-taught-me-3f1a06f0) - Johnny Butler, February 2026. Built a personal site as a fully spec-driven dark factory with written rules, acceptance scenarios, and CI gates, then argues a legacy Rails monolith can adopt the pattern via bounded "micro-factories" rather than a full rewrite.
- [How to keep the quality high when AI agents write your code](https://saywerk.io/blog/quality-with-coding-agents/) - Saywerk, December 2026. Five problems that green tests missed while coding agents built Saywerk, and what found each one: a look at the live app, mutation testing, an agent playing a user, a fresh review agent, and a person.
- [Two weeks, 391 pull requests, and the bot factory I shut down](https://dev.to/maximeshr/two-weeks-391-pull-requests-and-the-bot-factory-i-shut-down-3fg) - Maxime Sahroui, December 2026. Ran seven agents on his own project for eight days, merging up to 59 pull requests on the busiest day, until CI costs, token burn, and an unenforced rule made him shut the workflow down and rebuild around worktrees, draft-only PRs, and his own merges.

## Essays

### Defining the terms

- [The Five Levels: from Spicy Autocomplete to the Dark Factory](https://danshapiro.com/blog/2026/01/the-five-levels-from-spicy-autocomplete-to-the-software-factory/) - Dan Shapiro, January 2026. Coined "dark factory" for AI coding as level 5 of a five-level scale.
- [The Five Levels](https://simonwillison.net/2026/Jan/28/the-five-levels/) - Simon Willison, January 2026. Notes on Shapiro's scale.
- [How StrongDM's AI team build serious software without even looking at the code](https://simonwillison.net/2026/feb/7/software-factory/) - Simon Willison, February 2026.
- [Software Factories, Light and Dark](https://addyosmani.com/blog/software-factories/) - Addy Osmani, July 2026. Light factories keep judgment upstream; dark factories ship code nobody read and accumulate "comprehension debt."
- [Entering the AI Software Factory Era](https://launchdarkly.com/blog/entering-the-ai-software-factory-era/) - Jonathan Nolen, LaunchDarkly, July 2026. Argues code review, not code writing, is now the bottleneck, and that specification-driven development with strong runtime controls is the fix.
- [Why AI software factories won't always look like factories](https://launchdarkly.com/blog/why-ai-software-factories-wont-always-look-like-factories/) - Ramon Niebla, LaunchDarkly, September 2026. Argues legacy codebases need systems that make them workable for agents, not just task specs, and that an agent's mistakes are ownership problems for the system to fix.
- [Highlights from my conversation about agentic engineering on Lenny's Podcast](https://simonwillison.net/2026/Apr/2/lennys-podcast/) - Simon Willison, April 2026. Includes StrongDM's "nobody reads the code" policy.
- [Built by Agents, Tested by Agents, Trusted by Whom?](https://law.stanford.edu/2026/02/08/built-by-agents-tested-by-agents-trusted-by-whom/) - Stanford Law CodeX, February 2026.
- [The Dark Factory pattern](https://aipatternbook.com/dark-factory) - Encyclopedia of Agentic Coding Patterns.
- [Inside a Software Factory](https://www.oreilly.com/radar/inside-a-software-factory/) - Paul Iusztin, O'Reilly Radar, September 2026. Factories still need humans for brainstorming, planning, and final review.
- [Nobody Has Actually Built a Software Factory](https://medium.com/@NMitchem/nobody-has-actually-built-a-software-factory-77ffdc0c3efc) - Noah Mitchem, August 2026. Reviewed 21 company write-ups and argues all of them are parallel agents on the process the company already had.
- [When I see people build a software factory](https://levels.io/when-i-see-software-factory) - Pieter Levels, September 2026. Argues factories are over-engineering.
- [Can software factories actually work?](https://newsletter.posthog.com/p/software-factories) - Jina Yoon, PostHog, 2026.
- [How to build a software factory](https://executivesummary.gather.dev/p/how-to-build-a-software-factory) - Peter Bell, March 2026.
- [Building Software Factories: The Blueprint for AI-Native Delivery](https://re-cinq.com/blog/building-agent-factories) - Michael Mueller, re:cinq, March 2026. Six capabilities orgs need: orchestration, isolated environments, context and memory, security and governance, validation, and learning loops.
- [Software Factory: The End Goal of Agentic Engineering](https://www.mager.co/blog/2026-03-19-software-factory/) - Mager, March 2026.
- [The Software Factory: Why Your Team Will Never Work the Same Again](https://alexop.dev/posts/the-software-factory/) - Alexander Opalic, March 2026.
- [The Agentic Software Factory](https://www.bcgplatinion.com/insights/the-agentic-software-factory) - BCG Platinion, March 2026. The consulting view: operating model and governance matter more than tooling.
- [Agentic Software Factories: The Future Of Programming?](https://marmelab.com/blog/2026/05/22/software-factories-the-future-of-programming.html) - Marmelab, May 2026.
- [Rise of the Software Factory](https://www.terezatizkova.com/blog/rise-of-the-software-factory) - Tereza Tizkova, June 2026. Companion to her AI Engineer World's Fair talk.
- [We are now factory engineers, not product engineers](https://www.warp.dev/blog/we-are-now-factory-engineers-not-product-engineers) - Zach Lloyd, Warp, June 2026. Argues the engineer's job is shifting from writing code to building and operating a cloud software factory.
- [Reflections on the Software Dark Factory Q&A](https://commoncog.com/reflections-on-the-software-dark-factory-q-a/) - Cedric Chin, Commoncog, June 2026. Applies Gary Klein's sensemaking theory to a demo by two former StrongDM engineers, holding the "dark factory" frame without yet accepting that quality software can ship without anyone reading the code.
- [Most companies think they're building a software factory. They're actually just shipping bugs faster.](https://venturebeat.com/orchestration/most-companies-think-theyre-building-a-software-factory-theyre-actually-just-shipping-bugs-faster) - Benjamin Rogojan, VentureBeat, June 2026. Argues a real software factory needs traceability, guardrails, and quality control built into every stage, not just faster output, drawing a parallel to Toyota's quality practices.
- [How to see in the dark factory](https://devinterrupted.substack.com/p/how-to-see-in-the-dark-factory-launchdarklys) - Andrew Zigler with LaunchDarkly CTO Cameron Etezadi, Dev Interrupted, July 2026.
- [The Agentic Software Factory, Explained](https://www.truefoundry.com/blog/software-factory-agentic-enterprise-guide) - Boyu Wang, TrueFoundry, August 2026. Infrastructure, credentials, observability, and cost controls matter as much as agent capability.
- [How Uber built an AI software factory for agentic coding](https://newsletter.port.io/p/how-uber-built-a-software-factory) - Zohar Einy, Autonomous Engineering, August 2026. Synthesizes an Uber conference talk into a six-component breakdown of its factory architecture.
- [The dark factory is real, most developers are getting slower, and your org chart is the bottleneck](https://natesnewsletter.substack.com/p/the-5-level-framework-that-explains) - Nate's Newsletter, February 2026.
- [The Factory Model: How Coding Agents Changed Software Engineering](https://addyosmani.com/blog/factory-model/) - Addy Osmani, February 2026. Managing a fleet of coding agents depends more on spec quality, architectural understanding, and verification than on typing speed.
- [Why Software Factories Fail](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/wsff.md) - Dex Horthy, HumanLayer, July 2026. Argues no amount of harness engineering makes lights-off factories work, because training rewards passing tests and never penalises lost maintainability.
- [Your Software Factory Is Not a Factory](https://sawinyh.com/blog/software-factory-is-not-a-factory) - Nick Sawinyh, August 2026. Traces the term to 1960s GE and Japanese software factories and argues today's agent pipelines are mostly rejection gates, not throughput machines.
- [dark factory](https://www.nibzard.com/dark-factory) - Nikola Balić, July 2026. Argues that slow teams are usually limited by unclear goals and decision ownership, not coding capacity, so agent fleets risk industrializing poor judgment rather than fixing it.
- [Everyone building a software factory wants the same proof](https://devinterrupted.substack.com/p/everyone-building-a-software-factory) - Andrew Zigler and Ben Lloyd Pearson, Dev Interrupted, August 2026. Interviews leaders at HumanLayer, Warp, AWS, and Asana and finds factories show throughput numbers but no evidence yet of long-term maintainability or ROI.
- [The engineer's guide to building a software factory](https://leaddev.com/software-quality/the-engineers-guide-to-building-a-software-factory) - Chris Kelly, LeadDev, September 2026. Describes three factory "production lines" (PR to merge, ticket to PR, alert to resolution), with a case study of 728 PRs in two weeks.
- [Software Engineering Is Becoming Factory Engineering](https://www.warp.dev/blog/factory-engineering-software-factories) - Ben Holmes, Warp, November 2026. Argues the job is shifting from writing code to designing the system of agents that does the work, tracked by cost and quality metrics.
- [The Agentic Software Factory Hierarchy of Needs](https://www.oreilly.com/radar/the-agentic-software-factory-hierarchy-of-needs/) - Hugo Bowne-Anderson and Eleanor Berger, O'Reilly Radar, October 2026. Describes four layers a factory needs to delegate work safely: agent harness, personalized context and permissions, automation, and continual learning, with specification and verification running through all of them.
- [Lights-On vs. Dark Software Factories](https://understandingdata.com/posts/lights-on-vs-dark-software-factories/) - James Phoenix, 2026. Argues "dark factory" is a claim about the strength of your verification oracle, not your agent, so autonomy should be earned one category of change at a time rather than declared company-wide.
- [Personal software factories are a waste of time](https://www.peterp.me/articles/personal-software-factories-are-a-waste-of-time/) - Peter Piekarczyk, October 2026. Argues engineers should stop building elaborate personal systems to direct agents and just direct an agent to build the thing, reserving a real factory for work a team ships.
- [Building a software factory is a great way to procrastinate](https://flaviocopes.com/software-factory-trap/) - Flavio Copes, December 2026. Argues an elaborate agent workflow can be a way to avoid the riskier work of shipping a product, and warns against copying someone else's full setup instead of adding rules only once repetition shows a real need.
- [What is a software factory?](https://newsletter.pragmaticengineer.com/p/what-is-a-software-factory) - Gergely Orosz, The Pragmatic Engineer, December 2026. Traces the term to 1970s attempts at Hitachi and SDC and argues most of today's "software factories" are better developer tooling, not fully autonomous systems.
- [The software engineering factory](https://fragileequilibrium.substack.com/p/the-software-engineering-factory) - Brandon Carl, Fragile Equilibrium, April 2026. Argues dark factories are a direction of travel rather than a finished system: firms running partial versions still lack continuous adversarial validation, machine-readable context, and real orchestration, and autonomy will arrive in stages.

### Gas Town and Beads

- [Welcome to Gas Town](https://steve-yegge.medium.com/welcome-to-gas-town-4f25ee16dd04) - Steve Yegge, January 2026.
- [Gas Town: from Clown Show to v1.0](https://steve-yegge.medium.com/gas-town-from-clown-show-to-v1-0-c239d9a407ec) - Steve Yegge, 2026.
- [Welcome to the Wasteland: A Thousand Gas Towns](https://steve-yegge.medium.com/welcome-to-the-wasteland-a-thousand-gas-towns-a5eb9bc8dc1f) - Steve Yegge, 2026.
- [The Future of Coding Agents](https://steve-yegge.medium.com/the-future-of-coding-agents-e9451a84207c) - Steve Yegge, January 2026.
- [Introducing Beads: A coding agent memory system](https://steve-yegge.medium.com/introducing-beads-a-coding-agent-memory-system-637d7d92514a) - Steve Yegge, 2025.
- [The Death of the Stubborn Developer](https://steve-yegge.medium.com/the-death-of-the-stubborn-developer-b5e8f78d326b) - Steve Yegge, December 2024.
- [A Day in Gas Town](https://www.dolthub.com/blog/2026-01-15-a-day-in-gas-town/) - DoltHub, January 2026.
- [Gas Town's Agent Patterns, Design Bottlenecks, and Vibecoding at Scale](https://maggieappleton.com/gastown) - Maggie Appleton, 2026.
- [Fences, not Sandboxes](https://yegge.ai/essays/fences-not-sandboxes/) - Steve Yegge, August 2026. Describes Wheelhouse, a software factory built to develop his game Wyvern, that grew its own constitutional governance in place of technical sandboxes.
- [Welcome to Gas City](https://steve-yegge.medium.com/welcome-to-gas-city-57f564bb3607) - Steve Yegge, April 2026. Announces Gas City v1.0, Gas Town rewritten from scratch as an SDK of composable packs for building your own dark factories.

### Loops and harnesses

- [Ralph Wiggum as a "software engineer"](https://ghuntley.com/ralph/) - Geoffrey Huntley, July 2025. The post that named the loop.
- [everything is a ralph loop](https://ghuntley.com/loop/) - Geoffrey Huntley, January 2026.
- [don't waste your back pressure](https://ghuntley.com/pressure/) - Geoffrey Huntley.
- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) - Anthropic, November 2025.
- [Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps) - Anthropic, March 2026.
- [Scaling Managed Agents: decoupling the brain from the hands](https://www.anthropic.com/engineering/managed-agents) - Anthropic, 2026.
- [How Anthropic teams use Claude Code](https://claude.com/blog/how-anthropic-teams-use-claude-code) - Anthropic, July 2025.
- [An open-source spec for Codex orchestration: Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/) - OpenAI, 2026.
- [Agent Harness Engineering](https://addyosmani.com/blog/agent-harness-engineering/) - Addy Osmani, April 2026.
- [Designing Software for Software Factories](https://blog.sshh.io/p/designing-software-for-software-factories) - Shrivu Shankar, June 2026. Argues the real engineering effort belongs in markdown contracts and tiered test harnesses, not the features themselves, so failures feed back into better specs and prompts.
- [Long-running Agents](https://addyosmani.com/blog/long-running-agents/) - Addy Osmani.
- [Practical Loop Engineering](https://addyo.substack.com/p/practical-loop-engineering) - Addy Osmani, August 2026.
- [Factory 2.0: From coding agents to software factories](https://factory.ai/news/software-factory) - Factory.ai, 2026.
- [Software factories are a workflow, not a product](https://nx.dev/blog/software-factory-workflow-not-product) - Victor Savkin, Nx, August 2026. Argues factories work as custom workflows glued from existing tools rather than as bought products.
- [Engineering a Context-Driven Software Factory](https://tessl.io/blog/engineering-a-context-driven-software-factory) - Patrick Debois, Tessl, October 2026. Argues agents need explicit boundaries, evidence-checked work, and guards against bad context compounding before they can safely handle judgment calls a fixed workflow can't cover.
- [Don't fear the Dark Factory](https://mattwynne.net/dont-fear-the-dark-factory) - Matt Wynne, Mechanical Orchard, May 2026. First-hand account of running a validation-harness loop unattended, arguing the pattern suits repetitive work with clear pass/fail checks rather than feature building.
- [The Software Dark Factory: modernizing legacy systems with no humans in the loop](https://www.mechanical-orchard.com/insights/the-software-dark-factory-modernizing-legacy-systems-with-no-humans-in-the-loop) - Roberto Ostinelli, Mechanical Orchard, July 2026. Describes a pipeline where a "seed" drawn from a legacy system's behavior and a verification "harness" let agents compare old and new outputs on the same inputs, with checkpointing and fault recovery.
- [Coding Agents Are a Software Factory Problem](https://www.dewanahmed.com/coding-agents-software-factory/) - Dewan Ahmed, Field Notes from an Agent Builder, November 2026. Argues a slow or failing agent session is usually caused by its environment, not the model, and recommends preflight checks, a runnable AGENTS.md, small tools that return compact facts, credential isolation, enforced budgets, and review as the real gate.

### Working with parallel agents

- [Embracing the parallel coding agent lifestyle](https://simonwillison.net/2025/Oct/5/parallel-coding-agents/) - Simon Willison, October 2025.
- [New trend: programming by kicking off parallel AI agents](https://blog.pragmaticengineer.com/new-trend-programming-by-kicking-off-parallel-ai-agents/) - Gergely Orosz, October 2025.
- [The future of agentic coding: conductors to orchestrators](https://addyosmani.com/blog/future-agentic-coding/) - Addy Osmani, January 2026. Distinguishes single-agent "conductors" from parallel, asynchronous "orchestrators," and argues the engineer's job is shifting toward managing fleets of agents.
- [The Code Agent Orchestra](https://addyosmani.com/blog/code-agent-orchestra/) - Addy Osmani, March 2026. Argues verification, not code generation, is now the bottleneck when coordinating teams of agents, and covers subagents, Agent Teams, and a shared AGENTS.md file as coordination patterns.
- [Mitchell Hashimoto's new way of writing code](https://newsletter.pragmaticengineer.com/p/mitchell-hashimoto) - Gergely Orosz, February 2026.
- [My AI Adoption Journey](https://mitchellh.com/writing/my-ai-adoption-journey) - Mitchell Hashimoto, February 2026.
- [Just Talk To It: the no-bs way of agentic engineering](https://steipete.me/posts/just-talk-to-it) - Peter Steinberger, October 2025.
- [Compound Engineering: How Every Codes With Agents](https://every.to/source-code/compound-engineering-how-every-codes-with-agents) - Dan Shipper and Kieran Klaassen, December 2025.
- [Compound Engineering Gets an Upgrade](https://every.to/guides/compound-engineering-gets-an-upgrade) - Kieran Klaassen, 2026.
- [Agentic Coding Recommendations](https://lucumr.pocoo.org/2025/6/12/agentic-coding/) - Armin Ronacher, June 2025.
- [Agentic Coding Things That Didn't Work](https://lucumr.pocoo.org/2025/7/30/things-that-didnt-work/) - Armin Ronacher, July 2025.
- [Agent Design Is Still Hard](https://lucumr.pocoo.org/2025/11/21/agents-are-hard/) - Armin Ronacher, November 2025.
- [A Year Of Vibes](https://lucumr.pocoo.org/2025/12/22/a-year-of-vibes/) - Armin Ronacher, December 2025.
- [How to Build an Agent](https://ampcode.com/notes/how-to-build-an-agent) - Thorsten Ball, April 2025.

## Talks and podcasts

- [Gas Town, Beads, and the Rise of Agentic Development with Steve Yegge](https://softwareengineeringdaily.com/podcasts/gas-town-beads-and-the-rise-of-agentic-development-with-steve-yegge/) - Software Engineering Daily.
- [The Limits of Lights-Out Coding with Dexter Horthy](https://www.heavybit.com/library/podcasts/high-leverage/ep-12-the-limits-of-lights-out-coding-with-dexter-horthy) - Heavybit High Leverage, episode 12.
- [The Software Factory: Dex Horthy on Shipping Fast Without AI Slop](https://mastra.ai/podcasts/the-software-factory-dex-horthy-on-shipping-fast-without-ai-slop) - Mastra.
- [Mastra Factory overview](https://youtu.be/iMA-Xkhj7fU) - Mastra, 2026.
- [How Mastra turned its issue backlog into a software factory](https://workos.com/blog/agent-night-mastra-software-factory-demo-recap) - Abhi Aiyer at WorkOS Agent Night, recap by Zack Proser, August 2026.
- [Factory.ai: The A-SWE Droid Army](https://www.latent.space/p/factory) - Latent Space.
- [Notion's Token Town: 5 Rebuilds, 100+ Tools, MCP vs CLIs and the Software Factory Future](https://www.latent.space/p/notion) - Latent Space, with Simon Last and Sarah Sachs.
- [An AI state of the union: dark factories are coming](https://www.lennysnewsletter.com/p/an-ai-state-of-the-union) - Lenny's Newsletter, with Simon Willison.
- [Head of Claude Code: What happens after coding is solved](https://www.lennysnewsletter.com/p/head-of-claude-code-what-happens) - Lenny's Podcast, with Boris Cherny.
- [Building Claude Code with Boris Cherny](https://newsletter.pragmaticengineer.com/p/building-claude-code-with-boris-cherny) - The Pragmatic Engineer, March 2026.
- [Simon Willison: Engineering practices that make coding agents work](https://www.youtube.com/watch?v=owmJyKVu5f8) - The Pragmatic Summit.
- [The Era of Compound Engineering](https://www.youtube.com/watch?v=_ehJyfHg1Vk) - Kieran Klaassen, AI Engineer.
- [Code with Claude 2026 opening keynote](https://www.youtube.com/watch?v=GMIWm5y90xA) - Anthropic, May 2026.
- [Building your own software factory](https://ai.engineer/talks/building-your-own-software-factory) - Eric Zakariasson, Cursor, AI Engineer Europe 2026. Covers agent-first workflows, guardrails, and verifiable outputs using Dan Shapiro's autonomy framework.
- [The Missing Primitive for Agent Swarms](https://ai.engineer/talks/5Sui_OnSRlY-missing-primitive-agent-swarms) - Lou Bichard, Ona, AI Engineer Europe 2026. Argues software factories need a coordination layer of state machines, gates, and a CLI so agents preserve context and advance only after checks pass.
- [WF2026: Software Factories and Keynotes](https://www.youtube.com/watch?v=htM02KMNZnk) - AI Engineer World's Fair 2026 recording of the Software Factories track, including Jason Liu of OpenAI on getting the most out of Codex and Tereza Tizkova's "Rise of the Software Factory."
- [How Forward Deployed Engineering is done at Factory](https://ai.engineer/talks/how-forward-deployed-engineering-is-done-at-factory) - Eno Reyes, Factory, AI Engineer World's Fair 2026. How forward-deployed engineers turn customer workflows into product features, with deterministic validation as the foundation for autonomous development.
- [Shopify's AI Phase Transition](https://www.latent.space/p/shopify) - Latent Space with Shopify CTO Mikhail Parakhin, April 2026.
- [Warp CEO Zach Lloyd on why software factories are the next phase of coding](https://www.latent.space/p/software-factories) - Richard MacManus, Latent Space, July 2026.
- [How Stripe built minions, AI coding agents that ship 1,300 PRs weekly from Slack reactions](https://podcasts.apple.com/us/podcast/how-stripe-built-minions-ai-coding-agents-that-ship/id1809663079?i=1000757255000) - How I AI podcast with Steve Kaliski, March 2026.
- [This solo builder runs 24/7 local AI on his own hardware](https://www.lennysnewsletter.com/p/this-solo-builder-runs-247-local) - Claire Vo interviews Alex Finn, How I AI podcast, July 2026. A personal Claude Code factory, idea to Slack-approved merge, running continuously on his own hardware.
- [The Future of Software Development: Embracing AI and Quality](https://verygood.ventures/podcasts/chris-sells-ai-and-software-quality/) - Jorge Coca interviews Chris Sells of Gas City, Very Good Engineering podcast, July 2026. Running about 100 agents across 23 repos, and why engineering standards need to be written down for agents to follow.
- [Building the AI Software Factory: Quality and DX with Amir Rustamzadeh](https://www.qodo.ai/podcasts/building-the-ai-software-factory-quality-and-dx-with-amir-rustamzadeh/) - The Agentic Review, Qodo, August 2026. Breaking the SDLC into repeatable, governed phases with strict entry and exit gates for long-horizon agentic tasks.
- [Software Factory Design Patterns](https://boundaryml.com/podcast/2026-08-25-software-factory-design-patterns) - Vaibhav Gupta and Dex Horthy, "ai that works" podcast, August 2026. A four-layer software-factory architecture (compute, dev environment, harness, orchestration) and buy-vs-build tradeoffs.
- [Software Factories: Hands on with Real Builders](https://boundaryml.com/podcast/2026-09-08-hands-on-software-factories) - Vaibhav Gupta and Dex Horthy, "ai that works" podcast, September 2026. Practitioners share real background-agent factories they have built.
- [Software Factory for Agent Tools](https://boundaryml.com/podcast/2026-06-23-software-factory-for-agent-tools) - Vaibhav Gupta and Dhilan, "ai that works" podcast, June 2026. A nightly agent loop tests new BAML language features, files tickets on failures, and opens pull requests.
- [Software Factory Debate](https://boundaryml.com/podcast/2026-10-20-software-factory-debate) - Vaibhav Gupta moderates a debate between Dex Horthy and Warp CTO Zach Lloyd, "ai that works" podcast, October 2026.
- [How Warp ships 2,000 PRs a month with AI factories](https://www.lennysnewsletter.com/p/how-warp-ships-2000-prs-a-month-with) - Lenny's Podcast, with Zach Lloyd, September 2026. Warp's "Wilson" factory turns Slack, Linear, and GitHub requests into tested PRs, scored by an LLM judge that surfaces failure modes and improves the system over time.
- [Harness Engineering is not Enough: Why Software Factories Fail](https://www.youtube.com/watch?v=Ib5GBkD555M) - Dex Horthy, AI Engineer World's Fair, July 2026. Argues lights-off factories fail because models cannot yet judge codebase maintainability, and recommends heavier upfront planning with humans still reading the code.
- [Why software factories fail without humans](https://linearb.io/dev-interrupted/podcast/why-software-factories-fail-humanlayer-warp-linearb) - Dev Interrupted roundtable with Dex Horthy, Aloke Desai, and Dan Lines, September 2026. Covers who owns PRs, measuring cost per effective merged PR and rework, and incident response as the last frontier.
- [The rise of software factories, the fall of first drafts, and the hidden tax holding back your agents](https://linearb.io/dev-interrupted/podcast/dark-software-factories-orchestrators-tax-agentic-compute) - Ben Lloyd Pearson and Andrew Zigler, Dev Interrupted, July 2026. Sets the view that only 20-30% of issues can be automated against the case for maintainability and the orchestrator's "context pollution" tax.
- [Inside the Dark Factory: AI That Ships Code Solo](https://tessl.io/podcast/116) - Rob Willoughby, The AI Native Dev, July 2026. Tessl's own AI engineering lead describes how its internal Dark Factory ships code through entire weekends and how the team built enough trust to let it run unattended.
- [Every Repo Is a Software Factory Now](https://tessl.io/podcast/119) - Don Syme, The AI Native Dev, August 2026. Covers continuous AI and GitHub Agentic Workflows: bounded context, quality gates before human review, and cost control.
- [850 PRs a Week: How Tessl Runs a Software Factory](https://tessl.io/podcast/121) - Dru Knox, The AI Native Dev, September 2026. Tessl's factory peaked at 850 PRs in one week with 85-90% handled end to end by agents, and the changes that mattered most were not the speed gains the team expected.
- [Inside Steve Yegge's Software Factory](https://re-cinq.com/podcast/steve-yegge-software-factory) - Benedikt Stemmildt interviews Steve Yegge, re:cinq's Rethink Engineering podcast, September 2026. Running a 50-agent factory and cutting 40% of it after its agents stalled.
- [The battle to replace GitHub: building assembly lines for software, and why no one finishes projects anymore](https://linearb.io/dev-interrupted/podcast/github-outages-software-factories-agentic-assembly-lines) - Ben Lloyd Pearson and Andrew Zigler, Dev Interrupted, August 2026. Argues agentic PRs now pile up faster than review can clear them, and previews a roundtable on measuring whether a software factory actually works.
- [1049: WTF is a Software Factory?](https://syntax.fm/show/1049) - Wes Bos and Scott Tolinski with guest Adam Jacob of Swamp Club, Syntax, October 2026. Covers what makes a software factory, black-box testing, domain-driven design, and adversarial accessibility review as ways to build trust in AI-generated code.
- [Agentic SDLC at Uber: Building Blocks for Uber's Software Factory](https://ai.engineer/talks/agentic-sdlc-at-uber-building-blocks-for-uber-s-software-factory) - Uday Kiran Medisetty and Adam Huda, AI Engineer World's Fair 2026.
- [Are Software Factories the Future of AI Development?](https://www.spreaker.com/episode/s1e5-are-software-factories-the-future-of-ai-development-juri-strumpflohner--75319866) - Juri Strumpflohner on The AI Dev Craft Show, September 2026.
- [Factory's Matan Grinberg: The Coming "Dark Factory" Where Software Builds Itself](https://sequoiacap.com/podcast/factorys-matan-grinberg-the-coming-dark-factory-where-software-builds-itself) - Training Data, Sequoia Capital, November 2026.
- [Factory's Matan Grinberg and Eno Reyes Unleash the Droids on Software Development](https://sequoiacap.com/podcast/training-data-factory) - Training Data, Sequoia Capital, November 2026.

## Books

- [Vibe Coding: Building Production-Grade Software With GenAI, Chat, Agents, and Beyond](https://itrevolution.com/product/vibe-coding-book/) - Gene Kim and Steve Yegge, IT Revolution, October 2025.

## Benchmarks

How to measure whether a factory works.

- [SWE-bench](https://www.swebench.com) - Real GitHub issue resolution. The Verified subset is human-checked.
- [SWE-bench Pro](https://arxiv.org/abs/2509.16941) - Long-horizon software engineering tasks.
- [SWE-Marathon](https://arxiv.org/abs/2606.07682) - Can agents complete ultra-long-horizon software work?
- [Terminal-Bench](https://www.tbench.ai) - Agent tasks in a real terminal.
- [Long-Horizon Terminal-Bench](https://arxiv.org/abs/2607.08964) - The strongest model scores 15.2% at the strict threshold.
- [METR time horizons](https://metr.org/time-horizons/) - The length of task an agent can complete at 50% success, doubling roughly every seven months. See [the original paper](https://arxiv.org/abs/2503.14499).
- [Aider polyglot benchmark](https://github.com/Aider-AI/polyglot-benchmark) - 225 Exercism problems across six languages. `⚠️ unmaintained`
- [(When) Should a Software Factory be Lights-off? Benchmarking Code Review Agents on Bug Detection](https://arxiv.org/abs/2610.13668) - Yang, He, Cheng, Butler, Murphy-Hill, Badea, Bird, October 2026. CRBugBench: open-source and proprietary bug-tagged PR review tasks testing whether AI review agents can safely gate a lights-off factory.
- [The Agent Sandbox Taxonomy](https://github.com/kajogo777/the-agent-sandbox-taxonomy) - Open taxonomy and scoring framework that rates 27 agent sandboxes, including several used to isolate coding agents, across seven defense layers and seven threat categories. `⚠️ unmaintained`

## Related lists

- [awesome-agent-orchestrators](https://github.com/andyrewlee/awesome-agent-orchestrators) - Orchestrators and session managers for coding agents.
- [awesome-cli-coding-agents](https://github.com/bradAGI/awesome-cli-coding-agents) - Terminal-native coding agents and harnesses.
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) - Skills, agents, plugins, and tooling for Claude Code.
- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) - Harness patterns, evals, memory, permissions, and orchestration.
- [awesome-multi-agent-ides](https://github.com/Ghosts/awesome-multi-agent-ides) - IDEs and workspaces for running several coding agents at once.
- [awesome-ralph](https://github.com/snwfdhmp/awesome-ralph) - Everything about the Ralph loop.
- [awesome-ai-agents](https://github.com/e2b-dev/awesome-ai-agents) - Autonomous agents in general.
- [awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) - MCP servers.
- [awesome-vibe-coding](https://github.com/filipecalegario/awesome-vibe-coding) - Vibe coding references. `⚠️ unmaintained`

## Contributing

Contributions welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The short version: a project belongs here if it runs, orchestrates, loops, or feeds AI coding agents. A single agent or a prompt collection does not.

## License

[CC0 1.0](LICENSE). Public domain.
