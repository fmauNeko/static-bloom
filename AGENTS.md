# Static Bloom

Static Bloom is the neon design system for OPEN//77 servers: a pnpm workspace with the `@static-bloom/*` packages, the docs site and the in-game playground. [README.md](README.md) lists the commands and the gates CI runs.

## Porting with Nyxwire

[Nyxwire](https://github.com/fmauNeko/nyxwire) is Static Bloom's public sibling, with the same layout under other names (`nw-` and `Nw` prefixes, `@nyxwire/*` packages). Improvements go both ways, and `pnpm ports` tracks them.

1. Run `pnpm ports` when asked to port from Nyxwire, to say what Nyxwire changed, or to say what it lacks from here, and after you land a change Nyxwire could use. It fetches Nyxwire's `main` into the `nyxwire` git remote and lists both directions: the commits to port, with the notes of the reviewed ones, then the deferred ones with their reasons. `pnpm ports --all` adds the ported and skipped commits.
2. Read a Nyxwire commit with `git show <sha>`. Port it in Static Bloom's names and identity: the `sb-` and `Sb` prefixes, the private Pkgly registry, the sign-in in front of the docs and the hosted MCP server, the OPEN//77 in-game rules and the proprietary license. Run the gates as for any other change.
3. Commit each port with one trailer per source commit: `git commit --trailer "Ported-from: fmauNeko/nyxwire@<full sha>"`. One commit per source commit keeps the two histories easy to compare. The trailer is what marks a commit ported, so a port needs no entry in `ports.json`.
4. Record a decision about every Nyxwire commit you do not port, and commit `ports.json` with your work:
   - `pnpm ports skip <sha> <reason>`: it does not apply to Static Bloom.
   - `pnpm ports defer <sha> <reason>`: it waits for the owner's decision, or for later.
   - `pnpm ports todo <sha> <note>`: it should be ported, but not in this change.
   - `pnpm ports ported <sha> <commit>`: a commit ported it without a trailer, such as a squash merge.
5. The second list comes from Nyxwire's own `ports.json`, its decisions about Static Bloom's commits. Change those in the Nyxwire repository, never from here.
