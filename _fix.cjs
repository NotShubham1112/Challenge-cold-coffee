const fs = require('fs');
let src = fs.readFileSync('D:/Challenge-cold-coffee/src/components/ui/dither.tsx', 'utf8');
const old = `"use client"\n\nimport { cn } from "@/lib/utils"`;
if (!src.startsWith(old)) { console.log('NO MATCH'); process.exit(1); }
const neu = `"use client"\n\nimport {\n  useCallback,\n  useEffect,\n  useMemo,\n  useRef,\n  useState,\n  type ComponentProps,\n  type CSSProperties,\n} from \"react\"\n\nimport { cn } from \"@/lib/utils\"`;
fs.writeFileSync('D:/Challenge-cold-coffee/src/components/ui/dither.tsx', src.replace(old, neu));
console.log('ok');
