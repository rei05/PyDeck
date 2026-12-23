"""Read the short lessons in lessons.md without executing their examples."""
from pathlib import Path
import re


def read_lessons():
    text = Path(__file__).with_suffix(".md").read_text(encoding="utf-8")
    lessons = {}
    for section in re.split(r"^## ", text, flags=re.M):
        if not section.strip():
            continue
        heading, body = section.strip().split("\n\n", 1)
        number, title = heading.split(" ", 1)
        key = int(number)
        intro, example = body.split("```python\n", 1)
        python, rest = example.split("\n```\n\n```text\n", 1)
        output, tail = rest.split("\n```\n\n", 1)
        points, usage, basics, *sample = intro.strip().split("\n\n")
        detail, tradeoffs, prompt, answer = tail.split("\n\n")
        stdin = ""
        if sample:
            [block] = sample
            if not block.startswith("```input\n") or not block.endswith("\n```"):
                raise ValueError(f"Q{number}: invalid input block")
            stdin = block.removeprefix("```input\n").removesuffix("\n```")
        if key in lessons:
            raise ValueError(f"Duplicate lesson Q{number}")
        lesson = dict(title=title, points=points, usage=usage, basics=basics, code=python,
                      output=output, detail=detail, tradeoffs=tradeoffs, prompt=prompt, answer=answer)
        if not all(lesson.values()) or any(s.count("`") % 2 for s in lesson.values()):
            raise ValueError(f"Q{number}: incomplete lesson or unmatched backticks")
        lessons[key] = dict(lesson, stdin=stdin)
    return lessons
