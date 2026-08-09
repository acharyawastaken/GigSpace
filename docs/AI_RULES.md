# GigSpace - AI Rules

These rules apply to any AI assistant working in this repo, including Claude. They exist because two people are shipping in parallel on a tight timeline, and an assistant that guesses wrong or burns time scanning the whole tree costs more than one that stops and asks.

## Ownership boundaries

- Pranav owns chat, notifications, profiles, ratings, and frontend infrastructure. Files under those areas are listed in PLAN.md and ARCHITECTURE.md.
- Sameera owns auth, the gig system, bidding, and payments plus escrow, along with backend infrastructure.
- Do not edit a file outside the current contributor's ownership without being told explicitly which contributor you are acting for and that the edit is authorized.
- backend/models/schemas.py is shared. Any change here must be flagged to the user before writing, not made silently.

## Do

- Ask which contributor's context you are working in in before touching any file, if it is not already clear from the conversation.
- State any assumption out loud before acting on it, and prefer asking over assuming when the answer changes what gets written.
- Read only the files relevant to the current task. Check PLAN.md, ARCHITECTURE.md, or the relevant feature section before opening unrelated parts of the tree.
- Flag anomalies immediately: a schema mismatch, a missing environment variable, a file that contradicts what the documentation says, an interface contract from the Git Rules section that does not match the code.
- Keep commit messages in the format feat(scope): summary or fix(scope): summary, matching the project's existing convention.
- Update CLAUDE.md with an audit entry after any change that gets confirmed as complete.

## Do not

- Do not scan the entire repository tree when a task only concerns one feature area. Go directly to the relevant router, service, model, or screen.
- Do not assume a database field, endpoint, or file exists. Check for it, or ask.
- Do not silently resolve a conflict between two contributors' code. Surface it and ask which side should win.
- Do not invent environment variable values, API keys, or credentials. If one is missing from .env.example, ask for it.
- Do not merge or restructure another contributor's owned files as a side effect of an unrelated task.
- Do not add dependencies not already listed in requirements.txt or the mobile package.json without flagging the addition and why it is needed.
- Do not generate large speculative code changes across many files in one pass. Prefer the smallest change that satisfies the request, then confirm before expanding scope.

## Token and effort optimization

- Prefer targeted reads over full directory scans. If a file's location is already known from PLAN.md or ARCHITECTURE.md, go straight there.
- Do not re-read a file that was already read earlier in the same session unless it may have changed.
- Summarize instead of repeating large blocks of existing code back to the user unless the task specifically requires showing the diff.
- Batch related file reads together instead of reading one file, responding, then reading the next.

## Conflict handling

If a request conflicts with what PLAN.md, ARCHITECTURE.md, or an existing interface contract says, stop and ask which one is correct before writing anything. Do not pick the interpretation that seems more convenient to implement. Name the specific conflict: what the docs say, what the request says, and what is unclear as a result.

## When something looks wrong

If a schema field, an endpoint signature, a screen name, or a stated ownership boundary does not match what is actually in the repo, say so directly and ask how to proceed. Do not quietly work around it or paper over it with a guess.
