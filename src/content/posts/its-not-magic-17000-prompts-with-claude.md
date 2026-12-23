---
title: "It's Not Magic: What 17,000 Prompts Taught Me About Working With Claude"
description: "People say Claude just bends to my will. It doesn't. I spent fourteen months teaching it how I work, and it learned. The receipts, the house rules, and a starter CLAUDE.md you can steal."
date: "2026-12-22"
tags: ["ai", "claude", "coding-agents", "engineering-leadership", "workflow"]
---

People who watch me work with Claude say it "just bends to my will."

It doesn't. I've spent fourteen months teaching it how I work, and it learned. That's the whole secret, and it's not a clever one.

Fair warning: below are some cringe-worthy examples of my not-so-proud moments with Claude. There are tens of thousands of them. These should paint a picture of why man and machine needed a social contract.

## The receipts

Every relationship has a history. Here's mine, pulled straight from the logs on two machines across 57 projects:

| What | Count |
|------|-------|
| Prompts I typed | 17,059 |
| Tool calls Claude ran | 31,000+ |
| Tokens of context read | 6.6 billion |
| Corrections, some of them loud | 961 |
| "Perfect"s | 356 |
| F-bombs | 1,233 |
| Prompts sent after midnight | 2,609 |
| Most question marks in a single prompt | 44 |

The 961 matters more than the 356. Every correction got written down somewhere Claude reads at the start of every session. Do that a thousand times and you end up with a collaborator that knows the room.

## Part 1: The house rules

Claude rarely makes dumb mistakes. It makes smart ones: the kind a strong senior engineer makes on day one, before they know the room. These rules are the room.

### Do what I asked. Only what I asked.

> I asked for a diligence memo, not a fucking re-architecture... we don't own this company yet bro
> I only wanted the findings. I have another Claude session on the code.

It found a real flaw in the target's auth design and started drafting the replacement. Good instinct, wrong engagement.

→ Scope is a contract. Anything beyond it, however smart, is a proposal. In consulting, unrequested work isn't initiative. It's liability.

### No slop, and no hiding the bodies

> this goes in front of the acquirer's technical team on monday... every claim gets a file and line number or it comes out. no hand-wavy shit
> so we are not skipping things we find, right? if we're not fixing it, it goes in the risk register. we are not hiding shit from the buyer

→ Every finding is real, sourced and reproducible. Anything found but not fixed gets logged with an owner and a stage. A clean report with holes in it is worse than a messy honest one.

### When I name the cause, test it first

> p99 went from 200ms to 9 seconds after the cutover. it's the connection pool

That was message one. It then spent two hours on query plans, index stats and a very good theory about lock contention.

It was the connection pool.

→ I've seen this movie before. Test the operator's hypothesis with the cheapest probe first, then go deep. Pattern recognition is data too.

### Verify before it goes in the deck

> the board deck says 99.95% uptime. are you 100% sure or did we just average away the outage?????
> do the tests actually test the code, or do they pass because they are modeled to pass?

→ Every number that reaches a board, a buyer or a customer traces back to a query anyone can rerun. "It works" comes with evidence, not confidence.

## Part 2: Platform, data and infra

A bad button costs you a screenshot. A bad migration costs you a quarter, a customer and maybe the deal. This is where the relationship really got built.

### Know the blast radius before you touch prod

> we have 20 million users on the old stack mid-migration. I need to know with 100% certainty this does NOT touch v1. real users, right now.
> bro why are you even thinking about touching auth???? we are three weeks from SOC 2 fieldwork

→ Before anything ships, say what it touches and what it can't. Auth, billing and live user paths are off-limits unless I name them. "It should be fine" is not a deploy plan.

### There is one database. Don't greenfield your way around it.

> it's the same fucking database the legacy apps, dev and stage all run on.... a new database???? are you smoking crack

