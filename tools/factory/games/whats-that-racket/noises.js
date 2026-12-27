// The noises. id: what we call it, its picture, what it looks like written down, and the ones it could be mixed up with (they're never offered together).
const T=`dog|A dog|dog|WOOF! WOOF!|s
rooster|A cockerel|rooster|COCK-A-DOODLE-DOO!|bf
pig|A pig|pig|OINK! SNORT!|n
cow|A cow|cow|MOOOOO!|f
cat|A cat|cat|MIAOW!|vf
hen|A hen|chicken|BUK-BUK-BUKAAW!|bs
sheep|A sheep|ewe|BAAAAA!|vfs
crow|A crow|blackbird|CAW! CAW!|bs
birds|Little birds|bird|TWEET! TWEET!|bzq
baby|A baby|baby|WAAAAAH!|vs
clap|Clapping|clapping-hands|CLAP CLAP CLAP!|wp
snore|Snoring|sleeping-face|ZZZZ-HONK…|nx
sneeze|A sneeze|sneezing-face|A-A-A-TCHOO!|nsp
laugh|Laughing|face-with-tears-of-joy|HA HA HA HA!|vs
steps|Footsteps|footprints|STOMP. STOMP. STOMP.|tx
bells|Church bells|bell|DING! DONG!|qm
alarm|An alarm clock|alarm-clock|BEEP! BEEP! BEEP!|qz
tick|A clock|mantelpiece-clock|TICK. TOCK. TICK.|t
glass|Glass breaking|wine-glass|SMASH!|mtp
heli|A helicopter|helicopter|CHUKKA-CHUKKA-CHUKKA|wo
siren|A siren|police-car-light|NEE-NAW! NEE-NAW!|qh
horn|A car horn|oncoming-automobile|PARP! PAAARP!|qho
train|A train|locomotive|CLACKETY-RUMBLE|wo
bang|Fireworks|fireworks|WHEEE… BANG!|p
saw|Sawing wood|carpentry-saw|VZZ-ZHH! VZZ-ZHH!|xw
knock|Knocking|door|KNOCK! KNOCK!|tp
type|Typing|keyboard|TAPPITY-TAP-TAP|tw
flush|A toilet|toilet|FWOOOOSH… GLUG|w
drip|A dripping tap|droplet|PLIP… PLOP…|t
cricket|A cricket|cricket|CHIRRUP-CHIRRUP|zqb
thunder|Thunder|cloud-with-lightning|KRA-KA-BOOOOM!|pwo
rain|Rain|umbrella-with-rain-drops|PITTER-PATTER-PITTER|w
fly|A fly|fly|BZZZZZZZZZ|zo
brush|Brushing teeth|toothbrush|SHUCKA-SHUCKA-SHUCKA|xw`;
export const N={};for(const l of T.split('\n')){const[id,n,p,w,g]=l.split('|');N[id]={id,n,p,w,g};}
export const IDS=Object.keys(N);
export const clash=(a,b)=>a===b||[...N[a].g].some(c=>N[b].g.includes(c));
