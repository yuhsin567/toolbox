import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { webcrypto } from 'node:crypto';

const js = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const definitions = js.slice(0, js.indexOf('\nconst categories')) + '\nglobalThis.toolDefinitions = tools;';
const scope = { crypto: webcrypto, TextEncoder, TextDecoder, URL, URLSearchParams, DOMParser: class {}, btoa, atob, unescape, escape };
runInNewContext(definitions, scope);
const tools = scope.toolDefinitions;
const documented = [...readme.matchAll(/^\|\s*(\d+)\s*\|/gm)].map(m => Number(m[1]));
const ids = tools.map(t => t.id);
if (tools.length !== 50 || documented.length !== 50 || new Set(ids).size !== 50) throw new Error(`Expected 50 unique tools and 50 catalog rows; found ${tools.length} tools, ${documented.length} rows.`);
if (tools.some(t => !t.name || !t.description || !Array.isArray(t.fields) || typeof t.run !== 'function')) throw new Error('A tool definition is incomplete.');
if (documented.some((n, i) => n !== i + 1)) throw new Error('README tool numbers are not consecutive from 1 through 50.');

const smoke = [
  ['case', { text: 'hello world', mode: 'title' }, 'Hello World'],
  ['url-encode', { text: 'hello there' }, 'hello%20there'],
  ['base64-decode', { text: 'SGk=' }, 'Hi'],
  ['json-format', { text: '{"a":1}' }, '{\n  "a": 1\n}'],
  ['average', { text: '1,2,3,4' }, 'Mean: 2.5'],
  ['temp', { value: '0', from: 'C', to: 'F' }, '32 °F'],
  ['uuid', { count: '1' }, /^[0-9a-f-]{36}$/i],
  ['query-build', { text: 'a=hello world\nb=2' }, 'a=hello+world&b=2'],
  ['color-convert', { hex: '#000000' }, 'RGB: rgb(0, 0, 0)'],
  ['base-convert', { value: '255', from: '10', to: '16' }, 'ff'],
  ['binary-text', { text: 'A' }, '01000001'],
  ['binary-decode', { text: '01001000 01101001' }, 'Hi']
];
for (const [id, values, expected] of smoke) {
  const result = await tools.find(t => t.id === id).run(values);
  if (expected instanceof RegExp ? !expected.test(result) : !String(result).includes(expected)) throw new Error(`Smoke check failed for ${id}: ${result}`);
}
console.log(`PASS: ${tools.length} unique tool definitions, ${documented.length} numbered documentation rows, 12 handler smoke checks.`);