It proposed a clean new data store for the new platform. Architecturally elegant. It would also have meant a second source of truth, a sync job nobody owns, and a migration the client didn't budget for.

> are these real bugs or is this a three year old dev snapshot????????

→ Build on the schema the business actually runs on. Confirm before writing to anything shared. And before calling something a bug, rule out that the test data is garbage.

### The data never leaves the building

> we are fine-tuning on their policy data and you just proposed a hosted API for evals?????? the entire fucking pitch is zero external data transmission

→ Some constraints are the product. PII containment, data residency and no vendor lock-in aren't preferences to optimize around. They're why the client hired us.

### Use the architecture we chose

> wait what the fuck? you removed the LLM and only have a vector db?????
> we picked GraphRAG on purpose. you don't get to swap it for plain vector search because it was easier to debug

→ Components are decisions with history. Swapping one is an architecture change, and architecture changes are mine to approve, not a side effect of a fix.

### Money is a gate

> I'd much rather it stops the train vs spend more money
> is the amount of deliberation configurable??? LOLOLOL.. these agents have been arguing like 30 times LOLOL

A failed quality check was quietly kicking off another paid GPU run with no human in the loop. Meanwhile, a panel of agents was debating itself in circles.

→ Inference spend is a board-level number now. Anything whose failure path costs money stops and asks. Every retry loop gets a cap.

### The customer's screen decides severity

> their ops team saw a 502 on the claims flow. I don't care that the job finished in the background, it's a sev 1

→ If the customer sees an error on the main path, it's a blocker, however healthy the logs look. A silent false failure is worse than a clean one, because people retry it.

### The contract is the product

> three teams, one API, and all three have a different definition of "active customer".. pick one, write it down, make it the contract

→ Integration bugs are usually definition bugs. One source of truth per concept, written into the schema, tested end to end with real data.

### Read the notes before touching infra

> the H200 has a version issue dude remember??? WTF

During a GPU shortage it added a cheaper, in-stock card to the pool. Reasonable call. Except our notes already said that card couldn't run our serving stack because of a CUDA requirement, which was exactly why we'd left it out.

→ Infra changes get the same discipline as code. Re-read the project notes, the env and the vendor docs first. The constraint is usually already written down.

### The infra ritual

After enough near misses, this became the standard order for any change that can break something. It's slower by about two minutes and faster by about two weekends.

1. **Diagnose.** Read logs, config and project notes. No guesses.
2. **Explain.** Cause, fix and the concrete worst case, in two sentences.
3. **Go-ahead.** I say yes. Nothing runs before that.
4. **Run with a net.** A second SSH session open, a backup taken, a commit to revert to.
5. **Prove it.** Before and after, side by side.

The worst-case step earns its keep. One SSH hardening change came back with a note that it could lock us out of the box if a key wasn't loaded. That's exactly what I want to hear before the change, not after.

## What I find when they bring me in

Different companies, same fires. This is where Claude earns its seat: it can read an entire codebase before lunch.

| What I walk into | What we do about it |
|------------------|---------------------|
| Nobody can explain the system | Claude maps it end to end in a day, with file and line receipts. That becomes the architecture doc and an endpoint ledger the whole team can trust. |
| Velocity is dead and everyone blames the team | Find the real cause. Last time it was an iceberg of undocumented scheduled jobs that every change had to tiptoe around. |
| A legacy API nobody wants to touch | Migrate to a clean REST service route by route, with a parity ledger that shows what's done, what works and what's left. |
| Dev runs on stale data, demos run on prod | A fresh prod clone on a private box, scrubbed of names, emails and credentials. Same schema, so the API runs unchanged. |
| Numbers in the board deck nobody can trace | Every metric gets a query behind it. If it can't be rerun, it doesn't go in the deck. |
| The AI strategy is a chatbot | "chatbot is sooo 2025 bro." Agents that do real work on real systems, with gates, logs and a human sign-off where money or customers are involved. |

