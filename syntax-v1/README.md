# Syntax v1 prototype

This prototype implements the Python syntax competence engine independently of
the main SkillLayer server. Its heuristic parser checks only lexical syntax and
a small structural skeleton; it is not a full Python parser or replacement for
the Python interpreter.

## Run the interactive demo

From the repository root:

```sh
npx tsx syntax-v1/server/src/demo.ts
```

Choose a profile, describe the task, then paste the current Python buffer.
Enter `.done` on its own line to finish each code block. You can optionally
paste candidate AI code as a second block. The demo prints the action, syntax
diagnostics or missing skeleton nodes, bucket scores, and any permitted output.
Nothing is sent to the server or an AI service.

Try these scenarios:

- **Syntax error:** Choose `2`, use prompt `write a loop`, and paste
  `for item in items` followed by an indented `pass`. It should block and report
  the missing colon.
- **Skeleton gate:** Choose `2`, use prompt `Write a function that filters active
  orders and sums totals`, and paste `def total(orders):` followed by an
  indented `pass`. It should ask for the loop and condition structure.
- **Unlock:** Choose `2`, use that same prompt, and paste:

  ```python
  def total(orders):
      for order in orders:
          if order.active:
              pass
  ```

  It should permit the optional candidate code and increase the practice
  bucket scores.
- **Decay cloze:** Choose `4`, use prompt `show example`, leave the current
  buffer empty by entering `.done`, then paste a valid candidate such as:

  ```python
  if ready:
      print("status: active")
  ```

  It should remove a syntax token for practice while preserving the colon
  inside the string.

## Visualize governance decisions

Start the local dashboard from the repository root:

```sh
npx tsx syntax-v1/server/src/visualizer.ts
```

Open <http://127.0.0.1:4177>. Choose a starting profile or click one of the
scenario buttons, then select **Evaluate request**. The dashboard displays
the current composite score, each weighted syntax bucket, the gates traversed
for the latest decision, and an expandable session history with score changes
and diagnostics. The chart plots the baseline and the score after each
decision. The profile and history are held in memory and reset when the server
stops; this service only binds to localhost and makes no external calls.

The developing-profile examples are useful for comparing the decisions:

- Use the **Quick example** selector to load a different developer prompt,
  current Python buffer, and candidate draft into editable fields. Click
  **Evaluate request** to run it; edits to the prompt and code remain supported.
- **Loop · missing colon** should stop at the parser gate and penalize symbols.
- **Function · missing loop and condition** should pass parsing but ask for
  missing structure.
- **Function · valid block skeleton** should permit the candidate and increase
  practice scores. The comprehension case provides an idiomatic alternative.
- **Mastered · decaying cloze practice** applies a decaying profile and removes
  a remembered syntax token while preserving punctuation inside strings.

The right column explains the composite formula and tier/decay thresholds. Use
the **Competence profile** selector to immediately reinitialize the profile
and clear the session history, or use **Reset session** to reapply the selected
level. Scores intentionally stay unchanged when a valid buffer is missing
required skeleton nodes; syntax errors reduce only affected buckets, and
passing practice increases the relevant buckets.
The governance graph scales to the panel width; choose **View full screen** to
fit the complete decision flow within the browser viewport. The expanded view
preserves the currently highlighted decision path and can be dismissed with
**Close** or the Escape key.
This makes the individual rule outcomes visible; it does not persist learner
profiles or represent a validated competence measurement.

## Automated tests and type-check

From the repository root:

```sh
npx tsx --test syntax-v1/server/src/engine/__tests__/syntaxEngine.test.ts
npx tsc --noEmit --target ES2022 --module NodeNext --moduleResolution NodeNext \
  --strict --esModuleInterop --skipLibCheck --types node \
  syntax-v1/shared/syntaxTypes.ts \
  syntax-v1/server/src/engine/astInspector.ts \
  syntax-v1/server/src/engine/syntaxEngine.ts \
  syntax-v1/server/src/engine/__tests__/syntaxEngine.test.ts \
  syntax-v1/server/src/demo.ts \
  syntax-v1/server/src/visualizer.ts
```

These commands use the existing TypeScript tooling without adding the prototype
to the root build or modifying the existing server.
