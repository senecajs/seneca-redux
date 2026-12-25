![Seneca](http://senecajs.org/files/assets/seneca-logo.png)
> A [Seneca.js](http://senecajs.org) plugin

# @seneca/redux

[![npm version](https://img.shields.io/npm/v/@seneca/redux.svg)](https://npmjs.com/package/@seneca/redux)
[![build](https://github.com/senecajs/seneca-redux/actions/workflows/build.yml/badge.svg)](https://github.com/senecajs/seneca-redux/actions/workflows/build.yml)
[![Known Vulnerabilities](https://snyk.io/test/github/senecajs/seneca-redux/badge.svg)](https://snyk.io/test/github/senecajs/seneca-redux)

| ![Voxgig](https://www.voxgig.com/res/img/vgt01r.png) | This open source module is sponsored and supported by [Voxgig](https://www.voxgig.com). |
|---|---|

Keeps the state of a browser app in a [Redux](https://redux.js.org) store that
[Seneca](https://senecajs.org) messages change. The app uses the store with
[react-redux](https://react-redux.js.org), and the plugin has a React provider
and hook for the Seneca instance.

## Install

```sh
npm install @seneca/browser @seneca/redux react
```

The plugin runs inside the Seneca 4 that `@seneca/browser` 8 embeds.
`@seneca/browser` is an optional peer dependency: leave it out when the page
loads the bundle with a script tag. React 18 or 19 is a peer dependency.
Redux Toolkit is part of the build of the plugin. Also install
`@seneca/entity` to use slots, and `react-redux` for its `Provider` and
`useSelector`.

## Quick Example

```js
import Seneca from '@seneca/browser'
import SenecaRedux from '@seneca/redux'

const seneca = Seneca({ legacy: false })
  .use(SenecaRedux, {
    state: { count: 0 },
  })
  // Send the aim:req messages to the server.
  .client({ type: 'browser', pin: 'aim:req' })
  // Put the responses into the state.
  .add('aim:res,on:count,cmd:incr', function (msg) {
    const { state, res } = msg.res()
    state.count += res.incr
  })

await seneca.ready()

const store = seneca.export('Redux/store')
console.log(store.getState().seneca.count) // 0

await seneca.post('aim:req,on:count,cmd:incr,incr:1')
console.log(store.getState().seneca.count) // 1
```

### With React

```jsx
import { Provider, useSelector } from 'react-redux'
import { SenecaProvider, useSeneca } from '@seneca/redux'

function Counter() {
  const seneca = useSeneca()
  const count = useSelector((state) => state.seneca.count)
  const incr = () => seneca.act('aim:req,on:count,cmd:incr,incr:1')
  return <button onClick={incr}>count is {count}</button>
}

root.render(
  <Provider store={seneca.export('Redux/store')}>
    <SenecaProvider seneca={seneca}>
      <Counter />
    </SenecaProvider>
  </Provider>,
)
```

### With a script tag

`dist/seneca-redux.iife.js` and `dist/seneca-redux.umd.js` define the global
`SenecaRedux`. Load React first, as the global `React`. The plugin is
`SenecaRedux.default`.

## More Examples

See [test/](test/) and the example app in [app/](app/).

## Options

* `name`: the key of the plugin state in the store, `'seneca'` by default.
* `state`: the initial state, `{}` by default. The plugin uses a copy.
* `slot`: the entity slots, by path. See [Entity slots](#entity-slots).
* `store`: options for the
  [configureStore](https://redux-toolkit.js.org/api/configureStore) of Redux
  Toolkit, such as more reducers: `{ reducer: { mine } }`. The plugin sets
  `middleware`.
* `log`: `{ err: true, msg: false }` by default. `err` keeps the errors of
  `aim:req` and entity messages in the export `errlog`. `msg` keeps all of the
  messages that the plugin handles in the export `msglog`.
* `debug`: writes the options and entity errors to the console. `false` by
  default.

## Changing the state

* `aim:store,set:state` sets sections of the state. A dot in a section goes
  down a level. The action creates missing levels.

  ```js
  await seneca.post('aim:store,set:state', { section: 'a.b', content: 1 })

  // Several sections, in one change of the store.
  await seneca.post('aim:store,set:state', {
    update: [
      { section: 'a.b', content: 1 },
      { section: 'c', content: 2 },
    ],
  })
  ```

* `aim:res`: after each `aim:req` message, the plugin calls the action with
  the same pattern and `aim:res`, if there is one. In it, `msg.res()` returns
  the state, the result (an `Error` if the message failed) and the request:
  `{ state, res, req }`.

* `redux$: true` in the pattern of any action gives it the state:

  ```js
  seneca.add({ count: 'reset', redux$: true }, function (msg, reply, meta) {
    const state = meta.custom.state()
    state.count = 0
    reply()
  })
  ```

An action changes this state in place, as in a Redux Toolkit reducer. It can
do so only until it returns, or until the first `await` of a `seneca.message`
action. The callback of a `redux$` action that replies before it returns must
not use the store: Redux does not allow it. With `await seneca.post(...)` this
is not a problem.

## Entity slots

A slot holds one item and one list of entities. Declare the slots, and name
one with `slot$` in an entity call to store the result:

```js
import SenecaEntity from '@seneca/entity'

seneca
  .use(SenecaEntity)
  .use(SenecaRedux, { slot: { foo: {}, 'admin/user': {} } })

await seneca.entity('foo').list$({ slot$: 'foo' })
await seneca.entity('foo').load$({ id: 'f1', slot$: 'foo' })
await seneca.entity('foo').data$({ x: 1 }).save$({ slot$: 'foo' })
await seneca.entity('foo').remove$({ id: 'f1', slot$: 'foo' })

const { selectItem, selectList, selectMeta } =
  seneca.export('Redux/slotSelectors')('foo')

const state = store.getState()
selectItem(state) // the item, or null
selectList(state) // the list
selectMeta(state, 'item') // { state, when, error }
selectMeta(state, 'list')
```

The path of a slot is `slot` or `space/slot`: the slot `foo` is in
`state.entity`, and the slot `admin/user` is in `state.admin.entity`. The slot
`main` is the default of `slotSelectors`.

* An item that is loaded or saved also goes into the list, in place of the
  entity with the same id or at the end. `add$: true` in the query of a load
  prevents this.
* The `state` of the meta data is `initial`, `loaded`, `saved`, `removed`,
  `listed`, `done` (nothing found) or `error`.
* A slot that is not declared is an error.

## Exports

`seneca.export('Redux/<name>')` gives `store` (the Redux store), `slice`,
`slotSelectors`, `errlog`, `msglog` and `entityPrepare`.

## Motivation

A [Seneca.js](http://senecajs.org) plugin.

## Support

If you're using this module and need help, you can:

- Post a [github issue](https://github.com/senecajs/seneca-redux/issues)
- Tweet to [@senecajs](http://twitter.com/senecajs)
- Ask on the [Gitter](https://gitter.im/senecajs/seneca)

## Contributing

The [Senecajs org](https://github.com/senecajs/) encourages open participation. If you feel you can help in any way, be it with documentation, examples, extra testing, or new features please get in touch.

### Running tests

```sh
npm run build
npm run test
```

The tests run the built bundle in Node.js, with the Seneca of
`@seneca/browser`. They need no browser.

## Background

Part of the [Senecajs org](https://github.com/senecajs/).
