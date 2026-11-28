---
name: simulation-builder
version: 1.2.0
description: |
  Build a new simulation (what the app used to call a theme): how the office looks on Home, for example "make me a
  submarine research lab simulation". Opens the app's workbench on it, or builds it in the background and hands it to
  the app. Two kinds: an office simulation (a map with its own art, cast and lines, where agents walk, sit, work, talk
  and cheer; the default) and a code simulation (a web page that draws the office). Use whenever someone asks for a
  simulation, a theme, or a new look for their office. (munder-difflin)
---

# Building a simulation

A simulation is how the person's office looks on Home. The app keeps them in the Theme panel on Home (older words in the app say "theme"; it is the same thing). There are two kinds:

| Kind | What it is | Its guide, beside this skill |
|---|---|---|
| `office` | A map: its own room, props, seats, cast, lines and look, every picture made for it. Its agents walk to named spots, sit and work at their desks, talk in pairs, pin task notes, cheer a finished task and carry the report to the orchestrator. A lot of art. | `BUILD.md` and `ART.md` in this folder, then `../office-theme/OWN.md` and `../office-theme/FORMAT.md` (Format 2) for every key |
| `code` | A self-contained HTML and CSS backdrop. Use inline styles and embedded images. | Use `theme.json` and `index.html` as described below. |

**Pick `office`** for an animated room with agents, seats, poses, activities, a board and dialogue. Pick `code` for a decorative HTML and CSS backdrop. Code previews run without JavaScript or network access.

There are two roads. Both end in a simulation the app has checked and accepted.

## Road 1: open the workbench (the person is at the app on this computer)

You open the simulation workbench for the person with one request file. Use a new filename each time.

```sh
mkdir -p "$HIVE_ROOT/simulation-requests"
cat > "$HIVE_ROOT/simulation-requests/sim-$(date +%s).json" <<EOF
{ "kind": "office", "agent": "$AGENT_ID", "words": "A submarine research lab: the crew at sonar desks, the task board on the periscope bulkhead." }
EOF
```

- `kind`: `office` or `code`.
- `agent`: your own id, `$AGENT_ID`, so the answer reaches you.
- `words`: what the person asked for, in their words, with anything they added (colours, mood, what each agent should look like). At most 4000 characters.

The app sends either `[simulation]` or `[simulation not taken]`. For code, the brief opens in the workbench and the person presses Send to generate it with Codex. For office, the workbench waits for your finished kit. Follow the office build guide and include the `requestId` from the reply when you submit it. The person chooses whether to use the result.

Only one request can wait for the workbench at a time. If the app reports that another request is waiting, use Road 2.

## Road 2: build it yourself, in the background

Use this road when the person asks you to make it in the background or when the workbench is busy.

1. **Make a folder of your own**, never inside a project: `"$AGENT_DIR/simulations/<short-name>/"`. It holds the simulation and nothing else; your drafts, generations and notes go in `"$AGENT_DIR/simulations/<short-name>-work/"` beside it.
2. **Build the simulation.** For `office`, follow `BUILD.md` and `ART.md` in this folder. For `code`, make a self-contained `index.html` with inline CSS and embedded images.
3. **Make it what the person asked for.** Follow the guide for the kind, line by line. For `code`, keep `theme.json` at the top with `"kind": "code"` and the name, and `index.html` beside it. Never copy the app's own art (one exception: an office with no image model may borrow the presets' drawn art, `ART.md`). Nothing loads from the internet in the box.
4. **Hand it in** with one file, a new name each time. This one hands in the code example; an office simulation writes `"kind": "office"` and its own folder (`BUILD.md`, Hand it in):

```sh
mkdir -p "$HIVE_ROOT/simulation-requests"
cat > "$HIVE_ROOT/simulation-requests/sim-$(date +%s).json" <<EOF
{ "kind": "code", "agent": "$AGENT_ID", "folder": "$AGENT_DIR/simulations/pirate-office", "name": "Pirate office" }
EOF
```

- `folder`: the absolute path inside your `$AGENT_DIR/simulations` directory.
- `name`: the simulation's name, 1 to 40 characters.
- `requestId`: include this for an office kit built for an open workbench request.

The app validates the submission and adds it to the person's simulations. You get `[simulation added]` or `[simulation not taken]` with the reason. Fix a rejected kit and hand it in under a new filename. Once accepted, tell the person they can choose it in the Theme panel on Home.

## The preset bar

Use the check in `BUILD.md` to verify the pose rows, stops, board, moves and dialogue. Submit once the check is clean. Each accepted submission adds a new simulation.

## What the answer means

- The request receives an outcome under `simulation-requests/.done/` or `simulation-requests/.failed/`. Check the agent inbox for the same result.
- A refusal explains what to fix, such as a missing manifest, a file that exceeds the size limit, or an unreachable seat.
- Save, Use and Delete stay the person's. You never switch their office to a simulation.
