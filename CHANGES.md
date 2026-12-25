# Changes

## 0.1.0 2026-12-25

First entry of this change log. Earlier versions are on npm and in the git
history.

* Seneca 4: the plugin runs inside the Seneca 4.0.0 that `@seneca/browser` 8
  embeds, which is a new optional peer dependency (`^8.0.0`). It has no
  dependency on `seneca` itself. Apps with `seneca-browser` 7 stay on
  `@seneca/redux@0.0`.
* React is now declared: `react` `^18.0.0 || ^19.0.0` is a peer dependency.
  The bundle always imported it. Redux Toolkit stays part of the build, now at
  2.17.0. The type definitions no longer import it, as an app may not have it.
* The rules of the options and of `aim:store,set:state` come from the `valid`
  that Seneca provides, instead of a bundled Gubu, which is removed (B1). The
  rules are the same.
* Fixed: `dist/seneca-redux.iife.js` and `dist/seneca-redux.umd.js` failed in
  a browser with "process is not defined".
* Fixed: two instances with the default `state` shared it, so the second one
  had the slots of the first, or failed to load with "object is not
  extensible". The plugin also froze, and added the slots to, the `state`
  object of the caller. It uses a copy now.
* Fixed: a removed entity stayed in its slot when the store returned it, as
  with `load$: true` or `@seneca/browser-store`.
* Types: `useSeneca()` returns `any` (it was `null`, so that TypeScript
  refused each use of it), `package.json` names the types in `exports`, and
  the type `SenecaReduxExports` is new.
* `require('@seneca/redux')` loads `dist/seneca-redux.cjs.js` instead of the
  umd file. The exports are the same.
* The build supports the browsers of `@seneca/browser` 8: Chrome and Edge 88,
  Firefox 85, Safari 14.1, or later. It no longer includes a copy of
  `package.json`.
* README: a full description of the options, messages, slots, exports and the
  React provider and hook. There was none.
* Tests: the first tests of the plugin, on the Node.js test runner
  (`node:test`) with `node:assert/strict`. They run the built bundle in
  Node.js with `@seneca/browser`, and React with its server renderer. No test
  runs in a real browser; the example app and the script tag files were tried
  by hand in Chromium 158.
* Node.js 24 or later for development (`engines.node` `>=24`). The repository
  has an `.nvmrc` that selects Node.js 24.
* Example app: the packages of Seneca 4, the `slot` option (it had the wrong
  name `slots`), and the messages of the current `@seneca/browser-store`. The
  server has its own `package.json`. The lockfile is removed.
* Development: vite 8. `tsc` writes the type definitions, so
  `vite-plugin-dts`, `dts-bundle-generator` and the `build:types` script are
  removed, with eslint, prettier, the React plugin of vite and the other
  devDependencies that nothing used.
* `package.json` has `repository`, `bugs`, `homepage`, `keywords` and
  `author`, `publishConfig` sets public access, and the package includes
  `CHANGES.md`.
