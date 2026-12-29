Get a pen. Draw a square, put a triangle on top for the roof, and leave the line between them in. That's five corners and six lines.

Now draw it again without lifting the pen and without going over any line twice.

If you got stuck, you probably started at the tip of the roof or at the bottom of a wall. Neither can work, however clever you are after that. Start where a wall meets the roof, on either side, and it's hard to get wrong.

If you like this sort of thing, our picture puzzle [Crack the Code](https://sorenmckenzie73-lang.github.io/gamey-sims/crack-the-code.html?from=blog) is worked out the same way, and the first minute's free.

## Count the lines at each corner

Think about what the pen does at a corner. It comes in along one line and leaves along another, so passing through uses up two lines. A corner with two lines gets one visit. A corner with four gets two.

A corner with three is a problem. You pass through once, which uses two, and there's one line left with no way back out. The only way to deal with it is to begin there or to finish there.

![The house with a number at each corner. The two corners where the walls meet the roof have three lines and are marked as places to start. The other three corners have two.](counts.png)

The house has two of these corners, both at the top of a wall. A drawing has one beginning and one end, so they fit: you start at one and you'll always finish at the other. We had a computer try every route to be sure. There are six ways from each of those two corners, and none from anywhere else.

## Now put a cross in the walls

Add both diagonals to the square and you get the version German children learn. It's called [the house of St Nicholas](https://www.mathematische-basteleien.de/house.html), and you say one syllable of a rhyme for each of the eight lines as you draw it.

The start has moved. Each diagonal adds a line at the top of one wall and at the bottom of the other, so the top corners now have four and the bottom ones have three. Begin at the top of a wall, which worked a minute ago, and you'll fail every time.

From a bottom corner there are [44 ways to do it](https://www.math.uni-bielefeld.de/~sillke/PUZZLES/nikolaus). Our count agrees, as long as you go straight over the middle and don't turn where the diagonals cross.

## Take the roof off and it can't be done

This is the part we like. Rub out the roof, so that all you have is a square with a cross in it, like the back of an envelope. It has fewer lines, and it looks easier.

![Three drawings side by side. The house can be started at the top of a wall. The house with a cross can be started at the bottom. The square with a cross and no roof has four corners with three lines each and can't be done.](three.png)

Every corner has three lines now. That's four corners that each need to be a beginning or an end, and you've only got one of each. So it's impossible, and the roof is what made it possible, by giving the top two corners one more line.

## A Sunday walk with the same trouble

People in Königsberg, a Prussian city with seven bridges, used to wonder if they could walk over all seven without crossing any of them twice. Nobody managed it. In August 1735 Leonhard Euler [showed his colleagues why](https://old.maa.org/node/116597): it isn't about the route, only about how many bridges touch each piece of land. All four pieces had an odd number, so it was the envelope again.

That answer is often called [the start of graph theory](https://www.sciencenews.org/article/eulers-bridges), the maths of dots joined by lines.

The rule he left us is short. Count the corners that have an odd number of lines. None means you can start anywhere, and you'll end where you began. Two means start at one of them. Any more and you can put the pen down.

## Three to try on somebody

Count first, then draw.

1. A window with four panes: a square with a plus sign inside, touching all four sides.
2. Two squares that overlap at one corner.
3. A square with a cross in it, and a roof on two opposite sides.

The window can't be done, because each arm of the plus makes a corner with three lines. The two squares can be started anywhere. The third works from anywhere as well, since the second roof fixes the last two corners.

## Another one where you count first

None of our games has this house in it. The nearest thing is [Crack the Code](https://sorenmckenzie73-lang.github.io/gamey-sims/crack-the-code.html?from=blog), where every picture is hiding a number. Three apples make twelve, so what's a banana? Some lines can be solved straight away and some can't be touched until you've done the others, so it goes the same way as the house. Find the place that lets you start, and the rest follows.

{{honest}}

{{sources}}
