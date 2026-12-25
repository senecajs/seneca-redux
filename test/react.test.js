/* The React provider and hook, rendered on the server: without a DOM. */

const { test } = require('node:test')
const assert = require('node:assert/strict')

const { make } = require('./make.js')

const SenecaRedux = require('@seneca/redux')

const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')

const { SenecaProvider, useSeneca } = SenecaRedux
const h = React.createElement

test('useSeneca returns the seneca of SenecaProvider', async function () {
  const seneca = await make({ state: { count: 1 }, slot: { foo: {} } })
  await seneca.entity('foo').data$({ id$: 'f1', x: 1 }).save$()
  await seneca.entity('foo').list$({ slot$: 'foo' })

  const store = seneca.export('Redux/store')
  const found = []

  function App() {
    const mine = useSeneca()
    found.push(mine)

    // Without react-redux, for these tests.
    const all = React.useSyncExternalStore(
      store.subscribe,
      store.getState,
      store.getState,
    )
    const { selectList } = mine.export('Redux/slotSelectors')('foo')

    return h(
      'ul',
      { title: all.seneca.count },
      selectList(all).map((foo) => h('li', { key: foo.id }, foo.id)),
    )
  }

  const page = h(SenecaProvider, { seneca }, h(App))
  assert.equal(
    renderToStaticMarkup(page),
    '<ul title="1"><li>f1</li></ul>',
  )
  assert.equal(found[0], seneca)

  await seneca.post('aim:store,set:state,section:count,content:2')
  assert.match(renderToStaticMarkup(page), /title="2"/)
  await seneca.close()
})

test('the nearest SenecaProvider wins', function () {
  const App = () => useSeneca().name
  assert.equal(
    renderToStaticMarkup(
      h(
        SenecaProvider,
        { seneca: { name: 'outer' } },
        h(App),
        h(SenecaProvider, { seneca: { name: 'inner' } }, h(App)),
      ),
    ),
    'outerinner',
  )
})

test('without a SenecaProvider there is no seneca', function () {
  const App = () => String(useSeneca())
  assert.equal(renderToStaticMarkup(h(App)), 'null')
})