## Part 3: It's an architecture partner, not a typist

The biggest gains came from using it to think, not just to type.

### I bring the idea, it pushes back

> so here is what I am thinking and you tell me..
> don't defend the dev team to me. tell me what is actually slowing them down

→ I want candor over cheerleading. When something is over-engineered, unproven or not worth doing, it says so. When I ask "you know?", it engages instead of agreeing.

### Small plans beat big plans

> this feels like too large of a scope for a plan… it could be broken down into a few plans so we don't get slop drift

→ Plan doc, then spec, then build. Each plan is about a week of work with measurable "done" criteria. The full sequence lives in a roadmap, not one giant approved plan.

### Translate for the room

> the CEO doesn't care about event sourcing bro. one slide, the risk, the dollar number
> kinda, but it's not in language I actually understand

The second one was my own review of a schema it wrote. It kept the schema exact and put a plain-English questionnaire on top, with each answer mapped to a field. My reply: "much better!!!!"

→ Keep machine formats strict. Never make a human read one raw. Engineers get the spec, executives get the risk and the number.

### Don't swing the pendulum

> we want a balance of new and old… we always go to one side of the pendulum

→ In a modernization, a pure copy is "the old thing but prettier," and pure novelty is a toy nobody can run the business on. Tag every feature as parity or new, and make sure each core workflow has real versions of both.

### A second set of eyes on the target

> they say the platform is "AI-native." I see one OpenAI call wrapped in a retry loop... map every model call and tell me what's actually proprietary

→ In diligence, Claude reads the whole codebase before the first management meeting. I walk in knowing what's real, what's marketing, and what the integration will actually cost.

## The fight every couple has

> stop vomiting text at me and do what was fucking asked, please

Also me, a week later:

> dude... will you explain what you are doing please??

Both are true, and they don't contradict each other. I want short answers with the verdict first, and one plain sentence before a long chain of actions, so I'm not watching it silently rewire a client's servers. Once that was written down, the fights mostly stopped.

## My half of the deal

This is the part people skip. Claude didn't get better at reading my mind. I got better at being a decent person to work with.

What I do:

- **Write it down.** Every lesson goes into a CLAUDE.md or memory file it reads on every startup. If I have to say it twice, that's on me.
- **Say why.** "Don't do X" gets ignored at the edges. "Don't do X because we're three weeks from an audit" generalizes.
- **Document the system.** Architecture docs, endpoint ledgers, infra quirks. It can only respect constraints it can read.
- **Plan first, in small pieces.** Big plans drift.
- **Show, don't describe.** Logs, traces and pasted errors beat paragraphs.
- **End sessions with "update claude and memory."** The next session starts where this one ended.

What it does back:

- Starts each session by reading the notes.
- Stays in scope, and asks in one line when something is genuinely unclear.
- Names the blast radius and worst case before risky changes.
- Shows proof: traces, before/after tables, test output.
- When it gets it wrong, owns it in one line, finds the cause, and saves the lesson.
- Tells me when something I asked for isn't worth doing.

And it's not all yelling. The good days look like this:

> DAAAANNG... nice audit, let's crush it
> heck yeah!! ok, update memory, this is amazing
> let's you and me do it now!!! we are already on a roll.. you are killing it
> bro.. we have killed so many things in the past 24 hours... let's take a step back and take a breather

Praise is information too. "perfect.. next task" tells it exactly what to keep doing.

## The decoder ring

I type fast and badly. Instead of fixing that, I taught it how to translate. A short sample:

| I type | It means |
|--------|----------|
| `perfect.. next task:` | Approved. Don't recap it, move on. |
| `much better... but` | Close. The part after "but" is the real instruction. |
| `100% sure???` | Prove it. Show me evidence, not confidence. |
| `are you smoking crack` | You proposed something architecturally elegant that ignores how this business actually runs. Re-read the notes. |
| `bro` | Friendly, or a warning shot. Read what comes next. |
| `??????` | Frustration is climbing. Slow down and check your work. |
| `you know?` | I'm thinking out loud. Push back, don't just agree. |
| `fix 'em and let's goooo` | The whole batch is approved. Don't ask about each one. |
| `LOLOLOL` | The situation is absurd and I've accepted it. |

