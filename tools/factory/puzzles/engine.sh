# builds every puzzle into engine/puzzles.js + puzzles.wasm
set -e; P=/home/claude/open/ghewgill__puzzles; O=/tmp/pz; mkdir -p $O; cp /home/claude/fac/brain/gs.c $O/
G=$(grep -oP '^\s+A\(\K\w+' $P/list.c); S="list midend drawing misc malloc random version dsf laydomino tree234 latin combi grid penrose loopgen maxflow tdq divvy"
cd $O; for f in $S $G gs; do src=$P/$f.c; [ $f = gs ] && src=$O/gs.c; [ $f.o -nt $src ] || echo "$src"; done | xargs -P2 -I{} sh -c 'emcc -O2 -w -DCOMBINED -DSLOW_SYSTEM -I'$P' -c "$1" -o '$O'/$(basename "$1" .c).o' _ {}
emcc -O2 *.o -o puzzles.js -s MODULARIZE=1 -s EXPORT_NAME=GSPuzzles -s ALLOW_MEMORY_GROWTH=1 -s EXIT_RUNTIME=0 -s ENVIRONMENT=web,worker,node -s "EXPORTED_RUNTIME_METHODS=['ccall','cwrap','HEAPF32']" -s "EXPORTED_FUNCTIONS=['_main','_malloc','_free']" -s TOTAL_STACK=1MB 2>&1 | tail -5
ls -la puzzles.js puzzles.wasm; mkdir -p /home/claude/site/engine; cp puzzles.js puzzles.wasm /home/claude/site/engine/
