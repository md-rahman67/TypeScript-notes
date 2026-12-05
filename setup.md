# Compiler and Project Setup

[Back to notes index](notes.md)

## tsc

`tsc` is the TypeScript compiler. It checks our code for type errors and generates JavaScript that we can run with Node.js. Compiling and running are two separate steps.

```bash
npx tsc
node dist/hello.js
```

The first command compiles the project. The second runs the generated file. After changing and saving a TypeScript file, compile again to update its JavaScript output.

## tsconfig.json

`tsconfig.json` is the settings file for the TypeScript compiler. It tells the compiler how to handle our project, including which files to compile, where to save output, and how to check types. We create it once and change its settings when needed.

- `npx tsc --init`: creates the settings file once.
- `npx tsc`: compiles using those settings.
- `npx tsc hello.ts`: compiles that file without using `tsconfig.json`.

## src and dist

- `src`: the TypeScript files you write.
- `dist`: the files the compiler generates.

These folders keep our original code separate from generated code. We edit files in `src`, then let the compiler update `dist`. Generated JavaScript can be created again from the TypeScript source.

```text
src/hello.ts -> dist/hello.js
```

`rootDir` sets the source folder. `outDir` sets the output folder. `include` selects files to compile.
The compiler creates `dist` when generating output, but does not run the code.

## Watch mode

Watch mode keeps the compiler running and watches our source files. When we save a change, it automatically compiles again, so we do not need to keep typing the compile command. It updates the output files but does not run the program.

```bash
npx tsc --watch
```

Press `Ctrl + C` to stop. Use `npx tsc --noEmit` to check types without generating files.

