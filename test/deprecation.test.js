/* Seneca 4 reports a deprecated call with process.emitWarning, once per
 * process. Inside the @seneca/browser bundle the notice goes to
 * console.warn, as `[SENECA_DEP_...] DeprecationWarning: ...`. This file
 * runs in its own process (node --test runs each file in a separate
 * process), so no other test has used up a notice before it. */

const { test } = require('node:test')
const assert = require('node:assert/strict')

const { make } = require('./make.js')

test('the plugin causes no deprecation notice', async function (t) {
  const warn = t.mock.method(console, 'warn', () => {})
  const emit = t.mock.method(process, 'emitWarning', () => {})

  const seneca = await make({ state: { count: 1 }, slot: { foo: {} } })
  seneca
    .add('aim:req,on:count', (msg, reply) => reply({ incr: msg.incr }))
    .add('aim:res,on:count', function (msg) {
      const { state, res } = msg.res()
      state.count += res.incr
    })
    .add({ a: 1, redux$: true }, function (msg, reply, meta) {
      meta.custom.state().count++
      reply()
    })
  await seneca.post('aim:req,on:count,incr:2')
  await seneca.post('a:1')
  await seneca.post('aim:store,set:state,section:x,content:1')
  await seneca.entity('foo').list$({ slot$: 'foo' })
  await seneca.close()

  const notices = [...warn.mock.calls, ...emit.mock.calls]
    .map((call) => call.arguments.map(String).join(' '))
    .filter((text) => text.includes('SENECA_DEP_'))
  assert.deepEqual(notices, [])
})