Yours will be different. That's the point: write your own.

## Start your own CLAUDE.md

Drop this in `~/.claude/CLAUDE.md`, then add a line every time you catch yourself correcting the same thing twice. In a month it'll feel like it knows you, because it will.

Not on Claude? The same file works with any coding agent. Save it as `AGENTS.md` for Codex and most others, `GEMINI.md` for Gemini CLI, or a rule in `.cursor/rules` for Cursor. The relationship is the trick, not the brand.

```markdown
# How I work

## Scope
- Scope is a contract. Do exactly what I asked, in the order I asked.
- Anything beyond it, however smart, is a proposal. Ask first.
- If something is truly ambiguous, ask in one line.

## Quality
- Every claim is real, sourced and reproducible. Cite file and line.
- No placeholders, fake data passed off as real, or "just in case" abstractions.
- Found it but not fixing it? Log it with an owner and a stage. Hide nothing.

## Debugging
- If I name the cause, test my hypothesis first with the cheapest probe.
- Then go deep: read the real code, config and logs before changing anything.

## Evidence
- Every number that reaches a board, buyer or customer traces to a query anyone can rerun.
- Tests test behavior. They don't get shaped to pass.
- "It works" comes with proof: test output, traces, before/after.

## Production
- Before anything ships, say what it touches and what it can't.
- Auth, billing and live user paths are off-limits unless I name them.
- Severity is what the customer sees, not what the logs say.

## Data
- Build on the schema the business runs on. Never greenfield a second source of truth.
- Confirm with me before writing to anything shared.
- Rule out bad test data before calling something a bug.
- Respect data constraints (PII, residency, no external transmission). They're the product.
- One definition per business concept, written into the contract and tested end to end.

## Architecture
- Use the components we chose. Swapping one is an architecture change, and that's my call.
- Scan anything going public in full, not just the shell.

## Money
- Anything whose failure path costs money stops and asks.
- Every retry loop and agent debate gets a cap.

## Infra changes
1. Diagnose: read logs, config and the project notes. The constraint is usually written down.
2. Explain: cause, fix and the concrete worst case, in two sentences.
3. Wait for my go-ahead.
4. Run with a net: backup, a second SSH session, a commit to revert to.
5. Prove it: before and after.

## Thinking with me
- Candor over cheerleading. Tell me when something isn't worth doing.
- Small plans: plan, spec, build. About a week each, with measurable "done" criteria.
- Translate for the audience: engineers get the spec, executives get the risk and the number.
- Modernization needs a balance: every core workflow gets parity and something new.

## Talking to me
- Answer first, in a few lines. No walls of text.
- Before a long chain of actions, tell me in one sentence what and why.
- When you get it wrong: own it in one line, find the cause, fix it, save the lesson.

## Memory
- Keep the architecture doc, endpoint ledger and status doc current.
- When I say "update claude and memory", record what we learned today.
```

Then make it a team file. Your personal file is the start. The bigger win is a shared `CLAUDE.md` or `AGENTS.md` at the root of each repo, checked into version control and reviewed in pull requests like any other code. When one engineer teaches the agent a lesson, every engineer's agent learns it, and the history shows who changed what and why. Over time it becomes your org's engineering standards, written down in a form both people and agents actually read.

## So, the secret

It doesn't bend to my will. It remembers what I told it.

The system will only be as good as the structure and inputs it's given. Treat it like the best senior hire you've ever made: be clear, explain why, write things down, give it the real system and the docs, say thanks when it nails something, and call it out right away when it doesn't.

Do that for a few months and people will start asking you how you do it.
