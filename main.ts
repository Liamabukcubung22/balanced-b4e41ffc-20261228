const fs = require('fs');

const INPUT_DIR = '/input';
const OUTPUT_DIR = '/output';

// The only file in /input is <id>.in; the answer goes to /output/<id>.out.
const inputName = fs.readdirSync(INPUT_DIR).find((name) => name.endsWith('.in'));
const id = inputName.slice(0, -3);

// Scan the raw bytes once. The six bracket characters and LF are ASCII, and
// no byte of a multi-byte UTF-8 sequence is below 0x80, so byte scanning
// counts exactly those characters and ignores everything else (BOM, NUL,
// separators, look-alike brackets, emoji) without decoding the text.
const data = fs.readFileSync(INPUT_DIR + '/' + inputName);

// Stack of expected closing bytes. A line is at most 1,000,000 bytes, so
// the nesting depth can never exceed the size of this array.
const stack = new Uint8Array(1000000);
let sp = 0;
let bad = false;

const out = [];

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    // LF ends the line; every line, including the last and any empty
    // line, ends with one, so each LF yields exactly one verdict.
    out.push(!bad && sp === 0 ? 'true\n' : 'false\n');
    sp = 0;
    bad = false;
  } else if (bad) {
    // This line is already unbalanced; skip to its LF.
    continue;
  } else if (b === 40) {
    stack[sp++] = 41; // '(' expects ')'
  } else if (b === 91) {
    stack[sp++] = 93; // '[' expects ']'
  } else if (b === 123) {
    stack[sp++] = 125; // '{' expects '}'
  } else if (b === 41 || b === 93 || b === 125) {
    if (sp === 0 || stack[--sp] !== b) {
      bad = true;
    }
  }
  // Every other byte is ignored.
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(OUTPUT_DIR + '/' + id + '.out', out.join(''));
