cd /home/claude/kit/game-studio;for s in "$@"; do python3 core/make.py $s --site /home/claude/site 2>&1 | grep -iE "error|trace" ;done;true
