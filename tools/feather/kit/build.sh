# makes jolt.js, nav.js and the extras from their free sources (about a minute). bash kit/build.sh
cd "$(dirname "$0")" && mkdir -p .lib more && cd .lib && npm init -y >/dev/null && npm i esbuild jolt-physics@1.1.2 recast-navigation@0.44.0 @recast-navigation/generators@0.44.0 rot-js inkjs yuka chess.js @dimforge/rapier2d-compat 2>&1 | tail -1
export NODE_PATH=$PWD/node_modules;E="npx esbuild --bundle --minify --format=esm --platform=browser --external:fs --external:module --external:node:module --external:path --log-level=error"
for f in jolt nav;do $E ../$f.src.js --outfile=../$f.js;done
echo "export {Map as MapMaker,FOV,RNG,Path,Scheduler} from 'rot-js';">rl.js;echo "export {Story} from 'inkjs';export {Compiler} from 'inkjs/compiler/Compiler';">story.js;echo "export * from 'yuka';">minds.js;echo "export {Chess} from 'chess.js';">chess.js;echo "export * from '@dimforge/rapier2d-compat';">rapier.js
for f in rl story minds chess rapier;do $E $f.js --outfile=../more/$f.js;done;ls -la .. ../more
