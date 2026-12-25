/* How the plugin loads: what the package exports, the options, and the
 * exports of the plugin. */

const { test, describe } = require('node:test')
const assert = require('node:assert/strict')

const { make, state, bundle } = require('./make.js')

const SenecaRedux = require('@seneca/redux')
const Pkg = require('../package.json')

test('bundle', function (t) {
  t.diagnostic(bundle)
})

test('exports', async function () {
  const names = ['Redux', 'SenecaProvider', 'default', 'useSeneca']

  const es = await import('@seneca/redux')
  for (const found of [SenecaRedux, es]) {
    for (const name of names) {
      assert.equal(typeof found[name], 'function', name)
    }
    assert.equal(found.default, found.Redux)
    assert.equal(found.default.name, 'Redux')
    assert.equal(found.default.SenecaProvider, found.SenecaProvider)
    assert.equal(found.default.useSeneca, found.useSeneca)
  }

  const seneca = await make({}, { plugin: es.default })
  assert.deepEqual(state(seneca), {})
  await seneca.close()
})

describe('options', function () {
  test('defaults', async function () {
    const seneca = await make()
    assert.deepEqual(seneca.export('Redux/store').getState(), { seneca: {} })
    for (const name of [
      'slice',
      'store',
      'slotSelectors',
      'errlog',
      'msglog',
      'entityPrepare',
    ]) {
      assert.notEqual(seneca.export('Redux/' + name), undefined, name)
    }
    assert.equal(seneca.export('Redux/slice').name, 'seneca')
    await seneca.close()
  })

  test('name and state', async function () {
    const seneca = await make({
      name: 'foo',
      state: { count: 1, a: { b: [2] } },
    })
    assert.deepEqual(seneca.export('Redux/store').getState(), {
      foo: { count: 1, a: { b: [2] } },
    })
    assert.equal(seneca.export('Redux/slice').name, 'foo')

    await seneca.post('aim:store,set:state,section:count,content:2')
    assert.equal(seneca.export('Redux/store').getState().foo.count, 2)
    await seneca.close()
  })

  test('store takes the options of configureStore', async function () {
    const seneca = await make({
      state: { count: 1 },
      store: {
        reducer: {
          own: (own = 0, action) => ('own/add' === action.type ? own + 1 : own),
        },
      },
    })
    const store = seneca.export('Redux/store')
    store.dispatch({ type: 'own/add' })
    assert.deepEqual(store.getState(), { own: 1, seneca: { count: 1 } })
    await seneca.close()
  })

  test('the state option of the caller is not changed', async function () {
    const mine = { count: 1, sub: { a: 1 } }

    const first = await make({ state: mine, slot: { foo: {} } })
    await first.post('aim:store,set:state,section:sub.a,content:2')
    assert.equal(state(first).sub.a, 2)

    assert.deepEqual(mine, { count: 1, sub: { a: 1 } })
    assert.equal(Object.isFrozen(mine), false)
    assert.equal(Object.isFrozen(mine.sub), false)

    // The next instance starts from the same state, with its own slots.
    const second = await make({ state: mine, slot: { bar: {} } })
    assert.deepEqual(Object.keys(state(second).entity.meta), ['bar'])
    assert.equal(state(second).sub.a, 1)

    await first.close()
    await second.close()
  })

  test('instances do not share the default state', async function () {
    const first = await make({ slot: { foo: {} } })
    const second = await make({ slot: { bar: {} } })
    assert.deepEqual(Object.keys(state(first).entity.meta), ['foo'])
    assert.deepEqual(Object.keys(state(second).entity.meta), ['bar'])
    await first.close()
    await second.close()
  })

  for (const [name, options] of Object.entries({
    'unknown option': { foo: 1 },
    'slots is not an option': { slots: { foo: {} } },
    'name is a string': { name: 1 },
    'debug is a boolean': { debug: 'yes' },
    'state is an object': { state: 1 },
    'log is closed': { log: { foo: true } },
    'slot is an object': { slot: 1 },
  })) {
    test('rule: ' + name, async function () {
      await assert.rejects(make(options), { code: 'invalid_plugin_option' })
    })
  }

  test('debug', async function (t) {
    const warn = t.mock.method(console, 'warn', () => {})
    const seneca = await make({ debug: true, name: 'foo' })
    const call = warn.mock.calls.find((c) => '@seneca/redux' === c.arguments[0])
    assert.equal(call.arguments[1], Pkg.version)
    assert.equal(call.arguments[2].name, 'foo')
    await seneca.close()
  })
})

describe('log', function () {
  async function run(log) {
    const seneca = await make(undefined === log ? {} : { log })
    seneca
      .add('aim:req,on:good', (msg, reply) => reply({ x: 1 }))
      .add('aim:req,on:bad', (msg, reply) => reply(new Error('bad-req')))
    await seneca.post('aim:req,on:good')
    await assert.rejects(seneca.post('aim:req,on:bad'))
    await seneca.post('aim:store,set:state,section:a,content:1')
    await seneca.entity('foo').list$()
    const out = {
      err: seneca.export('Redux/errlog'),
      msg: seneca.export('Redux/msglog'),
    }
    await seneca.close()
    return out
  }

  test('errors by default', async function () {
    const log = await run()
    assert.equal(log.err.length, 1)
    assert.match(log.err[0].message, /bad-req/)
    assert.equal(log.err[0].kind$, 'response')
    assert.equal(typeof log.err[0].when$, 'number')
    assert.deepEqual(log.msg, [])
  })

  test('messages', async function () {
    const log = await run({ err: false, msg: true })
    assert.deepEqual(log.err, [])
    assert.deepEqual(
      log.msg.map((entry) => entry.kind$),
      ['response', 'response', 'update', 'entity'],
    )
    assert.equal(log.msg[0].msg.on, 'good')
    assert.equal(log.msg[0].res.x, 1)
    assert.equal(typeof log.msg[0].when$, 'number')
  })
})
