---
"@biomejs/biome": patch
---

Fixed [#13903](https://github.com/biomejs/biome/issues/13903): the unsafe fix of [`useReactFunctionComponentDefinition`](https://biomejs.dev/linter/rules/use-react-function-component-definition/) no longer makes a component return `undefined` when the arrow function body is parenthesized across several lines or starts on the next line. The fix now keeps the parentheses and moves comments written between `=>` and the body before `return`.
