# ImmerseED data shapes

What the app expects from the backend. Use these as the reference when building endpoints.

## IDs

Lesson and quiz IDs use `section.lesson`:

| ID | Lesson |
| --- | --- |
| 1.1 | Animal Cell |
| 1.2 | Plant Cell |
| 1.3 | Bacterial Cell |
| 1.4 | Fungal Cell |
| 1.5 | Protist Cell |
| 1.6 | Archaeal Cell |

A quiz uses the same ID as its lesson (lesson `1.1` → quiz `1.1`).

## Files

- `lesson.json`: one lesson with its model and steps (`GET /lessons/1.1`)
- `progress.json`: a student's progress, one entry per lesson
- `quiz.json`: one quiz, as the app receives it (no answers) and the submit response

## Lesson steps

A lesson tells one story, usually in 8 steps (Archaeal is shorter, with 6), shown one screen at a time, in `position` order:

| `kind` | How many | What it is |
| --- | --- | --- |
| `intro` | 1 (first) | What this cell is and where you find it. The app lists the parts coming up, using the `part` steps, so the intro doesn't store that list itself. |
| `part` | usually 6 (Archaeal: 4) | One part up close. `title` is the real part name, e.g. "Mitochondria". `nickname` is a friendly comparison shown under it, e.g. "Like a power plant". |
| `recap` | 1 (last) | How the parts work together, plus a teaser for the next lesson. |

Field notes:

- `body`: short paragraphs separated by a blank line (`\n\n`). Keep each paragraph to 1–2 sentences.
- `part`, `nickname`, `lookFor`: `null` on steps that don't use them (the intro has no `lookFor`).
- `meshes`: the names of the 3D model pieces that pulse on screen. An empty list `[]` means "show the whole cell".

## Progress rules

- `not_started`: the student hasn't opened the lesson.
- `in_progress`: they opened it. `lastStep` is the `position` they stopped on (1 up to the lesson's number of steps).
- `completed`: they **passed the quiz**. The quiz is the checkpoint.
- Not signed in: progress is saved on the device only, with the same shape.
  The app shows "Your progress is only saved on this device. Sign in to keep it."
- Signed in: the same entries are also saved to the backend, so they follow the
  student to another device (and later, teachers can see them).
