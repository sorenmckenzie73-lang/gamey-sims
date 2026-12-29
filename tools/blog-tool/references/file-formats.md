# Files

`post.md`: the post in Markdown, without its title. `## ` headings, `![alt](picture.png)` on a line of its own, `[words](https://…)`, `**bold**`, `*italic*`, `- ` or `1. ` lists, `> ` for a set-apart line.
Two lines are swapped by the tool, each alone on its line: `{{honest}}` (we own the games, AI tools, free minute, no price) and `{{sources}}` (the list of sources).

`post.json`:
{"slug":"draw-the-house-in-one-line","title":"","desc":"","date":"2026-12-26","kind":"The puzzle, explained","reader":"Puzzle people","question":"what they'd type in a search box","answer":"one sentence","games":["crack-the-code"],"opens":"","ends":"",
 "cover":"cover.png","alt":"","sources":[{"title":"","url":"https://…"}],
 "medium":{"title":"","subtitle":"","topics":["Puzzles"]},
 "pins":[{"image":"pin-1.png","title":"","desc":"","alt":"","board":""}],
 "score":null}
For things sold on Gumroad (labs and packs), add "products":["Pendulum Wave Lab"] with their exact names and leave "games" empty if none fits.
If the post came from a shelf idea with another slug, add "idea":"that-slug".
Pictures sit in the same folder.

`blog-shelf.jsonl`: one line for each post or idea:
{"slug":"","state":"idea|written|live","title":"","question":"","angle":"","kind":"","reader":"","games":[],"opens":"","ends":"","date":"","phrases":[]}
