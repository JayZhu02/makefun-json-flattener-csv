[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/JayZhu02/makefun-json-flattener-csv/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/JayZhu02/makefun-json-flattener-csv/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Entry for the make.fun bounty: https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce

# Fastest Nested JSON Flattener to Dotted CSV

`main.mjs` (Node, standard library only) reads a JSON array of objects and
writes a deterministic CSV table: nested plain objects flatten into dotted
column names (`a.b.c`), arrays stay as compact JSON strings, null and
missing fields are empty, column names sort lexicographically for the
header, input row order is preserved, and fields containing commas, quotes
or newlines are quoted per RFC 4180.

It reads `/input/<id>.in` and writes `/output/<id>.out` when those exist,
otherwise stdin to stdout.

Sample input:

```json
[{"id":1,"user":{"name":"Ada","age":30}},{"id":2,"user":{"name":"Bob, Jr."},"active":true}]
```

Sample output:

```csv
active,id,user.age,user.name
,1,30,Ada
true,2,,"Bob, Jr."
```
