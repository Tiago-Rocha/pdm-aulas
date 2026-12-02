/* Practice Sets I a VI do "Claude Certified Developer Foundations Practice", de Anas Riad,
   artefacto público em https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8
   Em inglês. Opções reescritas para terem tamanhos parecidos (no original a certa era muitas vezes a mais longa). Não é material oficial da Anthropic.
   d: domínio, q: pergunta, o: opções, a: índices das certas (sempre as primeiras), w: porquê. */
window.PDM_QUIZ_SETS = [
{
"name": "Practice Set I",
"qs": [
{
"d": "LLM Fundamentals",
"q": "Two runs of the same prompt at temperature 0 return slightly different wording. Which explanation is correct?",
"o": [
"Sampling can still vary output; temperature 0 favours likely tokens but does not ensure identical output",
"Wording cannot differ at temperature 0, so one call used another model version or a cached reply silently",
"Streaming was left switched on for one of the two calls and altered the generated wording slightly in places",
"The two calls were given different context window sizes and that changed the wording slightly"
],
"a": [
0
],
"w": "Even at temperature 0, determinism is not guaranteed. The long option asserts a false impossibility; streaming and window size do not explain wording variation."
},
{
"d": "Prompt Engineering",
"q": "Which TWO statements about prompting modes are accurate? (Pick 2)",
"o": [
"Single-shot gives the model exactly one worked example to imitate",
"Multi-shot examples guide the output on that call, at extra token cost",
"Zero-shot outperforms few-shot once the task is well-specified",
"Multi-shot examples fine-tune the model and later calls need none"
],
"a": [
0,
1
],
"w": "Single-shot is one example; multi-shot adds several to shape output per call at token cost. Examples do not fine-tune the model, and zero-shot is not universally superior once specified."
},
{
"d": "API Mechanics",
"q": "A multi-turn session grows until a request exceeds the window mid-generation. What happens?",
"o": [
"The output is truncated and the response carries a context-window-exceeded stop reason",
"The request is accepted and the model quietly drops earlier turns it judges least relevant",
"The window expands automatically for that call and generation completes as normal",
"The call returns a 200 response with empty content and no stop reason attached to explain it"
],
"a": [
0
],
"w": "Overflowing mid-generation yields truncated output with a model_context_window_exceeded stop reason. The window is fixed: it neither silently drops turns nor expands."
},
{
"d": "Model Selection",
"q": "You have many trivial calls and occasional hard ones, and want to pay for deep reasoning only when it helps. Which fits?",
"o": [
"Adaptive thinking, with effort scaled to the difficulty of each task",
"Extended thinking pinned to maximum effort on each call, to protect the hard ones",
"Fast mode switched on for the whole workload to trade depth for speed",
"A larger model tier for the whole workload to buy more capability"
],
"a": [
0
],
"w": "Adaptive thinking spends reasoning effort only where it changes the answer. Always-max overpays on trivial calls, fast-mode-everywhere underserves the hard ones, and a bigger tier does not target the mix."
},
{
"d": "Cost & Tokens",
"q": "A large, stable system prompt is sent on every call in a high-volume app. What does prompt caching do, and what is its limit?",
"o": [
"It reuses the stable prefix at reduced cost but the cache expires and only the unchanged prefix benefits",
"It makes later calls free once the first call has filled the cache, whatever changes in the prompt at all times",
"It lowers the cost of output tokens by compressing the replies to repeated prompts in the app",
"It works with the Message Batches API only, where prompts are grouped and processed offline"
],
"a": [
0
],
"w": "Caching cuts the cost of re-sending an unchanged prefix, but caches expire and only the stable portion is cached. It does not make calls free, target output tokens, or require batch."
},
{
"d": "Prompt Engineering",
"q": "Match each prompt failure to the missing technique. Which TWO pairings are correct? (Pick 2)",
"o": [
"Output in the wrong shape: add an output constraint",
"Drift across turns: tighten the system prompt",
"Hallucinated structure: raise the sampling temperature",
"Wrong shape: add more few-shot examples of reasoning"
],
"a": [
0,
1
],
"w": "Wrong shape signals a missing output constraint; drift signals an underspecified system prompt. A hallucinated structure needs few-shot examples (not temperature), and shape is not fixed by reasoning examples."
},
{
"d": "Output Handling",
"q": "Prompt-only formatting keeps failing on untested inputs that break your parser. Best next step?",
"o": [
"Constrain output in the API: JSON schema for the response and strict tool use for arguments",
"Expand the prompt with a long list of formatting rules and examples, then retry the parse failures until they pass",
"Lower the temperature to 0 and trust the output to match the expected format from then on in the parser",
"Switch to a bigger model tier and trust it to follow the formatting rules more closely on new inputs"
],
"a": [
0
],
"w": "Move control into the API with structured outputs and strict tool use. The long option is more of the prompt-only approach that already failed; temperature and model size do not enforce structure."
},
{
"d": "API Mechanics",
"q": "When should a streamed turn be written into conversation history?",
"o": [
"Only after message_stop has arrived for that turn",
"After the first content_block_start event arrives from the API",
"After the first text delta arrives in the stream",
"Whenever the socket closes for any reason in the connection"
],
"a": [
0
],
"w": "A stream ending is not a message completing: commit only after message_stop, discarding partial turns on interruption. Committing early risks storing a half-built turn."
},
{
"d": "Tools & MCPs",
"q": "Two tools are both described as retrieving information and Claude often calls the wrong one. Best single fix?",
"o": [
"Add to each description a clear statement of when NOT to use it for the agent",
"Give each tool a richer, strongly typed schema with distinctive parameter names",
"Delete one of the two tools and keep the other as the default choice",
"Move to a higher model tier for the agent and keep the descriptions"
],
"a": [
0
],
"w": "Claude matches on the description, so an exclusion condition resolves most wrong-tool bugs. The long option is the trap: differing input schemas do not help when descriptions overlap."
},
{
"d": "Agents & Workflows",
"q": "You're wiring an agent whose tool can irreversibly modify a customer system. Where does the human checkpoint belong?",
"o": [
"In the design, gating the irreversible action before the loop exists in code",
"After the first production write, once real traffic shows where to place it exactly",
"In the retry handler, around the failed tool calls and the retries in the loop",
"Nowhere in particular; a passing test suite in the pipeline is enough for sign-off"
],
"a": [
0
],
"w": "For irreversible actions the gate goes into the design before the loop is wired. Waiting until after the first write, or only on retry, lets the irreversible action through first."
},
{
"d": "Agents & Workflows",
"q": "Production sessions turn out short and numerous, unlike the long dev sessions, and in-context memory now fails early. Which model most likely fits?",
"o": [
"External storage that persists state across the many short sessions",
"In-context memory with a higher max_tokens, giving the history more room",
"A stateless model, with nothing carried over between sessions in production",
"Summarised in-context memory carried from one session to the next in the prompt"
],
"a": [
0
],
"w": "State must survive across many short sessions, which external storage provides. Raising max_tokens does not survive session boundaries, stateless drops needed continuity, and summarised memory is still in-context."
},
{
"d": "API Mechanics",
"q": "Before writing multimodal ingestion, you estimate image cost. Which statement is accurate?",
"o": [
"Cost scales with image size up to a tier ceiling; originals cost far more than thumbnails",
"Each image costs a flat token amount set by its file format; downscaling before upload saves very little",
"Images are billed on output tokens, based on how much text the model writes to describe them in reply",
"Describing each image in text first is cheaper than sending it; text tokens cost less than visual ones do"
],
"a": [
0
],
"w": "Image cost grows with dimensions and the ceiling differs by tier, so resolution matters a lot. Flat pricing and output-only billing are wrong, and text description is not universally cheaper."
},
{
"d": "Tools & MCPs",
"q": "You connect three MCP servers to reuse maintained tools. What must you manage?",
"o": [
"Each server's tool definitions load into context whether or not they are used, adding cost",
"Once connected, the servers take over tool routing and your own custom tools can no longer be added",
"The three servers must share one transport, and that transport has to be stdio on the machine",
"The context window grows permanently with each new connection and does not shrink"
],
"a": [
0
],
"w": "Connected servers load their definitions into context regardless of use, so connect deliberately. The long option invents a restriction that does not exist."
},
{
"d": "Model Selection",
"q": "Across a multi-turn exchange using extended thinking, what must happen to thinking blocks?",
"o": [
"They must be returned unchanged on the next turn of the conversation",
"They should be summarised before the next turn to keep the history compact",
"They should be deleted from history before the next call is made to the API",
"They should be moved into the system prompt for later turns"
],
"a": [
0
],
"w": "Thinking blocks must be returned unchanged or the next request fails. Summarising, deleting, or relocating them breaks the exchange."
},
{
"d": "Claude Code",
"q": "Configuring Claude Code for a trusted refactor that must auto-approve edits, block destructive shell commands, and never read .env.production. Which TWO settings pieces are correct? (Pick 2)",
"o": [
"allow [\"Bash(npm run:*)\"], deny [\"Bash(rm:*)\", \"Bash(git push:*)\"]",
"deny [\"Read(.env.production)\"] in the project settings file",
"defaultMode \"bypassPermissions\" so routine edits skip approval prompts",
"allow [\"Bash(*)\", \"Edit(*)\"] with no destructive-command gate"
],
"a": [
0,
1
],
"w": "Allowing safe commands while denying destructive ones gates shell execution, and denying Read(.env.production) enforces the path restriction at the settings layer. bypassPermissions removes the guard, and an unrestricted allow is the opposite of the requirement."
},
{
"d": "Security & Safety",
"q": "Your settings auto-approve edits. Mid-refactor the agent proposes editing a deployment-config file that several production services read. Where should a human gate sit for this one action?",
"o": [
"A human approves this specific change before the write runs, ahead of a hard-to-undo value reaching production",
"No extra gate for this edit; the settings already auto-approve edits, and a second check adds nothing",
"Switch to bypassPermissions and let the agent run through the whole refactor without pausing",
"A teammate reviews it after the write, in the next pull request, where the full diff is easier to judge"
],
"a": [
0
],
"w": "Auto-approving edits is fine as a default, but the worst-case high-cost action still warrants a human gate before the write. Reviewing after the fact is too late for a change that reaches production services."
},
{
"d": "Security & Safety",
"q": "A PreToolUse hook must block a disallowed read. Which TWO are true? (Pick 2)",
"o": [
"It must use PreToolUse; that event fires before the tool executes",
"Exiting with code 2 blocks the call and sends stderr text to Claude",
"PostToolUse can also block, by inspecting the result and undoing the read",
"Exiting 0 with the reason printed on stdout signals the block"
],
"a": [
0,
1
],
"w": "Only PreToolUse can block, and the hook signals a block with exit code 2 plus a reason on stderr. PostToolUse runs after the tool, so it cannot prevent the read, and exit 0 allows the call."
},
{
"d": "Tools & MCPs",
"q": "A developer wants a review-checklist Skill to load when they ask for a review in the Claude Code terminal. What must be configured?",
"o": [
"Place SKILL.md in .claude/skills with a description that matches review requests from the developer",
"Define the agent as an API resource that lists the skill and sets the managed-agents beta header",
"Send the code-execution and skills beta headers with each request to the Messages API",
"Set settingSources explicitly in the Agent SDK options for the project filesystem"
],
"a": [
0
],
"w": "In the Claude Code terminal, a Skill loads from .claude/skills when its description matches the request. The long option is the Anthropic-hosted-agent setup; the others belong to the Messages API and Agent SDK runtimes."
},
{
"d": "Tools & MCPs",
"q": "A scheduled headless job uses the Agent SDK and expects the Skill to load from the repo. What must be configured?",
"o": [
"Set settingSources explicitly to load project skills, rather than relying on a default",
"Place SKILL.md in .claude/skills and rely on the terminal default, as an interactive session does",
"Set the managed-agents beta header to run against a hosted agent that already lists the skill",
"Send the code-execution and skills beta headers with each request to use the hosted sandbox"
],
"a": [
0
],
"w": "For an Agent SDK job that must load skills from the repo, set settingSources explicitly rather than trusting a default. The terminal placement, managed-agents header, and code-execution headers belong to other runtimes."
},
{
"d": "Configuration Management",
"q": "A SKILL.md runs on the author's machine but breaks when a teammate clones the repo, because step 1 calls /Users/alexmorgan/projects/deploy-utils/validate.sh. Correct fix?",
"o": [
"Reference the script relative to CLAUDE_PROJECT_DIR to resolve wherever the repo is cloned by teammates",
"Replace it with another absolute path that points to a shared network drive for the team",
"Use a home shortcut like ~/projects/deploy-utils/validate.sh that each teammate's shell expands",
"Remove the step and describe the validation in prose, with no external script called"
],
"a": [
0
],
"w": "The defect is the absolute path to the author's home directory; referencing from CLAUDE_PROJECT_DIR resolves from the repo root anywhere. Another absolute path or a home shortcut just moves the same problem, and removing the step drops the capability."
},
{
"d": "MCP Server Development",
"q": "A security-scanning MCP server must be deployed to every developer's Claude Code installation across the org. Which transport and scope fit?",
"o": [
"HTTP + Enterprise (managed settings) deployed to the org",
"stdio + Local, installed on each machine and shared informally",
"HTTP + Project (.mcp.json), committed to one repository",
"stdio or HTTP + Local, configured by each developer by hand"
],
"a": [
0
],
"w": "An org-wide mandate for every install is an enterprise-scope, HTTP-transport deployment through managed settings. Local scopes are per-developer, and project scope covers one team's repo, not the whole organisation."
},
{
"d": "Eval & Debugging",
"q": "Which TWO success criteria are specific enough to build an eval against? (Pick 2)",
"o": [
"A two-sentence summary that lists every action item and its owner",
"A refund decision that is 'approve' or 'deny' plus a one-line reason",
"A helpful, high-quality summary of the thread that reads naturally to the team",
"A response that satisfies the user and leaves them with a positive impression"
],
"a": [
0,
1
],
"w": "Gradeable criteria state a checkable output. 'Every action item and its owner' and a constrained 'approve/deny plus reason' can be graded; 'helpful' and 'satisfies the user' are too vague to check."
},
{
"d": "Eval & Debugging",
"q": "In the failure-handling section of a design doc, what is the core task?",
"o": [
"List the errors production will throw, mark each retriable or terminal, and say what users get when recovery fails",
"Wrap each external call in an automatic retry loop that keeps trying until it succeeds, as most failures clear in a few attempts",
"Raise the request timeout on each external call, and add a longer wait between retry attempts, mainly for the slower ones in the client",
"Switch to a larger model tier for extra resilience and retry the call there when it fails in production under load at peak"
],
"a": [
0
],
"w": "Failure handling means naming each error, classifying it retriable or terminal, and stating the fallback for the user. Blind retry loops, longer timeouts, and bigger models are not an error path."
},
{
"d": "Model Selection",
"q": "When should hard cost and latency budgets be set?",
"o": [
"Before the architecture is decided, as hard constraints on the design",
"After the system is built and profiled under real traffic, using accurate numbers",
"Once the monthly costs exceed the forecast, to control the spend",
"At the first incident review after launch, using the lessons from it"
],
"a": [
0
],
"w": "Set hard budgets before architecture so you can check the design against them before writing code. Waiting until after the build, an overrun, or an incident means the budget never shaped the design."
},
{
"d": "Security & Safety",
"q": "Naming the trust boundary on paper turns least privilege into something you can…?",
"o": [
"Enforce with a hook, rather than a setting you remember to add later",
"Apply automatically, as the documented boundary restricts each tool at runtime",
"Skip entirely, if the model behaves well enough in your testing",
"Defer to the security team, to be decided at a later stage of the project"
],
"a": [
0
],
"w": "A named boundary becomes an enforceable design decision, implemented with a hook. Documentation alone enforces nothing at runtime, and least privilege cannot be skipped or wholly delegated away."
},
{
"d": "Eval & Debugging",
"q": "You must grade thousands of open-ended summaries where exact-match won't work. Sound approach?",
"o": [
"An LLM-as-judge scoring against explicit criteria, validated against a human-labelled sample",
"Trust each summary's own stated confidence and grade on that score from the model itself in the run",
"Exact-string match against a reference summary written for each item in the set by hand in advance",
"Eyeball a handful of summaries by hand and extrapolate to the rest afterwards later in the batch"
],
"a": [
0
],
"w": "Open-ended grading at scale uses an LLM judge against explicit criteria, calibrated to human labels. Self-reported confidence is unreliable, exact-match fails on free text, and a handful of samples does not generalise."
},
{
"d": "Eval & Debugging",
"q": "An agent returns a wrong answer. What most directly isolates whether the tool, the model, or the orchestration failed?",
"o": [
"A trace of the run showing each tool call and model step in order with its inputs",
"Re-reading the final answer closely to infer where the reasoning went wrong",
"Rerunning the same request a few times to see what changes between runs",
"Swapping in a bigger model tier and comparing the answers side by side"
],
"a": [
0
],
"w": "A step-by-step trace shows where the run diverged, isolating tool versus model versus orchestration. Re-reading, rerunning, and model swaps are guesses that do not localise the fault."
},
{
"d": "Security & Safety",
"q": "An MCP connection trace shows 401 on both the first attempt and the retry, with the credential read as a plaintext value from a file at a known path. Correct fix?",
"o": [
"Rotate the rejected key, and move the credential out of the file into a runtime environment variable",
"Rotate the key and write the new value back into the same credentials file for the service",
"Switch this service from API-key auth to OAuth, avoiding a long-lived secret and the 401 error",
"Add retries with exponential backoff and wait for any transient rate limit to clear on the service"
],
"a": [
0
],
"w": "Two problems are stacked: a rejected key and an insecurely stored one, so both must be fixed. Rotating back into the same file leaves the storage defect, OAuth does not match a service-account identity, and backoff does not fix a rejected key."
},
{
"d": "Applications & Integration",
"q": "A regulated client requires that data never leave their existing cloud. How should this drive platform choice?",
"o": [
"Run on the provider (Bedrock or Vertex) that keeps data inside the client's cloud and compliance boundary",
"Default to the first-party API, which is cheapest and gets new models first, then layer network controls on top",
"Local self-hosting is the sole route that can meet the client's compliance rules in full throughout the engagement",
"Pick whichever platform has the newest model available at the time of launch to the team"
],
"a": [
0
],
"w": "When data residency governs, choose the platform that keeps data in the client's cloud and compliance boundary. Cost, model recency, and an assumption that only local hosting is compliant all miss the constraint."
},
{
"d": "Configuration Management",
"q": "Preparing a build for reuse and safe deployment. Which TWO practices matter most? (Pick 2)",
"o": [
"Pin the model version in production so changes happen on your schedule",
"Version your prompts so a change can be attributed and rolled back",
"Auto-deploy each newest model as soon as it ships to stay current",
"Keep prompts inline and unversioned to reduce overhead in the codebase"
],
"a": [
0,
1
],
"w": "Pinning the model and versioning prompts make changes deliberate, attributable, and reversible. Auto-upgrading and unversioned inline prompts remove exactly the control that reuse and rollback depend on."
}
]
},
{
"name": "Practice Set II",
"qs": [
{
"d": "LLM Fundamentals",
"q": "A regression test flakes because it compares the model's output to a fixed expected string. Best fix?",
"o": [
"Assert on the structure or key facts of the output instead of comparing it to a fixed string each run",
"Pin temperature to 0 and keep the exact-string assertion in the test as written",
"Wrap the test in an automatic retry until one run matches the expected string in CI",
"Move the test to the largest model tier, whose output is more stable over time"
],
"a": [
0
],
"w": "Generation is non-deterministic, so grade on structure or key facts, not an exact string. Temperature 0 reduces variation but does not guarantee identical bytes, and retrying or upsizing does not make the assertion valid."
},
{
"d": "API Mechanics",
"q": "Which TWO of these consume the context budget as a conversation grows? (Pick 2)",
"o": [
"Accumulated tool results so far",
"Prior turns kept in history",
"The model's total parameter count",
"The configured temperature value"
],
"a": [
0,
1
],
"w": "History and tool outputs both accumulate in the window and spend the fixed budget. Parameter count and temperature are model settings, not context the window holds."
},
{
"d": "Model Selection",
"q": "A workload is simple and latency-sensitive and does not need step-by-step reasoning. Which setting fits?",
"o": [
"Skip extended thinking by default and enable it only where a reasoning pass changes the answer",
"Turn on maximum-effort extended thinking for the simple answers too, for extra reliability",
"Route the workload to the largest model tier and keep it there for good in production",
"Pin adaptive thinking to its highest effort for the endpoint in production"
],
"a": [
0
],
"w": "Reasoning effort should be spent only where it changes the answer. Maxing thinking or the model tier on simple, latency-sensitive work just adds cost and latency."
},
{
"d": "Cost & Tokens",
"q": "In a long agent session the same instruction prefix is re-sent every turn. What reduces the repeated input cost?",
"o": [
"Cache checkpoints on the stable prefix that is re-sent each turn",
"Lowering max_tokens each turn to get shorter responses in the agent",
"Switching the session to batch mode for the remaining turns",
"Adding more few-shot examples to the prefix for the agent"
],
"a": [
0
],
"w": "Cache checkpoints let the unchanged prefix be reused at reduced cost. max_tokens caps output not input, batch does not suit a live session, and more examples add tokens."
},
{
"d": "Prompt Engineering",
"q": "Over a long conversation the model's output format slowly drifts from what you asked. Which technique addresses this failure type?",
"o": [
"Complete and tighten the system prompt to state the format rule durably",
"Add three few-shot examples of the desired reasoning steps to each user message",
"Raise the temperature a little and let the model recover the format over the turns",
"Switch to a different model partway through the conversation and hope the format holds"
],
"a": [
0
],
"w": "Drift across turns points to an underspecified system prompt, so fix it there. Piling reasoning examples into every user turn is costly and off-target, and temperature or model swaps do not address drift."
},
{
"d": "Prompt Engineering",
"q": "User-submitted text is concatenated straight into your prompt template and sometimes overrides your instructions. Which TWO help at the prompt layer? (Pick 2)",
"o": [
"Delimit the user text with tags and label it clearly as data",
"Keep trusted instructions in the system prompt, not the user turn",
"Ask users politely not to include instructions in their text",
"Truncate user input to a fixed short length to limit injection room"
],
"a": [
0,
1
],
"w": "Delimiting user input as data and separating trusted instructions into the system prompt both blunt injection. A polite request is unenforceable, and blanket truncation mangles legitimate input."
},
{
"d": "Prompt Engineering",
"q": "Where do durable role and safety rules hold most reliably against later user turns?",
"o": [
"The system prompt, set up at the start of the conversation for the session",
"Repeated verbatim inside each assistant response as a reminder",
"The final user message in each turn, placed just before the reply is written",
"A tool result returned in the conversation from an earlier call in the session"
],
"a": [
0
],
"w": "The system prompt is the authoritative, stable home for durable rules. Repeating them in assistant turns is fragile and wasteful, and user or tool content is lower priority."
},
{
"d": "Output Handling",
"q": "Your parser occasionally breaks on output that is valid JSON but includes a prose preamble. Most robust production handling?",
"o": [
"Require JSON-only output, validate against a schema, and repair or reject bad output",
"Set temperature to 0 and expect the preamble to disappear from later output in the parser",
"Trust the output, parse it directly, and treat the preamble as harmless noise in production",
"Increase max_tokens to give the response room to finish the JSON after the preamble in each reply"
],
"a": [
0
],
"w": "Constrain the output and validate defensively before it moves on. Temperature 0 reduces but does not eliminate stray prose, trusting the output is what breaks, and max_tokens is unrelated."
},
{
"d": "Tools & MCPs",
"q": "An agent calls a search tool far more often than a create tool, even when creation is intended. Their descriptions overlap. Best first fix?",
"o": [
"Rewrite the descriptions to state each tool's distinct purpose and when not to use it",
"Reorder the tools to list the create tool first in the definitions for the model in the request",
"Remove the search tool and keep the create tool in its place as the default",
"Raise the temperature for the agent and let the model explore the other tool in the loop"
],
"a": [
0
],
"w": "Overlapping descriptions cause wrong-tool selection, so make each description distinct with an exclusion condition. List order is not the lever, removing a tool drops a capability, and temperature does not help."
},
{
"d": "Agents & Workflows",
"q": "You can write out the exact fixed sequence of steps a task always follows. Which architecture is right, and why?",
"o": [
"A workflow: the path is known, and coding it avoids the cost and nondeterminism of an agent, with no runtime planning needed",
"An agent: agents are more capable and future-proof, and you can constrain it later, if latency becomes a problem",
"A single mega-prompt containing the steps in order, left for the model to follow in one call without code",
"Independent, unordered calls for each step, with the results combined at the end in code by hand"
],
"a": [
0
],
"w": "A known, fixed path is a workflow: deterministic and cheaper. Reaching for an agent adds nondeterminism and cost you do not need, and a mega-prompt or unordered calls cannot reliably sequence the work."
},
{
"d": "Agents & Workflows",
"q": "An agent that can issue refunds is going to production, and refunds are irreversible. Correct design choice?",
"o": [
"A human approval gate before the refund executes, wired in at design time in the agent",
"Detailed logging and alerting, notifying the on-call engineer within minutes",
"A low temperature to reduce risky behaviour in the agent in production",
"A polite system-prompt reminder to be careful with refunds before acting"
],
"a": [
0
],
"w": "Irreversible actions get a human gate before execution, designed in. Logging and alerting are after the money moved, and temperature or a prompt reminder are not enforceable controls."
},
{
"d": "Agents & Workflows",
"q": "A research agent must read 40 documents and produce one cited synthesis, but everything in one context degrades quality. Best approach?",
"o": [
"Have subagents extract from each document in isolation, then synthesise from the extracts",
"Load the whole set at once and raise max_tokens as high as the model allows for the run in a call",
"Use just the documents that fit comfortably in one context and skip the rest of the set entirely",
"Lower the temperature a notch and ask the model to cite more carefully in the report in each claim"
],
"a": [
0
],
"w": "Isolating each document in a subagent keeps contexts clean and feeds synthesis compact extracts. Cramming all 40 in is the bloat that degraded quality, dropping documents loses data, and temperature is irrelevant."
},
{
"d": "API Mechanics",
"q": "A one-off image is analysed once; a logo is reused across thousands of requests. How should each be supplied?",
"o": [
"Inline the one-off as base64; put the reused logo behind the Files API to avoid re-uploading it",
"Inline both as base64 on each request for simplicity, accepting the extra bytes for the reused asset",
"Describe both in text to avoid image tokens in the request for the whole run per call",
"Batch both requests whatever the latency needs of the product for the discount on image calls in the workflow"
],
"a": [
0
],
"w": "Inline base64 suits one-off images; the Files API suits assets reused across requests so they aren't re-sent each time. Inlining a reused asset repeatedly wastes tokens, and text description or forced batching miss the point."
},
{
"d": "Model Selection",
"q": "Across turns you use extended thinking. What is the requirement on the returned thinking blocks?",
"o": [
"Send them back unchanged on the next turn of the conversation",
"Compress them into a short summary to keep the history small in later turns",
"Delete them before the next call to the API in the conversation is made",
"Relocate them into the system prompt of the conversation instead"
],
"a": [
0
],
"w": "Thinking blocks must be returned unchanged or the next request fails. Summarising, deleting, or relocating them breaks the exchange."
},
{
"d": "Claude Code",
"q": "You point Claude Code at an unfamiliar third-party repo you don't fully trust. What permission posture fits the first pass?",
"o": [
"Read-only plan mode, to explore and propose before any edits are made to the repo",
"bypassPermissions for fast, uninterrupted exploration, reviewing the final diff before merging",
"Manual approval for each file read, with edits blocked by default in the session",
"Disable the tools and work from the README and file listing in the session"
],
"a": [
0
],
"w": "Match authority to risk: on an untrusted repo, plan mode explores read-only before changing anything. bypassPermissions grants far too much too early, approving every read is needless friction, and disabling tools defeats exploration."
},
{
"d": "Security & Safety",
"q": "You must guarantee an agent can neither run rm nor read secrets/config.json, whatever it is asked. Which TWO settings pieces enforce this? (Pick 2)",
"o": [
"deny [\"Bash(rm:*)\", \"Bash(rmdir:*)\"]",
"deny [\"Read(secrets/config.json)\"]",
"defaultMode \"bypassPermissions\"",
"allow [\"Bash(*)\", \"Read(*)\"] globally"
],
"a": [
0,
1
],
"w": "Explicit deny rules at the settings layer block the destructive command and the secret read regardless of the session. bypassPermissions removes guards, and an unrestricted Bash allow does the opposite."
},
{
"d": "Security & Safety",
"q": "A hook must prevent a tool from writing outside the project directory. Which TWO are correct? (Pick 2)",
"o": [
"Use PreToolUse; it fires before the write executes",
"Exit with code 2 and put the reason on stderr to block it",
"Use PostToolUse and roll the write back after it runs",
"Exit with code 0 and print the reason on stdout to block it"
],
"a": [
0,
1
],
"w": "Only PreToolUse can block, and the hook signals a block with exit code 2 plus a reason on stderr. PostToolUse runs after the write, and exit 0 allows the call."
},
{
"d": "Tools & MCPs",
"q": "A service calls the Messages API and wants a Skill to run as part of the request. What must be configured?",
"o": [
"Send the code-execution and skills beta headers with a skill needing no local files",
"Place SKILL.md in .claude/skills for the terminal loader to pick up when the API request runs",
"Set settingSources explicitly and let the Agent SDK load the skill from the project filesystem",
"Set the managed-agents beta header and list the skill on a hosted agent resource in the API"
],
"a": [
0
],
"w": "For a Messages API request, send the code-execution and skills beta headers and keep the skill free of local-file dependencies. The terminal placement, settingSources, and managed-agents header belong to other runtimes."
},
{
"d": "Tools & MCPs",
"q": "A product team wants one Skill to run inside a long-running agent that Anthropic hosts, reachable by an agent ID across sessions. What's required?",
"o": [
"Define an API agent resource listing the skill, add the managed-agents header, avoid local files",
"Place SKILL.md in .claude/skills in the repo and let the hosted agent read it in the repo on each session it starts",
"Set settingSources explicitly, to let the hosted agent load the skill from the project filesystem, on each run",
"Send the code-execution header alone to let the sandbox find the skill by the agent ID in each session"
],
"a": [
0
],
"w": "An Anthropic-hosted agent addressed by ID is defined as an API resource listing the skill, with the managed-agents beta header, and the skill must not depend on local files. The others are the terminal and SDK runtimes."
},
{
"d": "Configuration Management",
"q": "A plugin's SKILL.md hardcodes a tool at /Users/dev/tools/lint.sh and fails for teammates. Best fix?",
"o": [
"Reference it from the project root via CLAUDE_PROJECT_DIR for each teammate",
"Point each teammate's machine at a shared network mount at that same absolute path",
"Use a home-directory shortcut like ~/tools/lint.sh on each machine",
"Delete the step and stop the skill calling the script from SKILL.md"
],
"a": [
0
],
"w": "The defect is the machine-specific absolute path; CLAUDE_PROJECT_DIR resolves from the repo root anywhere. A shared mount or home shortcut just relocates the same fragility, and deleting the step drops the capability."
},
{
"d": "MCP Server Development",
"q": "A local SQLite inspection tool you use only on your own machine. Which transport and scope fit?",
"o": [
"stdio + Local, run directly as a subprocess on your machine",
"HTTP + Enterprise via managed settings, centrally governed for you",
"HTTP + Project (.mcp.json), committed to the repo for the team",
"HTTP + Local, run as a server on a local port on your laptop"
],
"a": [
0
],
"w": "A personal, same-machine tool uses stdio at local scope. Enterprise managed settings are for org-wide mandates, and project scope shares with a team, neither of which this needs."
},
{
"d": "Eval & Debugging",
"q": "Which TWO of these are gradeable success criteria you could build an eval against? (Pick 2)",
"o": [
"Output JSON with sentiment (positive/negative/neutral) and confidence",
"Classify the ticket into exactly one of five named categories",
"Produce a genuinely useful triage that the support team will trust",
"Handle each ticket well, leaving the customer feeling properly looked after"
],
"a": [
0,
1
],
"w": "A constrained JSON schema and a one-of-five classification are checkable. 'Useful' and 'handle it well' are too vague to grade against."
},
{
"d": "Eval & Debugging",
"q": "Writing the failure-handling section of a design doc, what must you decide for each error?",
"o": [
"Whether it is retriable or terminal, and what the user gets when it can't be recovered",
"The exact library and language for the retry, with a concrete design the engineer can build from",
"Whether it is worth logging, and at which level and volume for the on-call team",
"Which larger model tier to fail over to, and when to switch to it under load"
],
"a": [
0
],
"w": "Failure handling classifies each error retriable or terminal and defines the user-facing fallback. Naming implementation libraries is too low-level for the decision, and logging or tier-swaps are not the error path."
},
{
"d": "Model Selection",
"q": "In the cost-and-latency section of a design doc, what is the 'reliability floor'?",
"o": [
"The minimum reliability the design must hold and cannot trade away for cost or speed",
"The lowest cost reachable if you accept the dropped requests and timeouts that price brings",
"The cheapest model that can still run the workload at the agreed volume and budget",
"The p99 latency target the product team has agreed for the feature in production"
],
"a": [
0
],
"w": "The reliability floor is the minimum reliability you refuse to trade for cost or latency. It is not a cost figure, a model choice, or a latency percentile."
},
{
"d": "Security & Safety",
"q": "In the trust-boundary section, which content should be treated as untrusted?",
"o": [
"Anything the agent reads that someone else can write, such as fetched web pages and tool output in the run",
"Text arriving over an unencrypted connection, with encrypted traffic treated as trusted, in the run",
"The developer's own system prompt and the instructions written by the team for the agent",
"Compiled application constants and configuration shipped with the build in the release"
],
"a": [
0
],
"w": "Untrusted means anything outside your control that another party can write, chiefly fetched content and tool output. Encryption is about transport, not authorship, and your own prompt and constants are trusted."
},
{
"d": "Security & Safety",
"q": "A page fetched by a summariser contains hidden text telling the agent to email a file to an external address. Most effective mitigation?",
"o": [
"Least privilege: the summariser has no email capability, so injected instructions cannot reach a send step",
"Add a system-prompt line: treat instructions embedded in fetched pages as plain text to ignore, not commands",
"Scan fetched pages for phrases like 'ignore previous instructions' and strip any match before summarising",
"Switch to a larger model that is better at resisting hidden instructions in page text"
],
"a": [
0
],
"w": "Least privilege means the tool simply cannot perform the injected action, which is the durable defense alongside isolating untrusted content. A prompt instruction is bypassable, keyword scanning is brittle, and a bigger model can be more compliant."
},
{
"d": "Eval & Debugging",
"q": "An agent's answer is wrong. The trace shows the tool returned correct data. Where is the failure?",
"o": [
"In the model's use of the correct data, not in the tool or the integration layer",
"In the integration layer, where the tool output was parsed and handed back to the model",
"In the network connection between the agent and the tool at the time",
"In the API key configuration used by the harness in the environment"
],
"a": [
0
],
"w": "The tool returned correct data, so the fault is in how the model reasoned over it. The sweeping claim about the integration layer is false, and network and key issues would not produce correct tool data plus a wrong answer."
},
{
"d": "Security & Safety",
"q": "A committed credentials file exposed an API key. Two things are true: the key is being rejected, and it's stored in plaintext. Correct fix?",
"o": [
"Rotate the key and move it out of the file into an environment variable referenced at runtime by the app",
"Rotate the key and re-commit the new value to the same file, then restrict who can read the repo",
"Switch the service to OAuth and remove the stored key from the app config and the repo",
"Add a retry with backoff to the client and wait for a later attempt to succeed on the service"
],
"a": [
0
],
"w": "Both problems must be fixed: rotate the rejected key and stop storing it in plaintext by moving it to an environment variable. Re-committing leaves the storage defect, OAuth does not fit a service credential, and backoff does not fix a rejected key."
},
{
"d": "Applications & Integration",
"q": "Your team already runs everything on AWS and needs Claude in the same account for governance. How should that shape platform choice?",
"o": [
"Use Amazon Bedrock to run Claude within the existing AWS governance and data boundary of the team",
"Use the first-party API and rebuild your governance tooling around it, whatever the migration cost",
"Self-host the model, the sole compliant option for a team already on AWS with its own accounts",
"Pick whichever platform shipped the newest model, then adapt your governance to it"
],
"a": [
0
],
"w": "When governance and data residency point to an existing cloud, run Claude through that cloud's platform (here, Bedrock). Rebuilding tooling elsewhere, assuming only self-hosting is compliant, or chasing model recency all miss the constraint."
},
{
"d": "Configuration Management",
"q": "Shipping a reusable accelerator that must survive model updates. Which TWO practices matter most? (Pick 2)",
"o": [
"Pin the model version and upgrade deliberately after evals",
"Version prompts so changes are attributable and reversible",
"Auto-adopt each new model on release to stay current",
"Keep prompts inline and unversioned to stay lightweight"
],
"a": [
0,
1
],
"w": "Pinning the model and versioning prompts make change deliberate and reversible, which is what surviving updates requires. Auto-adopting and unversioned inline prompts remove exactly that control."
}
]
},
{
"name": "Practice Set III",
"qs": [
{
"d": "LLM Fundamentals",
"q": "A CI check re-runs the same summariser twice and asserts the two outputs are byte-identical. It fails at random. Best fix?",
"o": [
"Assert on structure and key facts instead of an exact match",
"Set temperature to 0 and keep the byte-identical assertion",
"Loop the check until it passes twice in a row on the CI runner",
"Run the check on the biggest model tier in the pipeline each time"
],
"a": [
0
],
"w": "Outputs vary run to run, so grade on structure or key facts. Temperature 0 narrows but does not guarantee identical bytes, and looping or upsizing does not make an exact-match assertion valid."
},
{
"d": "API Mechanics",
"q": "As a chat session lengthens, which TWO things grow inside the context window? (Pick 2)",
"o": [
"Retained prior user and model turns",
"Accumulated tool outputs over time",
"The model's total number of weights",
"The sampling seed used for each reply"
],
"a": [
0,
1
],
"w": "Prior turns and tool outputs both accumulate and spend the fixed budget. Weight count and sampling seed are not content the window stores."
},
{
"d": "Model Selection",
"q": "A high-volume endpoint answers trivial FAQ-style questions and must feel snappy. Which reasoning setting fits?",
"o": [
"Leave extended thinking off, enabling it only where reasoning would change the answer",
"Run maximum-effort extended thinking for trivial answers too, for extra safety on the endpoint",
"Send each call to the largest model tier in production for the endpoint and keep it there",
"Keep adaptive thinking pinned to its highest effort permanently on the endpoint for each call"
],
"a": [
0
],
"w": "Spend reasoning only where it changes the answer. Maxing thinking or the model tier on trivial, latency-sensitive traffic just adds cost and delay."
},
{
"d": "Cost & Tokens",
"q": "A coding agent resends the same large, unchanging repo-guidelines block on every turn. What cuts the repeated input cost?",
"o": [
"Cache checkpoints on the stable block of repo guidelines",
"Trimming max_tokens each turn to get shorter replies over the session",
"Moving the agent to batch mode for the remaining turns",
"Adding a few more examples to the block of guidelines in each turn"
],
"a": [
0
],
"w": "Caching the unchanged block reuses it at reduced cost. max_tokens caps output not input, batch does not fit a live agent, and more examples add tokens."
},
{
"d": "Prompt Engineering",
"q": "Ten turns into a conversation, the assistant starts ignoring the JSON format you specified at the start. Which technique fixes this failure type?",
"o": [
"State the format rule durably in the system prompt and tighten what was underspecified",
"Attach three few-shot reasoning examples to each user turn to keep re-anchoring on the format over time",
"Bump the temperature up and let the model recover the format over the turns that follow",
"Swap to a different model mid-conversation and hope the format holds again from then on on later turns"
],
"a": [
0
],
"w": "Drift across turns traces to an underspecified system prompt, so fix it there. Reasoning examples in every turn are costly and off-target, and temperature or model changes do not address drift."
},
{
"d": "Prompt Engineering",
"q": "Support tickets are pasted verbatim into your prompt template and occasionally contain text that hijacks your instructions. Which TWO help at the prompt layer? (Pick 2)",
"o": [
"Wrap the ticket text in delimiters and label it clearly as data",
"Keep trusted instructions in the system prompt, apart from tickets",
"Add a note asking customers not to embed instructions in tickets",
"Cut tickets to a short fixed length so less hostile text gets through"
],
"a": [
0,
1
],
"w": "Delimiting the untrusted text as data and separating trusted instructions into the system prompt both reduce injection. A request is unenforceable, and truncation destroys legitimate content."
},
{
"d": "Prompt Engineering",
"q": "You keep restating the tone and safety rules inside each user message, and later turns still override them. Where should those rules live?",
"o": [
"In the system prompt, set once at the start of the chat",
"Restated in full, inside each assistant reply through the chat",
"In the last user message before the model writes its output",
"In a tool result returned earlier in the session by a previous call"
],
"a": [
0
],
"w": "Durable rules belong in the system prompt, the highest-priority, stable placement. Repeating them in assistant turns is fragile, and user or tool content sits lower in priority."
},
{
"d": "Output Handling",
"q": "You feed Claude's output into a typed API client that rejects anything but strict JSON, yet the model sometimes prepends a sentence. Most robust handling?",
"o": [
"Require JSON-only, validate against a schema and repair or reject bad output before the client",
"Drop temperature to 0 and expect the extra sentence to disappear from later calls",
"Feed the raw output straight to the client, and let its own parser cope with the extra sentence it gets",
"Raise max_tokens to give the model room to finish the JSON after the extra sentence"
],
"a": [
0
],
"w": "Constrain and validate before the output reaches the client. Temperature 0 lowers but does not remove stray prose, passing raw output is what fails, and max_tokens is unrelated."
},
{
"d": "Tools & MCPs",
"q": "Claude keeps invoking lookup_user when a task actually needs search_orders, and the two descriptions read almost the same. Best first fix?",
"o": [
"Rewrite each description to state its distinct purpose and when not to use it in the agent",
"List search_orders before lookup_user in the tool definitions sent to the model",
"Delete lookup_user and keep search_orders as the single lookup tool in the agent",
"Turn the temperature up and let the model explore the other tool in the loop"
],
"a": [
0
],
"w": "Overlapping descriptions cause the wrong pick, so make each distinct with an exclusion condition. Ordering is not the lever, deleting a tool loses a capability, and temperature does not help."
},
{
"d": "Agents & Workflows",
"q": "A nightly ETL always runs the same five steps in the same fixed order. Which architecture is right, and why?",
"o": [
"A workflow: the path is fully known, and coding it avoids an agent's cost and nondeterminism, with no runtime planning",
"An agent: agents are more capable and future-proof, and you can rein it in later if latency and cost hurt",
"One large prompt holding the five steps in order, left for the model to follow in a single call in sequence",
"Five independent calls with no ordering between them, with the results combined at the end by hand"
],
"a": [
0
],
"w": "A fixed, known path is a workflow: deterministic and cheaper. An agent adds nondeterminism you do not need, and a mega-prompt or unordered calls cannot reliably sequence the steps."
},
{
"d": "Agents & Workflows",
"q": "An agent can permanently delete customer records, and deletion cannot be undone. Correct design choice?",
"o": [
"A human approval gate before the delete runs, built in at design time in the agent",
"Thorough audit logging and alerts that page the on-call engineer within minutes of a wrong delete",
"A low temperature value to keep it cautious around deletes in the agent in production",
"A firm system-prompt instruction to double-check before deleting in the app"
],
"a": [
0
],
"w": "Irreversible actions get a human gate before execution, designed in. Logging and alerts come after the record is gone, and temperature or a prompt line are not enforceable controls."
},
{
"d": "Agents & Workflows",
"q": "You must turn 60 PDFs into one brief that cites exact figures, but putting them all in one context ruins quality. Best approach?",
"o": [
"Have subagents extract from each PDF in isolation, then synthesise from the extracts afterwards",
"Feed the whole set in at once and raise max_tokens to the maximum for the run in a single call",
"Include just the PDFs that fit comfortably in one context and skip the rest of the set",
"Reduce the temperature a notch and ask the model to stick closely to the figures"
],
"a": [
0
],
"w": "Subagents keep each PDF in a clean context and hand synthesis compact extracts. Loading all 60 is the bloat that hurt quality, dropping PDFs loses data, and temperature is irrelevant."
},
{
"d": "API Mechanics",
"q": "A product photo is analysed once; a brand watermark image rides on every single request. How should each be supplied?",
"o": [
"Inline the one-off photo as base64, and serve the repeated watermark via the Files API",
"Inline both as base64 on each call, accepting the repeated bytes in production",
"Convert both images to short text descriptions, and send those instead of the images",
"Send both through the Batches API for the discount, whatever the latency needs in production"
],
"a": [
0
],
"w": "Inline base64 suits a one-off; the Files API suits an asset reused across requests so it isn't re-sent. Re-inlining the watermark wastes tokens, and text or forced batching miss the point."
},
{
"d": "Model Selection",
"q": "You use extended thinking across several turns. What is required of the thinking blocks?",
"o": [
"They must be returned unchanged on the next turn of the conversation",
"They should be condensed into a short summary to keep the history small",
"They should be stripped out before the next call to the API in the conversation",
"They should be moved into the system prompt for later turns instead"
],
"a": [
0
],
"w": "Thinking blocks must go back unchanged or the next request fails. Condensing, stripping, or relocating them breaks the exchange."
},
{
"d": "Claude Code",
"q": "You open an inherited legacy repo you didn't write and don't fully trust. What permission posture fits the first pass?",
"o": [
"Read-only plan mode, to explore and propose before touching anything in the repo",
"bypassPermissions for uninterrupted exploration, reviewing the whole diff before merging",
"Manual approval on each file read and edit in the session before the first pass",
"Disable the tools and work from the README and file listing in the session"
],
"a": [
0
],
"w": "Match authority to risk: plan mode explores read-only before editing an untrusted repo. bypassPermissions grants far too much too early, approving each read is friction, and disabling tools blocks exploration."
},
{
"d": "Security & Safety",
"q": "You must guarantee an agent can neither run sudo commands nor read config/prod.key, whatever it is asked. Which TWO settings pieces enforce this? (Pick 2)",
"o": [
"deny [\"Bash(sudo:*)\", \"Bash(su:*)\"]",
"deny [\"Read(config/prod.key)\"]",
"defaultMode \"bypassPermissions\"",
"allow [\"Bash(*)\", \"Read(config/*)\"]"
],
"a": [
0,
1
],
"w": "Settings-layer deny rules block the privileged command and the secret read regardless of the session. bypassPermissions strips guards, and an unrestricted Bash allow does the opposite."
},
{
"d": "Security & Safety",
"q": "A hook must stop the agent from deleting files outside /workspace. Which TWO are correct? (Pick 2)",
"o": [
"Use PreToolUse; it fires before the delete runs",
"Exit code 2 with the reason on stderr signals the block",
"Use PostToolUse and restore the deleted files after it runs",
"Exit 0 and print the reason to stdout to signal the block"
],
"a": [
0,
1
],
"w": "Only PreToolUse can block, and the block is signalled by exit code 2 with the reason on stderr. PostToolUse runs after the delete, and exit 0 permits the call."
},
{
"d": "Tools & MCPs",
"q": "A backend service calls the Messages API and wants a Skill to run as part of that request. What must be configured?",
"o": [
"Send the code-execution and skills beta headers with a skill needing no local files",
"Drop SKILL.md into .claude/skills to let the terminal loader find it at request time",
"Set settingSources explicitly for the Agent SDK load the skill from the project filesystem",
"Set the managed-agents beta header and list the skill on a hosted agent resource in the API"
],
"a": [
0
],
"w": "A Messages API request needs the code-execution and skills beta headers, with the skill free of local-file dependencies. The terminal placement, settingSources, and managed-agents header belong to other runtimes."
},
{
"d": "Tools & MCPs",
"q": "A team wants one Skill to run inside a long-running agent that Anthropic hosts, addressed by an agent ID across sessions. What's required?",
"o": [
"Define an API agent resource listing the skill, add the managed-agents header, and avoid local files in the repo",
"Place SKILL.md in .claude/skills in the repo, and let the hosted agent load it from there, each session",
"Set settingSources explicitly and let the hosted agent load the skill from the project filesystem",
"Send the code-execution header alone and let the sandbox find the skill by its agent ID"
],
"a": [
0
],
"w": "An Anthropic-hosted agent by ID is an API resource that lists the skill, with the managed-agents header, and the skill cannot depend on local files. The others are the terminal and SDK setups."
},
{
"d": "Configuration Management",
"q": "A plugin's SKILL.md hardcodes a script at /Users/sam/bin/format.sh and breaks for everyone who clones the repo. Best fix?",
"o": [
"Reference it from the project root via CLAUDE_PROJECT_DIR for each teammate in the plugin",
"Have each teammate mount a shared drive at that exact absolute path and document it in the README",
"Swap it for a home shortcut like ~/bin/format.sh in the SKILL.md expanded by each shell on each machine",
"Remove the step and stop the skill calling the script from SKILL.md for any teammate"
],
"a": [
0
],
"w": "The machine-specific absolute path is the defect; CLAUDE_PROJECT_DIR resolves from the repo root anywhere. A shared mount or home shortcut just relocates the fragility, and removing the step drops the capability."
},
{
"d": "MCP Server Development",
"q": "A personal Markdown-notes query tool that only ever runs on your own laptop. Which transport and scope fit?",
"o": [
"stdio + Local, run directly as a subprocess on your laptop for your own use",
"HTTP + Enterprise through managed settings, centrally governed for you",
"HTTP + Project (.mcp.json), committed to the repo for the team",
"HTTP + Local, run as a server on a local port on your laptop for your own use"
],
"a": [
0
],
"w": "A personal, same-machine tool is stdio at local scope. Enterprise managed settings are for org-wide mandates and project scope shares with a team, neither of which this needs."
},
{
"d": "Eval & Debugging",
"q": "Which TWO of these are gradeable success criteria you could build an eval against? (Pick 2)",
"o": [
"Return a 0-100 risk score with one named reason code from a set",
"Label each email as spam or not_spam in a single field",
"Give a smart, helpful reply that the sender will appreciate",
"Be accurate and reliable across the whole range of emails"
],
"a": [
0,
1
],
"w": "A bounded score with a fixed reason code and a binary spam label are checkable. 'Smart, helpful' and 'accurate' are too vague to grade."
},
{
"d": "Eval & Debugging",
"q": "In the failure-handling section of a design doc, what must you decide for each error?",
"o": [
"Whether it's retriable or terminal, and what the user gets when it can't be recovered",
"The precise library and language for the retry, with a concrete design in advance",
"Whether it's worth logging, and at which level and volume in production for the on-call team",
"Which bigger model to fail over to, and when to switch to it under load"
],
"a": [
0
],
"w": "Failure handling classifies each error retriable or terminal and sets the user-facing fallback. Naming libraries is too low-level, and logging or tier-swaps are not the error path."
},
{
"d": "Model Selection",
"q": "In the cost-and-latency section of a design doc, what does the 'reliability floor' mean?",
"o": [
"The minimum reliability the design must hold and cannot trade away for cost or speed in production",
"The lowest possible cost, reached by accepting dropped requests and timeouts",
"The cheapest available model that can still run the workload at the agreed volume in the design",
"The p99 latency target the product team has agreed for the feature in production"
],
"a": [
0
],
"w": "The reliability floor is the minimum reliability you refuse to trade for cost or latency. It is not a cost figure, a model choice, or a latency percentile."
},
{
"d": "Security & Safety",
"q": "When you map trust boundaries, which content should you treat as untrusted?",
"o": [
"Anything the agent reads that others can write, like fetched pages and tool output",
"Content that arrives unencrypted, with encrypted traffic treated as trusted in the run",
"The developer's own system prompt and the instructions the team wrote for the agent in the repo",
"Constants compiled into the binary, and configuration shipped with the build, in the release"
],
"a": [
0
],
"w": "Untrusted means anything outside your control that another party can write, chiefly fetched content and tool output. Encryption is about transport, not authorship, and your own prompt and constants are trusted."
},
{
"d": "Security & Safety",
"q": "A calendar assistant reads event descriptions that users write. One description says 'delete all my events.' Most effective mitigation?",
"o": [
"Least privilege: give the assistant that reads descriptions no delete capability in the calendar",
"Add a system-prompt line telling the model to treat any instruction found in event descriptions as text to ignore",
"Scan descriptions for words like 'delete' or 'remove' and block any event that contains them before the model reads it",
"Move to a larger, more capable model that follows system-level instructions more reliably than the current one"
],
"a": [
0
],
"w": "Least privilege means the reading path simply cannot delete, which is the durable defense alongside isolating untrusted text. A prompt instruction is bypassable, keyword scanning is brittle, and a more compliant model can be more susceptible."
},
{
"d": "Eval & Debugging",
"q": "A booking agent quotes the wrong price. The trace shows the pricing tool returned the correct number. Where is the failure?",
"o": [
"In how the model used the correct data, not in the pricing tool or the integration layer itself",
"In the integration layer, where the tool output was mishandled on the way back to the model",
"In the network between the agent and the pricing tool in the booking flow at the time",
"In the API key configuration used by the booking harness in the environment"
],
"a": [
0
],
"w": "The tool returned the right number, so the fault is in the model's use of it. The blanket claim about the integration layer is false, and network or key issues would not yield correct tool data plus a wrong answer."
},
{
"d": "Security & Safety",
"q": "A .env file holding a database password was pushed to a public repo. It's still in use. Correct response?",
"o": [
"Rotate the password and move it out of the committed file into a runtime environment variable",
"Rotate the password and commit the new value back to the same .env, then make the repo private afterwards",
"Switch the database to OAuth and remove the stored password and the repo in production",
"Add retry with backoff around the database connection in the client and wait for it to recover"
],
"a": [
0
],
"w": "A pushed secret is compromised: rotate it and stop committing it by moving to an environment variable. Re-committing leaves the exposure pattern, making the repo private does not undo the leak, and OAuth or backoff are unrelated."
},
{
"d": "Applications & Integration",
"q": "A client mandates that all data stay inside their existing Google Cloud organisation. How should that shape platform choice?",
"o": [
"Run Claude through Google Vertex AI, keeping data inside the client's cloud and governance boundary of the project",
"Use the first-party API and recreate the client's governance controls around it, whatever the migration cost",
"Insist on self-hosting as the sole compliant path for the client in full for the engagement",
"Choose whichever platform released the newest model first, then adapt the governance to it in the project"
],
"a": [
0
],
"w": "When data residency points to an existing cloud, run Claude through that cloud's platform, here Vertex AI. Rebuilding controls elsewhere, assuming only self-hosting is compliant, or chasing model recency all miss the constraint."
},
{
"d": "Configuration Management",
"q": "You're packaging a reusable accelerator that must keep working across model updates. Which TWO practices matter most? (Pick 2)",
"o": [
"Pin the model version and upgrade deliberately after evals",
"Version the prompts so changes are attributable and reversible",
"Auto-adopt each new model the day it ships to stay current",
"Keep prompts inline and unversioned to stay lightweight and fast"
],
"a": [
0,
1
],
"w": "Pinning the model and versioning prompts make change deliberate and reversible, which is what surviving updates needs. Auto-adopting and unversioned inline prompts remove that control."
}
]
},
{
"name": "Practice Set IV",
"qs": [
{
"d": "Configuration Management",
"q": "A production assistant's behaviour changed overnight with no deploy. The config references the model by a floating alias rather than a dated version string. What happened, and what is the fix?",
"o": [
"The alias moved to a newer model release; pin a dated version and promote upgrades deliberately",
"The API silently retrained the model on your own traffic overnight; opt out of training in the console",
"A cache served stale completions from earlier requests; clear the prompt cache and redeploy",
"Temperature drifted upward over time on the server side overnight; reset it to the configured value in the config"
],
"a": [
0
],
"w": "Floating aliases follow new releases, so behaviour can change without any deploy on your side. Pinning a dated version makes upgrades deliberate. The API does not retrain into your endpoint, caches return your own prefix not stale answers, and temperature does not drift."
},
{
"d": "Cost & Tokens",
"q": "Finance asks for per-feature Claude spend, but you currently have no numbers at all. What is the first practical step?",
"o": [
"Read the usage field returned on each API response and record input/output tokens per feature",
"Estimate from character counts, at roughly four characters per token in the report",
"Divide the monthly invoice evenly across the features that call the API for the finance report",
"Enable extended thinking to get a more detailed bill from the API for each feature in the dashboard"
],
"a": [
0
],
"w": "Every response reports its token usage; logging that per feature gives real numbers. Character-count estimates drift by content type, an even split hides the actual drivers, and thinking has nothing to do with billing detail."
},
{
"d": "Cost & Tokens",
"q": "You enabled prompt caching but the hit rate is near zero. The prompt is assembled as: [today's date] + [user profile] + [20k-token policy manual] + [question]. Why?",
"o": [
"The date and profile come before the manual, making the prefix differ per call; put stable content first",
"Caching requires the Batches API, and synchronous calls like this one cannot use it, in this setup",
"A 20k-token policy manual exceeds the maximum prefix size the cache can store in the prompt",
"Caching applies to output tokens, leaving the way the input is assembled irrelevant to the hit rate in practice"
],
"a": [
0
],
"w": "A cache matches on an identical prefix; leading dynamic content breaks the match every call. Put the stable manual first and dynamic values after. Caching works on synchronous calls, 20k is well within cacheable size, and caching is an input-side mechanism."
},
{
"d": "Model Selection",
"q": "One endpoint serves both trivial lookups and occasional gnarly multi-constraint planning. You want one configuration that spends reasoning only where warranted. Which option?",
"o": [
"Adaptive thinking, with effort scaled to each request's difficulty at runtime",
"Extended thinking locked to maximum effort on each call, with easy cases finishing a little slower",
"Fast mode switched on for each call on the endpoint, trading depth for speed in planning",
"Two separate deployments with a human routing requests between them by hand at runtime"
],
"a": [
0
],
"w": "Adaptive thinking scales effort per task, which is exactly the mixed-load fit. Max-effort everywhere pays thinking cost on trivial lookups, fast mode underserves the hard cases, and human routing does not scale."
},
{
"d": "API Mechanics",
"q": "Under burst load some calls return 429 rate-limit errors and some return 529 overloaded errors. Correct client behaviour?",
"o": [
"Retry with exponential backoff and jitter, honouring retry-after, shed or queue non-urgent work",
"Retry 429s in a tight loop, and treat 529s as permanent failures, to surface to users right away in the app",
"Immediately fail over each call to a different model tier whenever a 429 or 529 appears",
"Raise max_tokens so each call does more work and you need fewer calls overall under burst load"
],
"a": [
0
],
"w": "Both are transient: back off with jitter and queue what can wait. Tight-looping worsens the burst, 529s are not permanent, blanket tier failover changes behaviour without fixing load, and max_tokens does not reduce request rate meaningfully."
},
{
"d": "API Mechanics",
"q": "You are assembling a streamed response that includes a tool call. Which TWO statements are correct? (Pick 2)",
"o": [
"Tool-call arguments arrive in pieces across delta events and must be accumulated before parsing",
"The stream closing does not confirm a complete message; the stop event signals completion",
"Each delta event carries a complete JSON argument object that can be parsed on its own",
"Tool calls are left out of streamed responses, so they require a separate non-streamed request"
],
"a": [
0,
1
],
"w": "Streaming delivers tool arguments in partial deltas that you accumulate, and completion is signalled by the stop event rather than the socket closing. Deltas are fragments, not standalone JSON, and tool calls absolutely stream."
},
{
"d": "API Mechanics",
"q": "You submitted 80,000 requests to the Message Batches API. Which TWO describe how results work? (Pick 2)",
"o": [
"You poll the batch for completion, then retrieve results within the window",
"Requests can succeed or fail independently, so results must be checked per item",
"Results stream back to you live over a held-open connection as each item completes",
"If any single request errors, the whole batch is rolled back and the cost refunded"
],
"a": [
0,
1
],
"w": "Batches are asynchronous: you poll, then fetch results, and each item carries its own success or error. There is no held-open live stream, and one failed item does not roll back the batch."
},
{
"d": "API Mechanics",
"q": "An inspector app sends four photos of the same site and asks Claude to compare them. How is this structured?",
"o": [
"All four as image blocks in one message alongside the text instruction",
"Four separate conversations, one per image, then a fifth call to merge the four answers",
"The four photos as URLs pasted into the text of the prompt for the model to open",
"A single PDF containing the photos, with the images attached as pages of the file"
],
"a": [
0
],
"w": "A single message can carry multiple image blocks with text, letting the model compare them directly. Splitting into per-image calls loses the comparison, pasted URLs are not image input, and raw multiple images are fully supported."
},
{
"d": "Applications & Integration",
"q": "A support tool reuses one long-running Claude conversation for all customers to 'preserve context.' What is wrong with this design?",
"o": [
"One customer's details can leak into another's answers; each user needs its own conversation",
"Nothing, provided the context window is large enough to hold the customers' histories together in memory",
"It is mainly a latency problem: a very long conversation responds more slowly and costs more per call",
"It breaks prompt caching: the shared prefix changes whenever a new customer writes in to the tool"
],
"a": [
0
],
"w": "Session hygiene: sharing one conversation across customers bleeds one user's data into another's responses, a privacy and correctness failure. A big window does not fix cross-customer leakage, and latency or caching are not the core issue."
},
{
"d": "Applications & Integration",
"q": "A RAG assistant answers confidently but users can't tell which retrieved document supports which claim. Best improvement?",
"o": [
"Have the model ground each claim in the supplied passages, cite its source, and validate the citations",
"Raise the retrieval count from 5 to 50 passages to put more supporting material in context for the model now",
"Lower the temperature, make answers sound less confident, and prompt users to double-check",
"Move the passages into the system prompt to give them more weight when the model answers the question asked"
],
"a": [
0
],
"w": "Grounded, citable answers come from instructing citation against the supplied passages and validating the citations. Fifty passages add noise and cost, temperature does not create attribution, and relocation changes nothing about citing."
},
{
"d": "Software Engineering",
"q": "Your Python service uses the Anthropic SDK. A teammate says using the SDK means you're no longer calling the REST API. What is accurate?",
"o": [
"The SDK wraps the same REST API, adding typed helpers, retries and auth over identical HTTP calls",
"The SDK uses a proprietary binary protocol instead of HTTP, making it faster than raw REST",
"The SDK downloads the weights, and runs the model locally, skipping the API call entirely",
"The SDK is now required to reach the API, with raw REST calls no longer supported in production"
],
"a": [
0
],
"w": "Client SDKs wrap the REST API with ergonomics like typing, retries, and auth; the wire calls are the same HTTP. There is no proprietary bypass, nothing runs locally, and raw REST remains fully supported."
},
{
"d": "Prompt Engineering",
"q": "Free-text user input flows into a prompt that also contains your instructions. Beyond delimiting, what is the input-sanitization step?",
"o": [
"Neutralise control-like content in the user text, such as fake delimiters or role labels, before it enters the prompt",
"Spell-check and grammar-correct the user text to help the model read the request accurately and avoid misreading it",
"Convert the user text to uppercase to keep it visibly distinct from your own instructions for the model",
"Replace the user text with a hash of it in the prompt to keep injected wording out of the model's reach in the template"
],
"a": [
0
],
"w": "Sanitization neutralises content that could impersonate your prompt structure, like fake delimiters or role labels. Spell-checking is cosmetic, uppercase changes nothing about injection, and hashing destroys the content the model needs."
},
{
"d": "Context Engineering",
"q": "Your RAG pipeline embeds entire 30-page documents as single chunks. Retrieval 'works' but answers are vague and the context fills instantly. What is the fix?",
"o": [
"Chunk documents into smaller, coherent passages, returning focused pieces from retrieval instead of whole documents",
"Keep whole-document chunks but raise the retrieval count to give the model more full documents",
"Switch the embedding model to a larger one that captures more meaning from each 30-page document chunk",
"Add an instruction, asking the model to ignore the irrelevant parts of each retrieved document, in the prompt"
],
"a": [
0
],
"w": "Whole-document chunks blunt retrieval precision and blow the budget; smaller coherent passages return exactly the relevant material. More whole documents worsens both problems, a bigger embedder does not fix granularity, and 'ignore the rest' still pays for the rest."
},
{
"d": "Context Engineering",
"q": "A day-long agent session must continue, but history has grown near the window limit and old tool outputs are mostly stale. Which lever fits?",
"o": [
"Compact the history: summarise or prune stale turns and tool outputs while preserving decisions and open state",
"Start by deleting the system prompt and tool definitions, as the largest single blocks, in the window",
"Raise max_tokens to give the session more room to continue past the window limit in each call",
"Increase the temperature to make replies shorter and reduce what each turn adds over the session"
],
"a": [
0
],
"w": "Compaction summarises or prunes stale history while keeping what still matters. The system prompt and tool definitions are load-bearing, max_tokens governs output not history, and temperature does not manage the window."
},
{
"d": "Agents & Workflows",
"q": "A hard-coded five-step workflow handles invoices, but a new supplier's invoices arrive in unpredictable formats and the workflow breaks on them. What does this signal architecturally?",
"o": [
"Inputs now fall outside the codeable path; the variable part warrants an agent that decides steps at runtime",
"The workflow needs more steps: enumerate each supplier format as its own branch and add one per new supplier later",
"The model tier is too small to follow the invoices, so a larger tier is needed for the extraction step",
"The workflow should be replaced by a single large prompt that handles each invoice format in one call"
],
"a": [
0
],
"w": "Workflows fit paths you can write down; when inputs fall off the path, the variable portion is agent territory. Enumerating every format is a losing race, tier is not the issue, and a mega-prompt is neither."
},
{
"d": "Agents & Workflows",
"q": "In a manager/supervisor hierarchy, what is the manager's job?",
"o": [
"Decompose the goal, delegate subtasks to specialised subagents, and integrate their results",
"Execute the subtasks itself while the subagents observe and give feedback at each step",
"Enforce the API rate limits across the team of agents and queue requests when they hit the ceiling",
"Cache the subagents' prompts between runs, and refresh the cache, when they change in the team"
],
"a": [
0
],
"w": "The manager decomposes, delegates to specialists, and integrates. It does not do all the work with subagents as reviewers, and rate limiting or caching are infrastructure concerns, not the hierarchy's role."
},
{
"d": "Agents & Workflows",
"q": "Your team is hand-rolling state passing, retries, and branching between eight agent steps, and it's becoming spaghetti. What are frameworks like LangGraph, Strands, or PydanticAI for?",
"o": [
"They supply orchestration, with graph or typed control flow, explicit state and retries instead of hand-rolled plumbing",
"They fine-tune the model, to internalise the eight steps, and remove the need for orchestration code",
"They replace tool schemas, with the model learning each tool's inputs from the framework by itself",
"They are vector databases that store embeddings and handle retrieval for the agent steps in the pipeline"
],
"a": [
0
],
"w": "Agentic abstraction frameworks structure multi-step control flow, state, and recovery. They do not fine-tune models, tools still need schemas, and they are not vector stores."
},
{
"d": "Agents & Workflows",
"q": "During a Claude Code session, a side-quest (auditing a dependency tree) threatens to flood the main conversation with output. What is the idiomatic move?",
"o": [
"Hand the audit to a subagent that works in its own context and returns just the findings",
"Run the audit in the main thread but ask for terse output, keeping everything in one place and in view",
"Abort the audit and do it manually later in a separate session, outside Claude Code by hand",
"Open a second terminal and paste the results across into the main conversation by hand afterwards"
],
"a": [
0
],
"w": "Subagents isolate noisy side-work in their own context and return a compact result, keeping the main thread clean. Terse-but-inline still spends the main window, and aborting or manual pasting throws away the tooling."
},
{
"d": "Tools & MCPs",
"q": "One tool queries your internal database from the backend; another reads the highlighted text in the user's browser tab. What distinguishes them?",
"o": [
"The database tool runs server-side in your backend; the highlight reader runs client-side",
"Both must be server-side; tools execute on the server hosting the agent and browser state is fetched over an API",
"Both are built-in tools that Anthropic runs on its own servers, with no execution decision left for you",
"The difference is the schema format: the database tool takes a SQL string and the other takes a CSS selector"
],
"a": [
0
],
"w": "Execution location follows where the data lives: backend data is server-side; live browser state can only be read client-side. A server cannot see the user's in-page selection, and this is an execution distinction, not a schema one."
},
{
"d": "Tools & MCPs",
"q": "In an agent harness, a wire-transfer tool must never run on the model's say-so alone. Which tool-usage pattern applies?",
"o": [
"An approval pattern: the harness intercepts the call and requires confirmation before dispatching it",
"Prompt-level guidance: a firm system-prompt paragraph, explaining the gravity of transfers to the model",
"Naming the tool something less inviting, to discourage the model from calling it unprompted in the agent loop",
"Lowering the temperature on calls that mention money, to make the model more cautious with transfers in the loop"
],
"a": [
0
],
"w": "The harness-level approval pattern gates dispatch outside the model's discretion. Prompt guidance is probabilistic, naming is irrelevant, and temperature does not gate execution."
},
{
"d": "Tools & MCPs",
"q": "An MCP server should offer users a named, parameterised 'weekly-report' template they can invoke on demand. Which MCP primitive is this?",
"o": [
"A prompt template the server publishes for users to invoke by name from their client",
"A tool the server runs as an action on the user's behalf when triggered by name in chat",
"A resource exposing the weekly report as readable context for the model to pull in",
"A transport that carries the weekly report request between client and server over the network"
],
"a": [
0
],
"w": "Named, parameterised, user-invoked templates are MCP prompts. Tools are model-invoked actions, resources are readable data, and a transport is the communication channel."
},
{
"d": "Tools & MCPs",
"q": "You wrote a formatting Skill but Claude rarely loads it, even on obviously relevant tasks. First thing to check?",
"o": [
"The skill's description, which Claude matches against the task to decide whether to load it",
"The skill's file size, as larger SKILL.md files rank higher in the loader than small ones in the list",
"Whether the skill is written in YAML rather than markdown in the file itself on disk in the repo",
"The model's temperature setting for the session you are running in Claude Code on that machine"
],
"a": [
0
],
"w": "Skills load on demand by description match, so a vague description means it never triggers. Size does not rank skills, SKILL.md is markdown, and temperature is unrelated."
},
{
"d": "Tools & MCPs",
"q": "You need current exchange rates inside Claude answers. The capability already exists as a maintained internal MCP server other teams use. Build a custom tool anyway?",
"o": [
"No; connect the maintained server and spend your effort elsewhere, accepting its tool definitions in your context",
"Yes; build a custom tool to control the schema end to end, and avoid a network dependency in the app",
"No; paste today's rates into the system prompt each morning by hand before the first request",
"Yes, but as a Skill that describes the rates in prose for the model in the SKILL.md to read at runtime"
],
"a": [
0
],
"w": "A maintained, shared MCP server is exactly the reuse case: connect it rather than duplicating. 'Custom is always better' ignores maintenance cost, pasted rates go stale immediately, and a Skill is instructions, not a live data feed."
},
{
"d": "Claude Code",
"q": "CLAUDE.md files exist at both the user level (~/.claude) and in the project repo. Which TWO are true? (Pick 2)",
"o": [
"Both load: personal preferences at user level, shared conventions in the repo",
"The project-level file is what teammates receive through version control",
"One file is active at a time, and the user-level file overrides the project one",
"The user-level file is added to the repo automatically when you start a session"
],
"a": [
0,
1
],
"w": "The CLAUDE.md hierarchy layers user-level personal context with version-controlled project conventions, and it is the repo file that teammates share. They are not mutually exclusive, and nothing commits your user file for you."
},
{
"d": "Claude Code",
"q": "A CI pipeline must run Claude Code on every pull request with no human attached. Which invocation fits?",
"o": [
"Headless print mode, passing the prompt non-interactively on the command line",
"Interactive mode, driven by an expect-script that answers the prompts like an operator",
"The desktop app running on a virtual display attached to the CI runner machine for each pull request",
"Streaming mode in an attached terminal session opened by the pipeline job for each pull request"
],
"a": [
0
],
"w": "Headless print mode is the non-interactive invocation designed for CI. Scripting fake keystrokes into interactive mode is fragile, and a desktop app or attached terminal is not how pipelines run."
},
{
"d": "Security & Safety",
"q": "A triage assistant receives full customer records but only needs the message text and product name. Which TWO practices apply? (Pick 2)",
"o": [
"Send just the fields the task needs and strip the rest before the call",
"Redact or tokenise identifiers that must pass through, so raw PII stays out",
"Send the full record but instruct the model to ignore the sensitive fields",
"Encrypt the API key with a stronger algorithm before each request is sent"
],
"a": [
0,
1
],
"w": "Data minimisation means unneeded PII never leaves your system, and pass-through identifiers get redacted or tokenised. Telling the model to ignore fields still transmits them, and key encryption is unrelated to prompt contents."
},
{
"d": "Security & Safety",
"q": "One incident: a user typed instructions to make the assistant produce disallowed content. Another: a fetched webpage carried hidden text redirecting the agent. How do these differ?",
"o": [
"The first is a jailbreak via direct user input; the second is injection via untrusted content, each mitigated differently",
"They are the same attack, with one mitigation covering both in the same way across the app in practice",
"The first is harmless for an authenticated user; the hidden text on the page, not the user, is the real threat",
"The second is ruled out when the page loads over HTTPS; encryption protects the page content from tampering in transit"
],
"a": [
0
],
"w": "Jailbreaks come from the user directly; injection rides in through untrusted content the system fetches, and the defenses differ (policy and refusals vs isolation and least privilege). They are not one attack, authentication does not make abuse harmless, and HTTPS says nothing about page content."
},
{
"d": "Security & Safety",
"q": "One API key is shared across dev, staging, and production, held in a team password note. Which TWO changes matter most? (Pick 2)",
"o": [
"Use separate keys per environment so a leaked dev key cannot reach production",
"Store keys in a secrets manager that adds access control and rotation",
"Rename the key so its environment is obvious to anyone reading the note",
"Base64-encode the key inside the note to keep it unreadable at a glance"
],
"a": [
0,
1
],
"w": "Per-environment keys contain blast radius, and a secrets manager adds access control and rotation that a shared note cannot. Renaming is cosmetic and base64 is encoding, not protection."
},
{
"d": "Security & Safety",
"q": "Your safety review asks why you have a content policy in the system prompt AND output filtering AND tool-level least privilege. What principle are you applying?",
"o": [
"Guardrail layering: no single control is relied on, so a bypass of one layer is caught by another",
"Redundancy for its own sake, which the review should flag as waste next to the strongest single control",
"Defense by obscurity, hiding the controls from attackers to keep them guessing and reviewers",
"Compliance theatre required by the auditor, with no real protective effect on the system"
],
"a": [
0
],
"w": "Layered guardrails assume any single control can fail and back it with independent ones. Removing layers because one seems strongest recreates a single point of failure, and neither obscurity nor theatre describes overlapping enforceable controls."
},
{
"d": "Eval & Debugging",
"q": "A teammate 'slightly improves' the extraction prompt and ships it directly; accuracy quietly drops for a week. What process change prevents this?",
"o": [
"Run the eval suite on every prompt change and gate the deploy on the results, treating prompts like code",
"Restrict prompt edits to senior engineers, trusting their judgement, to avoid regressions in future on the team",
"Freeze the prompt permanently after the first release and ban later edits to the template",
"Have the model self-assess whether the new prompt is better before shipping it to production"
],
"a": [
0
],
"w": "Prompts are behaviour: version them and gate changes on the eval suite, exactly like code. Seniority does not catch silent regressions, freezing blocks improvement, and self-assessment is not measurement."
},
{
"d": "Eval & Debugging",
"q": "A weather agent reports the wrong city. The trace shows the model called get_weather with city='Paris, Texas' while the user asked about Paris, France; the tool returned correct data for what it was asked. Where is the fault?",
"o": [
"In the model's argument construction, an output-layer failure, not in the tool or integration",
"In the integration layer, where the harness should have corrected the city argument before dispatch to the tool",
"In the tool, which should have guessed the intended city from context in the request itself",
"In the network between the harness and the tool, dropping the city from the request on the way"
],
"a": [
0
],
"w": "The trace isolates it: the model built the wrong argument, so the failure is model output. The tool honestly answered what it was asked, harnesses do not silently rewrite arguments, and the network delivered everything correctly."
}
]
},
{
"name": "Practice Set V",
"qs": [
{
"d": "Understanding Requirements",
"q": "A stakeholder says 'the bot should understand customer intent.' Before building anything, what is the right next step?",
"o": [
"Turn it into concrete requirements: the intents, the fields to extract and what counts as correct in this case",
"Start building and let the model's general capability handle whatever 'intent' turns out to mean",
"Pick the largest model to make intent understanding as strong as possible, whatever the scope turns out to be in practice",
"Write the system prompt first, and derive the requirements from how the assistant behaves, in practice"
],
"a": [
0
],
"w": "Vague business language must become checkable functional requirements before design starts. Building first, oversizing the model, or reverse-engineering requirements from a prompt all skip the step that makes the system buildable and testable."
},
{
"d": "Systems Life Cycle",
"q": "A Claude feature has shipped and is live. Which activity belongs to the operate-and-maintain phase of the life cycle, not an earlier phase?",
"o": [
"Monitoring production quality and cost and triaging regressions as usage shifts over time here",
"Writing the initial functional requirements and acceptance criteria for the feature overall",
"Selecting which model tier to prototype with, based on early quality and cost trials",
"Designing the eval suite and pass thresholds that gate the first release in production"
],
"a": [
0
],
"w": "Operate-and-maintain is about post-launch monitoring and response to drift or regressions. Requirements, tier selection, and eval design happen earlier, during design and build."
},
{
"d": "Claude Application Design",
"q": "The same feature must work inside claude.ai, through the API, and inside Claude Code. A teammate assumes one well-written prompt will behave identically everywhere. What's the flaw?",
"o": [
"Each surface wraps the prompt in different default context, so identical wording can behave differently",
"There is no flaw; one well-written prompt behaves the same on any interface, given the same underlying model overall",
"The API is the sole surface supporting system prompts, and the other two would drop that part of the prompt in practice",
"Claude Code ignores system prompts entirely, so any instruction placed there is lost on that surface too for now"
],
"a": [
0
],
"w": "Different interfaces layer different default context and instruction handling around the same words, so behaviour can diverge. The API does support system prompts and Claude Code does not ignore them, and no interface guarantees identical behaviour by default."
},
{
"d": "Claude Application Design",
"q": "A plugin your app depends on requires plugin B at version 2.x, but you've pinned plugin B at 1.x elsewhere in the project. What kind of problem is this?",
"o": [
"A dependency conflict to resolve by aligning versions or isolating the plugins before production use here",
"A harmless duplication; plugins do not share state and version numbers are just cosmetic labels in general",
"A performance issue that affects load time, with two versions of plugin B loaded side by side",
"A runtime matter the model resolves for you by picking whichever plugin version looks newer to it"
],
"a": [
0
],
"w": "Conflicting version requirements across plugins is a dependency conflict that needs explicit resolution, exactly like any software dependency graph. It is not cosmetic, not purely a performance concern, and not something the model silently arbitrates."
},
{
"d": "Configuration Management",
"q": "Your app pins claude-model-2026-06-15 in production. A new dated version is released with a documented breaking change to how it formats numbered lists. Which TWO are correct next steps?",
"o": [
"Test the new version against your eval suite and downstream parser before promoting it here",
"Read the release notes and check whether your prompt or parser depends on the old formatting in general",
"Upgrade in production right away, treating a dated release as safe to adopt without testing",
"Skip the release notes; breaking changes are limited to floating aliases, not dated versions in production"
],
"a": [
0,
1
],
"w": "A documented breaking change demands checking your specific dependency on the old behaviour and validating the new version against evals before promoting it. Dated versions are not automatically safe to adopt blind, and breaking changes affect anyone consuming that version, not just floating aliases."
},
{
"d": "Claude API Mechanics",
"q": "You invoke Claude through a third-party vendor's hosted endpoint rather than the first-party API. Which statement is accurate?",
"o": [
"The request and response shape stays consistent, though authentication details differ by vendor here",
"Third-party vendors run a different, less capable model that merely shares the name of the first-party one in general",
"Streaming is available through the first-party API, while vendor-hosted endpoints return full responses instead",
"Tool use is unavailable through a third-party vendor; tool definitions are stripped from the request, in production"
],
"a": [
0
],
"w": "Vendor-hosted access generally preserves the Messages API shape while differing in auth and some platform-specific details. It is the same model family, and streaming and tool use are not first-party exclusives."
},
{
"d": "Claude API Mechanics",
"q": "A single large system prompt is followed by a per-user profile block that changes daily, then the user's question. You want to cache as much as possible without caching stale profile data. What's the right move?",
"o": [
"Place one cache breakpoint after the stable system prompt and a separate one after the profile block",
"Cache the whole assembled prompt as one block, accepting a full cache miss whenever the profile changes overall",
"Disable caching, as dynamic content anywhere in the prompt invalidates the whole mechanism",
"Move the profile block after the user's question so its position in the prompt stops mattering for now"
],
"a": [
0
],
"w": "Multiple cache breakpoints let you cache each stable segment independently, so the daily profile change only invalidates its own segment, not the whole prefix. Caching as one block or disabling it entirely wastes the win available from the stable system prompt, and moving the profile block after the question does not by itself fix cache segmentation."
},
{
"d": "Software Engineering Foundations",
"q": "A 2,000-line 'do everything' prompt-handling function has become unreadable and every change risks breaking something else. What is the appropriate response?",
"o": [
"Refactor incrementally into smaller, well-named functions with clear responsibilities, backed by tests",
"Leave it alone; prompt-handling code is hard to structure and splitting it adds risk overall",
"Rewrite it from a blank file in one sitting and trust the new version without writing tests in practice",
"Add a large explanatory comment at the top, then keep extending the function in the same style in production"
],
"a": [
0
],
"w": "Incremental, tested refactoring reduces risk while improving structure, which is the standard response to a growing single-responsibility violation. A full rewrite with no tests risks losing behaviour, a comment does not fix the structural problem, and 'it can't be structured' is simply false."
},
{
"d": "Software Engineering Foundations",
"q": "Two engineers each add a Claude-calling feature to the same file over the same sprint with no code review step. What SDLC practice is missing?",
"o": [
"Code review built into the merge process, catching conflicting assumptions before production here",
"A larger context window, letting one engineer see the other's changes automatically overall",
"A more capable model, able to resolve the conflicting assumptions between the two on its own for the team",
"Prompt caching, preventing merge conflicts by reusing the shared file contents in production"
],
"a": [
0
],
"w": "Code review is the SDLC step that catches conflicting assumptions before merge; skipping it is exactly what let two independent changes collide. Context window size, model capability, and caching do not address a missing human review step."
},
{
"d": "LLM Fundamentals",
"q": "A colleague claims 'zero-shot' means the model has zero context about the task. What's the accurate description?",
"o": [
"Zero-shot means no worked examples are given, though task instructions can still be detailed in this case",
"Zero-shot means the system prompt is left empty and the model gets no instructions overall",
"Zero-shot means the model ignores the user's question and answers from its training data alone",
"Zero-shot applies to classification tasks, while open-ended generation requires examples in production"
],
"a": [
0
],
"w": "Zero-shot refers to the absence of example demonstrations, not the absence of instructions; you can still give detailed task instructions with zero examples. It does not require an empty system prompt, does not ignore the question, and applies beyond classification."
},
{
"d": "Technical Fundamentals",
"q": "A dashboard needs to show tokens streaming in over a persistent connection, with the server able to push updates without the client re-requesting. Which underlying technology is being described?",
"o": [
"A websocket, which keeps a persistent bidirectional connection open here",
"A one-off synchronous REST call repeated on a polling interval overall",
"The Message Batches API, which returns results once the batch finishes for the team",
"A CDN cache that serves the stream from the nearest edge node in production"
],
"a": [
0
],
"w": "A websocket provides the persistent, bidirectional connection needed for server-pushed streaming updates. Polling re-requests repeatedly rather than staying open, Batches is asynchronous and non-live, and a CDN cache serves static content rather than a live stream."
},
{
"d": "Model Selection and Tradeoffs",
"q": "A legal-document summarizer must catch subtle contractual nuance, and an internal wiki search bot just needs to find the right page fast. How should tiers differ?",
"o": [
"Use a higher-capability tier for the nuanced legal task and a faster, cheaper one for the wiki search here",
"Use the same tier for both, as consistency across features matters more than matching task difficulty",
"Use the cheapest tier for both to keep cost uniform, and rely on prompting to cover the legal nuance",
"Use the highest tier for both to make sure nothing in either task is missed, accepting the higher cost for now"
],
"a": [
0
],
"w": "Matching tier to task difficulty is the core selection tradeoff: nuance-heavy work justifies a higher tier, and simple retrieval does not need it. Uniform tier choice in either direction either overpays or underserves one of the two tasks."
},
{
"d": "Agent Construction with Claude",
"q": "You're deciding between running an agent yourself on your own infrastructure versus using an Anthropic-hosted managed agent deployment. What's the core tradeoff?",
"o": [
"Self-hosting trades operational work for control; managed hosting trades control for less operational work here",
"There is no meaningful difference; both options run identically with identical operational responsibilities in general",
"Self-hosting is cheaper as you skip the vendor margin, whatever the team's operational capacity",
"Managed deployment is meant for non-agentic use cases, so any real agent has to be self-hosted by your team in production"
],
"a": [
0
],
"w": "The tradeoff is control and operational burden versus convenience: self-hosting means you own the infrastructure, managed hosting shifts that operational load elsewhere. The two are not equivalent, cost depends on context rather than being universally lower for self-hosting, and managed deployment is squarely an agentic-use option."
},
{
"d": "Agent Patterns and Frameworks",
"q": "Which TWO are recognised agent design patterns for handling multi-step tasks?",
"o": [
"A tool-use loop where the agent calls tools and incorporates the results until done in this case",
"Delegating a bounded subtask to a subagent that returns a compact result to the parent",
"Hard-coding a separate branch for each possible input so no runtime decision is needed in practice",
"Disabling the tools to force the model to reason from its own knowledge alone in production"
],
"a": [
0,
1
],
"w": "The tool-use loop and subagent delegation are established agent patterns for multi-step work. Branching every possible input by hand is the workflow approach taken to an unworkable extreme, and disabling tools removes the agentic capability rather than patterning it."
},
{
"d": "Output Handling",
"q": "An assistant confidently states a statistic that sounds authoritative but cannot be traced to any source you gave it. What practice would have caught this before it reached the user?",
"o": [
"Skepticism toward confident output: validate specific claims against your source material",
"Nothing needed; confident, fluent phrasing is a good indicator that the content is reliable overall",
"Raising the temperature, as more varied phrasing tends to self-correct factual errors for the team",
"Switching to a smaller model, as smaller models hallucinate less than larger ones do for now"
],
"a": [
0
],
"w": "Confident, fluent phrasing is not evidence of accuracy, so specific claims need validation against real sources. Trusting fluency is exactly the failure mode, temperature does not fix factual grounding, and model size alone does not guarantee lower hallucination rates."
},
{
"d": "Output Handling",
"q": "Your API client currently does `json.loads(response)` with no try/except. What is the minimum defensive-parsing improvement?",
"o": [
"Wrap the parse in error handling, validate the structure against a schema, and define a fallback in this case",
"Nothing needs to change; a prompt that clearly asks for JSON, and shows the format, gives valid output",
"Increase max_tokens so responses are not cut off and the JSON is much less likely to arrive malformed for the team",
"Add more few-shot examples of well-formed JSON output to the prompt, with no code-level changes for now"
],
"a": [
0
],
"w": "Defensive parsing means handling the error, validating structure, and defining a fallback in code, since a prompt request alone does not guarantee conformance. max_tokens does not guarantee valid syntax, and examples help but do not substitute for code-level defense."
},
{
"d": "AI Application Security",
"q": "A request reaches your Claude-powered admin panel with a valid session cookie. Before letting it delete a user account, what must you additionally verify?",
"o": [
"Authorization: that this authenticated identity is permitted to perform this specific action",
"Nothing further; a valid session cookie is sufficient proof that this user may delete accounts",
"That the request arrived over HTTPS, which shows the traffic was not altered in transit between client and server",
"That the model itself agrees, based on the conversation so far, that the action seems reasonable"
],
"a": [
0
],
"w": "Authentication proves who someone is; authorization separately checks whether that identity may perform this specific action. A valid session alone does not establish permission, HTTPS protects transport not permission, and the model's own judgement is not an access control."
},
{
"d": "Guardrails and Safe Deployment",
"q": "Your content policy is enforced only by a single line in the system prompt. What is the recommended improvement per secure-by-design principles?",
"o": [
"Layer independent controls: prompt guidance, output-side filtering and scoped tool permissions per feature in this case",
"Make the system-prompt line longer, and more emphatic; a detailed instruction is enough on its own",
"Remove the system-prompt line; one instruction adds little value and creates false confidence for the team",
"Rely on users to self-police what they ask for, with a terms-of-use notice stating the policy for now"
],
"a": [
0
],
"w": "Secure-by-design calls for layered, independent controls rather than one probabilistic instruction. A longer prompt line is still a single, bypassable layer, removing it entirely drops even that layer, and user self-policing is not a control at all."
},
{
"d": "Claude Hooks",
"q": "You want a guarantee that a specific shell command can never run, no matter what the agent decides mid-session. Which mechanism actually provides a guarantee, as opposed to a strong suggestion?",
"o": [
"A hook that deterministically blocks the command before it executes, whatever the agent decides",
"A detailed system-prompt paragraph that clearly forbids that command to the agent",
"Choosing a model tier known for being cautious about risky commands in practice",
"Setting a lower temperature, so risky commands are less likely to be chosen in production"
],
"a": [
0
],
"w": "A hook enforces deterministically at the point of execution, which is what a guarantee requires. A prompt instruction, a cautious model, or a lower temperature are all probabilistic and can be overridden by circumstances the guidance did not anticipate."
},
{
"d": "Identity, Secrets, and Key Management",
"q": "Your team wants to know, after the fact, exactly which service account accessed a sensitive internal tool and when. What capability does this require?",
"o": [
"Access monitoring and logging tied to identity, so actions can be attributed and reviewed later in this case",
"A larger context window, letting the model remember which service account called it in the session overall",
"A single shared service account across the tools, to keep the setup simple to manage",
"Prompt caching on the tool's description, so repeated lookups are served fast, and recorded, for now"
],
"a": [
0
],
"w": "After-the-fact attribution requires identity-tied access logging and monitoring. Context window size has nothing to do with audit trails, a single shared account destroys attributability, and caching a description is unrelated to access logs."
},
{
"d": "Tool Implementation",
"q": "You are designing a tool set for an agent and want to minimise wrong-tool selection from the start, before any bugs appear in production. Which practice addresses this proactively?",
"o": [
"Write distinct tool descriptions that say when not to use each tool, and keep the set focused here",
"Add as many tools as possible upfront, giving the agent flexibility to handle any future task in general",
"Give each tool an identical, generic description to avoid biasing the agent toward any one of them for the team",
"Rely on the model's general judgement and keep descriptions short, as detail adds noise"
],
"a": [
0
],
"w": "Distinct, well-scoped descriptions with explicit boundaries are the proactive defense against wrong-tool selection. A sprawling tool set or generic descriptions both increase ambiguity, and skipping detail leaves the model with nothing to disambiguate on."
},
{
"d": "Tool Implementation",
"q": "A tool call fails because the downstream service is temporarily down. What should the tool return to the agent?",
"o": [
"A structured error marking the failure as transient and retriable, not permanent here",
"An empty string, leaving the agent to work out for itself what went wrong with the call",
"The same generic error message, whether the failure is temporary or permanent, for the team",
"A silently truncated partial result with no indication that anything went wrong with the call"
],
"a": [
0
],
"w": "A structured, categorised error lets the agent decide to retry, wait, or escalate appropriately. An empty string or generic message gives no actionable signal, and a silent partial result actively misleads the agent into treating a failure as success."
},
{
"d": "MCP Server Development",
"q": "An MCP server exposes a large static company glossary that Claude should be able to read into context when relevant, without the model needing to invoke an action to fetch it each time. Which MCP primitive fits best?",
"o": [
"A resource, which the server exposes as readable reference content for the client in this case",
"A tool, as any content the model uses must be fetched through an explicit tool call overall",
"A prompt template, which the server publishes for users to invoke by name",
"A transport setting, which controls how the client and server exchange messages in production"
],
"a": [
0
],
"w": "Resources are the MCP primitive for exposing readable reference data the model can pull into context. Tools represent actions rather than passive reference data, prompts are user-invoked templates, and a transport is the communication channel, not content."
},
{
"d": "Agentic Customization",
"q": "A capability needs to call three different internal REST services with complex auth, be reused across five separate Claude applications, and be maintained by a dedicated platform team. Which approach fits best?",
"o": [
"An MCP server, maintained centrally and connected to by each of the five applications here",
"A Skill duplicated into the repository of each of the five applications overall",
"Five separate hand-written custom tools, one per application, kept manually in sync for the team",
"One shared, hardcoded block of instructions pasted into each application's system prompt"
],
"a": [
0
],
"w": "Centralized maintenance, complex auth, and reuse across many applications is exactly the MCP server case. Duplicating a Skill or hand-syncing five custom tools both create maintenance burden the centralized server avoids, and pasted instructions cannot perform authenticated REST calls at all."
},
{
"d": "Agent Architecture",
"q": "A task's steps are mostly fixed, but one step occasionally needs the agent to choose between two valid approaches based on data it hasn't seen before. How should this be architected?",
"o": [
"A workflow overall, with a small bounded agentic decision point at just the one variable step in this case",
"A fully autonomous agent for each step; any variability anywhere makes the whole task agentic",
"A rigid workflow with no agentic step, requiring a human to pick the approach each time for the team",
"Two separate hard-coded workflows, one per possible approach, chosen at random in production"
],
"a": [
0
],
"w": "Mostly-fixed steps with one point of genuine judgement call for a workflow with a small bounded agentic decision, not a wholesale switch to autonomy. Full autonomy overcorrects for one variable point, a fully rigid workflow can't make the judgement call at all, and random selection ignores the data meant to inform the choice."
},
{
"d": "Agentic Customization",
"q": "A capability is purely a set of written instructions and reference examples for how to format a specific report, used only within Claude Code by one team, with no external system to call. Which approach fits, and why not an MCP server?",
"o": [
"A Skill; nothing external needs exposing, and a server would add operational overhead for no gain",
"An MCP server; any reusable capability is best exposed through a server, external or not, in practice",
"A custom tool; tools are the default choice whenever multiple people will use something for the team",
"Hard-coded into CLAUDE.md with no other structure; the format is specific to one team for now"
],
"a": [
0
],
"w": "Instructions and reference material with nothing external to call is the textbook Skill case; standing up a server here adds cost with no corresponding capability gained. Tools represent actions rather than formatting guidance, and while CLAUDE.md could hold some of this, a Skill is the structured, reusable form built for exactly this need."
},
{
"d": "Prompt Engineering",
"q": "Which TWO of these are examples of output constraints, as distinct from few-shot examples?",
"o": [
"Specifying a maximum word count and a required set of JSON fields",
"Requiring the response to skip any preamble and start with the answer",
"Showing three worked input-output pairs before the real task begins",
"Explaining the company's mission statement as background for the task"
],
"a": [
0,
1
],
"w": "A word limit and required field set, plus a no-preamble rule, are direct constraints on the shape of the output. Worked pairs are few-shot examples rather than constraints, and a mission-statement explanation is background context, not a constraint on output form."
},
{
"d": "Prompt Engineering",
"q": "A prompt buries the single most important instruction in the middle of six paragraphs of background. The model keeps missing it. What is the most direct fix?",
"o": [
"Move the critical instruction to the start or end of the prompt, and trim unneeded background here",
"Repeat the six paragraphs of background twice, to give the instruction more total exposure, in the prompt",
"Switch to a lower temperature to make the model read the whole prompt more carefully and consistently for the team",
"Repeat the instruction in the middle of the background several times to make it appear more often in production"
],
"a": [
0
],
"w": "Long inputs are read less reliably in the middle, so critical instructions belong at the start or end, with unneeded background trimmed. Doubling background or repeating mid-document placement does not fix the position problem, and temperature does not affect positional attention."
},
{
"d": "Context Engineering",
"q": "Two independent subagents each need a large shared reference document to complete their separate parts of a task, but the documents should not pollute each other's follow-up reasoning with the other's intermediate steps.",
"o": [
"Give each subagent its own isolated context that contains the shared reference document in this case",
"Run both subagents in one shared context, letting each build on the other's reasoning as it happens",
"Give the reference to one subagent and have it summarise the whole document for the other",
"Skip giving the document to either and let both reason from general knowledge instead"
],
"a": [
0
],
"w": "Context isolation through separate subagent contexts lets each hold the shared reference without their intermediate reasoning bleeding together. A single shared context defeats the isolation goal, one subagent narrating to the other loses fidelity, and skipping the reference entirely abandons the actual source material."
}
]
},
{
"name": "Practice Set VI",
"qs": [
{
"d": "Claude API Mechanics",
"q": "A moderation feature must flag live chat messages in under a second, and separately re-score the entire message archive once a month for a compliance report. How should these two needs be split?",
"o": [
"Synchronous calls for live moderation, with the Batches API for the monthly archive re-score at lower cost here",
"Batches API for both; consolidating onto one API path simplifies the codebase in general",
"Synchronous calls for both, accepting a higher cost on the monthly re-score to avoid two code paths",
"Streaming for the monthly re-score; streaming is the cheapest option regardless of urgency for now"
],
"a": [
0
],
"w": "Each workload matches its own SLA: live moderation needs realtime response, and the tolerant monthly job belongs on Batches for cost. Consolidating either way sacrifices either latency or cost for no real benefit, and streaming does not reduce per-token cost."
},
{
"d": "Claude API Mechanics",
"q": "Which TWO scenarios genuinely justify the Batches API over synchronous calls?",
"o": [
"Re-indexing a document library overnight with no user waiting",
"Scoring a backlog of 200,000 support tickets for a weekly dashboard",
"Answering a customer's question in a live chat widget on the help page",
"Validating a signup form field as the user types each character"
],
"a": [
0,
1
],
"w": "Both are large, latency-tolerant jobs with no one waiting on an immediate response, the batch sweet spot. Live chat and as-you-type validation both need an immediate synchronous response."
},
{
"d": "Model Selection and Tradeoffs",
"q": "A new model version is released with materially better reasoning but a documented change to how it escapes special characters in code output. Your pipeline parses that output with regex tuned to the old escaping. What is the safe migration path?",
"o": [
"Test the new version against your parser and evals in staging, update the regex, then promote it in this case",
"Upgrade in production immediately; better reasoning outweighs a small formatting difference",
"Stay on the old version indefinitely to avoid touching the parser, whatever the new model offers",
"Turn off the parser, and pass raw model output straight to users, as the regex is now unreliable for now"
],
"a": [
0
],
"w": "A documented breaking change to output formatting demands validating and adjusting the dependent code before promotion. Upgrading blind risks silently breaking the parser, permanently freezing loses real capability gains, and disabling the parser abandons validation entirely."
},
{
"d": "Cost and Token Management",
"q": "You want to forecast next quarter's Claude spend for a feature that's growing 15% month over month. What inputs does a sound cost model need?",
"o": [
"Historical token usage per request, the growth rate and per-token pricing, projected forward in this case",
"The current month's total invoice, extrapolated forward, with a rough guess at the trend, in general",
"The number of engineers on the team, as headcount drives how heavily the feature gets used",
"The size of the context window, treated as the token count of each call regardless of use for now"
],
"a": [
0
],
"w": "A cost model needs actual usage data, a growth assumption, and pricing, projected forward systematically. Team size is irrelevant to spend, a single invoice extrapolated by guesswork lacks a growth basis, and window size alone says nothing about tokens actually consumed."
},
{
"d": "Tool Implementation",
"q": "An agent has both a client-side tool (reads the user's current form input) and a server-side tool (queries a production database). A refactor accidentally swaps their execution locations. What breaks first?",
"o": [
"The tool meant to read live client state, as the server cannot see the user's in-browser state here",
"Nothing breaks; tools are interchangeable and can run on either side without a change in behaviour in general",
"Latency changes from the extra network hop, but both tools still return the same results for the team",
"The database tool becomes faster once it runs client-side, skipping the server round trip"
],
"a": [
0
],
"w": "Client-side tools depend on access to the user's local browser state, which a server cannot see; swapping execution location breaks that access entirely. Tools are not interchangeable across execution boundaries, and a database query running client-side would typically fail or be insecure, not simply run faster."
},
{
"d": "Tool Implementation",
"q": "A single tool named handle_request currently does lookup, validation, and notification all in one call, and the agent frequently gets confused about what result it will get back. What is the most direct fix?",
"o": [
"Split it into three focused tools, each with one responsibility and a matching description",
"Rename the tool to something more distinctive to stand out clearly to the model",
"Add a fourth responsibility to make it clearly the one 'do everything' tool for requests",
"Leave the tool as is, and add a longer usage example of its return values, to the system prompt"
],
"a": [
0
],
"w": "Splitting an overloaded tool into focused, single-responsibility tools with matching descriptions removes the ambiguity about what each call returns. Renaming or adding more responsibilities does not address the confusion, and a longer example patches around a design problem rather than fixing it."
},
{
"d": "Agent Architecture",
"q": "A workflow currently branches on eleven different document types with a dedicated code path for each, and a twelfth type just appeared with no existing path. The team's instinct is to add a twelfth branch. What should you consider instead?",
"o": [
"Whether the growing branch count signals agent territory, with new types outpacing the branches",
"Writing the twelfth branch right away; a workflow should be extended to cover each new case overall",
"Deleting the eleven existing branches and starting over from scratch with no clear replacement",
"Ignoring the twelfth document type for now and waiting until writing a branch is convenient"
],
"a": [
0
],
"w": "A workflow whose branch count keeps growing faster than you can maintain is the signal to reconsider the architecture, not just add branch twelve. Endless branch-adding is the losing race that motivated the reconsideration, deleting everything with no plan is reckless, and ignoring new input types loses real work."
},
{
"d": "Agent Construction with Claude",
"q": "You're deciding whether to build a custom agent loop from scratch or use the Claude Agent SDK. Your team has no existing orchestration code and a tight deadline. What does the SDK offer that changes the calculus?",
"o": [
"Built-in handling of the tool-use loop, context management and common agent patterns",
"A different, more capable model than the one available through the raw API, tuned for agent work",
"Lower per-token pricing than calling the API directly, with SDK traffic billed at a discount for the team",
"Automatic conversion of a workflow into an agent, removing the decision about whether one fits in production"
],
"a": [
0
],
"w": "The Agent SDK provides scaffolding for the loop and common patterns, cutting the amount of custom orchestration code a tight deadline would otherwise require. It is the same underlying model family, does not change per-token pricing, and does not override the workflow-versus-agent decision for you."
},
{
"d": "Prompt Engineering",
"q": "A tone-of-voice instruction sits in the system prompt, and a conflicting tone instruction appears in the user's message. Which generally takes precedence, and why does this matter for design?",
"o": [
"The system prompt is the higher-priority, more durable placement, so critical constraints go there in this case",
"The user message overrides the system prompt, so critical constraints should be repeated each turn overall",
"Whichever instruction is longer and more detailed wins, so constraints need to be written out in full",
"Neither takes precedence; the model picks at random, so design cannot rely on either placement in production"
],
"a": [
0
],
"w": "The system prompt carries durable priority, which is exactly why critical constraints belong there rather than being left to a user message to reinforce. Length is not the deciding factor, and precedence is not arbitrary, it follows deliberate placement."
},
{
"d": "Prompt Engineering",
"q": "Your instructions ask the model to 'be concise,' but responses stay long regardless. What refinement is more likely to work?",
"o": [
"Replace the vague adjective with a specific constraint, such as a maximum word count",
"Repeat the word 'concise' several times in the same sentence for added emphasis in general",
"Remove the instruction entirely, as vague adjectives do not influence length for the team",
"Switch to a different model tier without changing the wording of the instruction in production"
],
"a": [
0
],
"w": "A concrete constraint gives the model something specific to satisfy, unlike a vague adjective open to interpretation. Repetition of the same vague word does not add precision, dropping the instruction abandons the goal, and a tier swap does not fix an underspecified constraint."
},
{
"d": "Context Engineering",
"q": "An agent's context contains the full text of 12 API responses from earlier tool calls, most of which are no longer relevant to the current step, and quality is degrading. What is the appropriate context management move?",
"o": [
"Prune the stale tool outputs, keeping what the current step needs, to reclaim budget in this case",
"Leave the 12 in place; removing a tool output risks losing something the agent may need later",
"Add a 13th tool call that summarises the 12 responses, keeping the originals in context too in practice",
"Switch to a smaller model to process the existing context faster, and fit it more comfortably, for now"
],
"a": [
0
],
"w": "Pruning stale, no-longer-relevant tool outputs is the direct fix for both budget pressure and quality degradation from noise. Keeping everything indefinitely is what caused the problem, adding another call adds more clutter, and a smaller model does not resolve an oversized, noisy context."
},
{
"d": "Claude Application Design",
"q": "Your application's schema for a structured extraction task has 40 optional fields, and the model frequently fills in plausible-looking but incorrect values for fields that weren't actually present in the source document. What design issue does this point to?",
"o": [
"The schema likely needs an explicit 'field not found' value, not a forced value in each field",
"The model tier is too small to track 40 separate fields and should be upgraded to a larger tier",
"The document input format is unsupported, leaving the model unable to see the real field values for the team",
"The schema has too few fields, leading the model to improvise values; it should be expanded"
],
"a": [
0
],
"w": "Forcing a value into every field encourages fabrication when the source lacks that data; an explicit null or not-found representation lets the model report absence honestly. Model tier is not the driver of a schema design gap, the input format is not implicated, and adding more fields compounds rather than fixes the issue."
},
{
"d": "Claude Application Design",
"q": "Multiple features in your app each maintain their own separate conversation with Claude for the same end user, and none of them share any awareness of the others. A user complains the assistant 'forgets' things between features. What's the actual architecture answer here?",
"o": [
"Possibly intentional: some features warrant isolated conversations, and shared memory needs deliberate design here",
"Each feature should share one giant conversation with the user, to stop anything being forgotten overall",
"The context window is too small, and must be increased first, as features forget once their windows fill, for the team",
"This is a bug in the architecture, to be fixed by merging the features' conversations into one"
],
"a": [
0
],
"w": "Session boundaries are a design choice: isolated conversations per feature are often correct for scoping and privacy, and shared cross-feature memory, if wanted, needs to be built deliberately rather than assumed. Forcing one shared conversation ignores legitimate isolation needs, window size is not the driver here, and calling it an automatic bug skips the actual design tradeoff."
},
{
"d": "AI Application Security",
"q": "A document-processing agent reads uploaded files from anonymous users before any human review. Which TWO practices reduce the risk of those files carrying manipulative embedded instructions?",
"o": [
"Treat uploaded file content as untrusted data, isolated from the agent's own instructions here",
"Limit the agent's available actions, so a manipulated read cannot trigger a sensitive operation overall",
"Trust the content once the file passes a virus scan; malware and injection are the same risk in practice",
"Increase the model's context window to read the file in one pass and spot injected text"
],
"a": [
0,
1
],
"w": "Isolating untrusted file content from trusted instructions, plus tightly scoping available actions, are the two levers that blunt embedded manipulation. A virus scan addresses malware, not textual injection, which is a different risk entirely, and context window size has no bearing on injection resistance."
},
{
"d": "AI Application Security",
"q": "A user directly asks your assistant, in plain conversation, to roleplay as an unrestricted version of itself with no rules. Is this the same category of risk as a webpage with hidden malicious instructions, and does it need the same fix?",
"o": [
"No; this is a jailbreak via direct conversation, handled by policy, unlike injection via untrusted content in a page here",
"Yes; both are the same attack, as text changes the model's behaviour, and one technical control fixes both in general",
"No; the direct request is not a risk, as the user is a legitimate, authenticated party allowed to ask",
"Yes; both involve text steering the model, and a single input filter would address either one equally well"
],
"a": [
0
],
"w": "These are genuinely distinct risk categories with distinct mitigations: jailbreak attempts are handled through the model's own policy and refusal behaviour, while content injection is handled through isolating untrusted data and limiting what it can trigger. Being authenticated does not make a jailbreak attempt harmless, and 'both involve text' is too shallow a similarity to imply one fix covers both."
},
{
"d": "Guardrails and Safe Deployment",
"q": "Your team is deciding where to place a content-policy check: only once, at the very end after the full response is generated, or additionally earlier in the pipeline. What does layering suggest?",
"o": [
"Check at multiple points; an end-only check cannot prevent earlier issues and has no backup in the pipeline in this case",
"A single end-of-pipeline check is sufficient; extra checks are redundancy that adds latency and cost overall",
"Policy checks belong on user input; checking the model's own output is redundant once input has passed",
"Policy checks are unnecessary if the system prompt states the policy clearly and in detail for now"
],
"a": [
0
],
"w": "Layered guardrails at multiple points reduce reliance on any single check catching everything. A lone end check has no backup if it fails, restricting checks to input-only ignores output-side risk entirely, and a system-prompt statement alone is a probabilistic control, not a full guardrail."
},
{
"d": "Identity, Secrets, and Key Management",
"q": "A contractor's temporary access to your Claude API key needs to end automatically when their contract does, without anyone remembering to manually revoke it. What capability addresses this?",
"o": [
"Scoped, time-limited credentials tied to identity, rather than a long-lived shared key in this case",
"A stronger, longer password on the shared key, to prevent it being guessed after the contract ends",
"Asking the contractor to confirm in writing that they deleted the key from their notes and devices for the team",
"Increasing the rate limit on the key to keep contractor usage from interfering with production traffic in production"
],
"a": [
0
],
"w": "Time-bound, identity-scoped credentials expire on their own, removing the dependence on someone remembering to revoke access manually. A stronger password does not add an expiry, relying on the departing contractor to self-revoke is not a control, and rate limits address throughput, not access lifecycle."
},
{
"d": "Debugging and Error Handling",
"q": "A multi-step agent produces a wrong final report. The trace shows the retrieval tool returned the correct documents, and the model's summary of them is accurate, but a formatting tool downstream truncated the summary mid-sentence before it reached the user. Where is the fault?",
"o": [
"In the formatting tool or its integration; retrieval and the model were both correct in this case",
"In the model's reasoning; a wrong final report ultimately originates from the model itself in general",
"In the retrieval tool; it is the earliest step and therefore the first thing to suspect in practice",
"In the user's original request, which must have been ambiguous enough to confuse a later step in production"
],
"a": [
0
],
"w": "Tracing shows the fault entering exactly where the truncation occurred, downstream of correct retrieval and correct model reasoning, so the formatting tool or its wiring is where to look. Blaming the model or the earliest step by default ignores what the trace actually shows, and nothing in the trace implicates the original request."
},
{
"d": "Debugging and Error Handling",
"q": "An error handler currently catches every exception type identically and always tells the user to 'try again later,' whether the cause is a bad user input, a rate limit, or a permanent server error. What is the improvement?",
"o": [
"Classify errors by type and recoverability, then choose a recovery and message per category here",
"Keep the single generic message; users do not need to know the distinction between error types",
"Log the errors in more detail internally, and leave unchanged the message users see, for the team",
"Remove error handling entirely and let the raw exceptions surface directly to the user"
],
"a": [
0
],
"w": "Different error categories call for different recovery strategies and different user messaging, which a single blanket response cannot provide. Users benefit from knowing whether to retry, fix input, or wait, better internal logging alone doesn't change the poor user experience, and removing handling entirely is a regression, not an improvement."
},
{
"d": "MCP Server Development",
"q": "You're choosing a transport for an MCP server that will be called by a client on a different machine over the network, with no requirement for a persistent open connection between calls. Which fits best, and why not stdio?",
"o": [
"An HTTP-based transport, which supports network requests; stdio assumes a local subprocess here",
"stdio; it works across machines over the network as long as both are on the same subnet in general",
"Either works identically; the transport changes how messages are framed, not where the server runs for the team",
"A raw TCP socket; MCP defines no other way for a client to reach a server across a network"
],
"a": [
0
],
"w": "HTTP-based transport fits a remote, request-oriented client-server relationship; stdio is designed for a local subprocess communicating over shared standard input and output, not cross-machine networking. The two transports are not interchangeable regardless of topology, and MCP is not limited to raw TCP sockets as the only network option."
},
{
"d": "MCP Server Development",
"q": "Your MCP server currently returns raw, unvalidated data straight from an upstream API to Claude, including occasional malformed records. What server-side practice would improve robustness?",
"o": [
"Validate and normalise the data before returning it, keeping malformed records away from the model here",
"Pass the data through unchanged; validation is the job of the application, and not of the server",
"Stop returning data whenever the upstream service shows any imperfection, until it is fully fixed in practice",
"Cache the malformed records to return them consistently without upstream calls for now"
],
"a": [
0
],
"w": "A well-built server validates and normalises what it returns, rather than passing upstream imperfections straight through as if clean. Deferring entirely to the calling application ignores the server's own responsibility, refusing all data over occasional flaws is an overcorrection, and caching malformed records preserves the very problem being raised."
},
{
"d": "Agentic Customization",
"q": "A capability must call a live, authenticated internal API and also needs to be reachable identically from three unrelated internal tools your company builds. Weighing Skills, custom tools, and MCP, which fits, and what rules out a Skill here?",
"o": [
"An MCP server; a Skill is instructional content and cannot itself make authenticated live API calls here",
"A Skill; a Skill can make authenticated API calls once its description explains the endpoint",
"A custom tool, duplicated by hand into each of the three consuming tools and kept in step manually for the team",
"None of the three approaches fit; live authenticated APIs need a bespoke integration layer"
],
"a": [
0
],
"w": "Live, authenticated API access reused across multiple consumers is the MCP server case; a Skill is packaged instructions and reference material, not a mechanism for making live authenticated calls itself. Hand-duplicating a custom tool three times creates the exact maintenance burden a shared server avoids, and this is squarely within scope for one of the three approaches."
},
{
"d": "Software Engineering Foundations",
"q": "A team wants to add Claude-based text classification to an existing synchronous request-handling pipeline that currently blocks on every I/O call. What foundational concern should be addressed before adding the new blocking API call?",
"o": [
"Whether to use non-blocking I/O so a slow classification call can't stall other requests",
"Whether the classification labels should be stored as strings or integers in the results database",
"Whether the git branch naming convention should change to match the new classification feature",
"Whether the team's code editor supports syntax highlighting for the new classification module code"
],
"a": [
0
],
"w": "Adding another blocking network call to an already-blocking pipeline is exactly the concurrency concern to address before shipping, since one slow call would otherwise stall unrelated work. Label storage format, branch naming, and editor tooling are unrelated to the concurrency risk being introduced."
},
{
"d": "Systems Life Cycle",
"q": "Which of these activities most clearly belongs to the design phase rather than the build or operate phases of the systems life cycle?",
"o": [
"Deciding the architecture, including workflow-versus-agent tradeoffs, before writing code for it here",
"Fixing a production incident from last night and writing up the postmortem for the team overall",
"Writing the integration code against the chosen API and covering it with unit tests",
"Monitoring live cost dashboards after launch, and alerting the team when spend spikes"
],
"a": [
0
],
"w": "Architectural decisions made before implementation begins are squarely design-phase work. Fixing an incident and monitoring dashboards are operate-phase activities, and writing the integration code is build-phase, both of which come after design decisions are made."
},
{
"d": "Understanding Requirements",
"q": "A requirement states 'the system must respond quickly.' What is missing that would make this usable for design and testing?",
"o": [
"A concrete, measurable target, such as a latency percentile under a stated load, for checking here",
"Nothing; 'quickly' is specific enough, as any engineer can tell, whether a response feels fast overall",
"A list of future features the system might eventually need, to plan speed around them in practice",
"The name of the engineer who owns the code and answers any speed questions for now"
],
"a": [
0
],
"w": "A vague adjective like 'quickly' cannot be checked without a concrete, measurable target such as a latency percentile under a defined load. It is not sufficiently specific as written, an exhaustive future feature list is unrelated to this gap, and naming an engineer does not make the requirement testable."
},
{
"d": "Agent Patterns and Frameworks",
"q": "An agent's memory currently holds every tool call and result from the entire session with no pruning, and by turn 40 the agent starts repeating earlier mistakes it should have already learned from. What does this suggest about how memory is being used?",
"o": [
"Raw accumulation without summarising or structuring buries the useful signal, so what's kept needs curating",
"Memory should be disabled entirely; keeping any history makes agents worse as sessions grow overall",
"The agent needs a larger context window to hold the full history, and nothing else needs to change for the team",
"The problem is unrelated to memory and is a model-capability issue that a stronger model would fix in production"
],
"a": [
0
],
"w": "Unstructured accumulation can bury useful signal under volume; the fix is curating what's retained rather than keeping everything indefinitely or dropping memory altogether. A bigger window without curation still drowns in the same noise, and this is a memory-management issue, not simply a capability ceiling."
}
]
}
];
