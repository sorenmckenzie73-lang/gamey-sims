# Keeping the blog, Medium and Pinterest in step with the site

The site changes most days. On 27 December 2026 every game was taken off it, and four of five posts were left pointing at games that had gone. This is the daily check that stops that.

1. **What changed.** Pull, then `git log --since='26 hours ago' --format='%h %s'`. Look for games added or removed, a new address. Posts, stories and pins never mention our prices (the owner, 29 December 2026); the check looks for them.
2. **Links.** `python3 -I tools/check_posts.py`. For each FIX: edit `tools/blog-src/SLUG/post.md` and the `games` line in its `post.json`, naming a game that is on the site now and truly fits (read its `how` lines in `tools/quiz/src/games`). Don't invent anything about a game. Then
   `python3 -I tools/blog-tool/scripts/blogtool.py --games .` and `python3 -I tools/blog-tool/scripts/blogtool.py tools/blog-src/SLUG tools/blog-src/shelf.jsonl`.
   - Live post: `python3 -I tools/add_to_site.py . tools/blog-src/SLUG`, then `node tools/build.mjs`.
   - Waiting post: copy `out/img`, `out/post.json` and `out/blog-SLUG.html` over the ones in its `tools/blog-queue` folder.
   Delete `out/` afterwards, run the check again, commit only what you changed, never force-push.
   Fix the same paragraph in its Medium story (addresses in `calendar.json`), scheduled or already out.
3. **Did today's website post go up?** `tools/publish_due.py` runs at about 7 to 8 AM Jamaica from `.github/workflows/blog.yml`. A post it holds back says HELD in the run's log.
4. **Medium.** https://medium.com/me/stories?tab=scheduled . Compare with `calendar.json`. Medium shows times five hours ahead of Jamaica.
5. **Pinterest.** Every pin in `calendar.json` with a day of today or earlier and `posted: null`. Look at https://www.pinterest.com/sorenmckenzie/_pins/ first, so nothing goes up twice. At https://www.pinterest.com/pin-creation-tool/ upload the picture, fill in title, description, link and board (create a public board if it isn't there), turn on "Mark as AI-Modified", leave "AI-generated person or voice" off, put the alt text under More options, Publish. Then set `posted` to today's date, commit and push. At most three in a day.
6. **Profiles.** The Pinterest description and Medium bio and About page should still describe the games that are on the site.

New posts: ideas are in `tools/blog-src/shelf.jsonl`. Writing one is fine. Publishing or scheduling one needs the owner's yes.
