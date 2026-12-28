# Balanced Brackets Checker

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/Liamabukcubung22/balanced-b4e41ffc-20261228/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/Liamabukcubung22/balanced-b4e41ffc-20261228/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Entry for [make.fun](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) — First to pass: balanced brackets checker.

Reads the single `/input/<id>.in`, writes `/output/<id>.out`:
one `true`/`false` verdict per line. Only `()[]{}` count, nesting
must close in reverse order, empty line is balanced.

## Design

- One Buffer read, single byte scan. Brackets and LF are ASCII and
  never appear inside multi-byte UTF-8, so BOM, NUL, unicode
  separators, emoji and look-alike brackets are ignored without
  decoding.
- Thin Uint8Array stack of expected closers; mismatch flags the
  line bad and skips to the next LF. Output joined and written once.

## Local validation

56/56 explicit edge cases, 111,974 exhaustive short strings and
200,000 fuzz lines all matching a naive stack reference.
~11.9 MB input in ~101–143 ms whole process.
