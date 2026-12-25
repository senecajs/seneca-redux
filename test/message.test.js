/* The messages that change the state: aim:store,set:state, the responses to
 * aim:req messages, and actions with redux$. */

const { test, describe, before, after } = require('node:test')
const assert = require('node:assert/strict')
const Http = require('node:http')

const { make, state } = require('./make.js')

describe('set:state', function () {
  test('section and content', async function () {
    const seneca = await make({ state: { count: 0 } })

    const out = await seneca.post('aim:store,set:state,section:count,content:1')
    assert.equal(out.section, 'count')
    assert.equal(out.content, 1)
    assert.deepEqual(state(seneca), { count: 1 })

    // A dot goes down a level, and creates it.
    await seneca.post('aim:store,set:state', { section: 'a.b.c', content: 1 })
    await seneca.post('aim:store,set:state', {
      section: 'a.b.d',
      content: { x: [2] },
    })
    assert.deepEqual(state(seneca), {
      count: 1,
      a: { b: { c: 1, d: { x: [2] } } },
    })

    await seneca.post('aim:store,set:state', { section: 'a.b', content: null })
    assert.deepEqual(state(seneca), { count: 1, a: { b: null } })
    await seneca.close()
  })

  test('update sets many sections at once', async function () {
    const seneca = await make({ state: { count: 0 } })
    let changes = 0
    seneca.export('Redux/store').subscribe(() => changes++)

    await seneca.post('aim:store,set:state', {
      update: [
        { section: 'count', content: 2 },
        { section: 'a.b', content: false },
        { section: 'c', content: null },
      ],
    })
    assert.deepEqual(state(seneca), { count: 2, a: { b: false }, c: null })
    assert.equal(changes, 1)
    await seneca.close()
  })

  test('without section or update nothing changes', async function () {
    const seneca = await make({ state: { count: 0 } })
    await seneca.post('aim:store,set:state')
    await seneca.post('aim:store,set:state', { update: [] })
    assert.deepEqual(state(seneca), { count: 0 })
    await seneca.close()
  })

  test('message rules', async function () {
    const seneca = await make({ state: { count: 0 } })
    for (const msg of [
      { section: 1, content: 1 },
      { section: '', content: 1 },
      { update: 1 },
      { update: [{ section: 'a' }] },
      { update: [{ content: 1 }] },
      { update: [{ section: 'a', content: 1, more: 1 }] },
    ]) {
      await assert.rejects(
        seneca.post('aim:store,set:state', msg),
        { code: 'act_invalid_msg' },
        JSON.stringify(msg),
      )
    }
    assert.deepEqual(state(seneca), { count: 0 })
    await seneca.close()
  })

  test('a value that is not an object has no sections', async function () {
    const seneca = await make({ state: { count: 1 } })
    await assert.rejects(
      seneca.post('aim:store,set:state,section:count.x,content:1'),
      /Cannot create property/,
    )
    assert.deepEqual(state(seneca), { count: 1 })
    await seneca.close()
  })
})

describe('responses', function () {
  test('aim:res changes the state', async function () {
    const seneca = await make({ state: { count: 1 } })
    seneca
      .add('aim:req,on:count,cmd:incr', function (msg, reply) {
        reply({ incr: msg.incr })
      })
      .add('aim:res,on:count,cmd:incr', function (msg) {
        const { state, res, req } = msg.res()
        state.count += res.incr
        state.from = req.aim + ':' + req.on + ':' + req.incr
      })

    const out = await seneca.post('aim:req,on:count,cmd:incr,incr:2')
    assert.equal(out.incr, 2)
    assert.deepEqual(state(seneca), { count: 3, from: 'req:count:2' })
    await seneca.close()
  })

  test('an error is a response too', async function () {
    const seneca = await make()
    seneca
      .add('aim:req,on:bad', function (msg, reply) {
        reply(new Error('bad-req'))
      })
      .add('aim:res,on:bad', function (msg) {
        const { state, res } = msg.res()
        state.failed = res instanceof Error
      })

    await assert.rejects(seneca.post('aim:req,on:bad'), /bad-req/)
    assert.deepEqual(state(seneca), { failed: true })
    await seneca.close()
  })

  test('without an aim:res action nothing changes', async function () {
    const seneca = await make({ state: { count: 1 } })
    seneca.add('aim:req,on:other', (msg, reply) => reply({ x: 1 }))
    assert.equal((await seneca.post('aim:req,on:other')).x, 1)
    assert.deepEqual(state(seneca), { count: 1 })
    await seneca.close()
  })
})

describe('responses of a remote service', function () {
  let server
  let endpoint

  before(async function () {
    server = Http.createServer(async function (req, res) {
      let body = ''
      for await (const chunk of req) {
        body += chunk
      }
      const { meta$, ...msg } = JSON.parse(body)
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ incr: msg.incr, meta$: { id: meta$.id } }))
    })
    await new Promise(function (resolve, reject) {
      server.listen(0, '127.0.0.1', resolve).on('error', reject)
    })
    endpoint = 'http://127.0.0.1:' + server.address().port
  })

  after(async function () {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
  })

  test('aim:res changes the state', async function () {
    const seneca = await make(
      { state: { count: 1 } },
      { seneca: { plugin: { browser: { endpoint } } } },
    )
    seneca
      .client({ type: 'browser', pin: 'aim:req' })
      .add('aim:res,on:count', function (msg) {
        const { state, res } = msg.res()
        state.count += res.incr
      })
    await seneca.ready()

    await seneca.post('aim:req,on:count,incr:3')
    assert.deepEqual(state(seneca), { count: 4 })
    await seneca.close()
  })
})

describe('redux$', function () {
  test('gives an action the state', async function () {
    const seneca = await make({ state: { count: 1 } })
    seneca.add({ a: 1, redux$: true }, function add_one(msg, reply, meta) {
      const state = meta.custom.state()
      state.count += msg.x
      reply({ ok: true })
    })

    assert.deepEqual({ ...(await seneca.post('a:1,x:2')) }, { ok: true })
    assert.deepEqual(state(seneca), { count: 3 })
    assert.equal(seneca.find('a:1').name, 'add_one_redux')
    await seneca.close()
  })

  test('gives a message action the state before it waits', async function () {
    const seneca = await make({ state: { count: 1 } })
    seneca.message({ a: 1, redux$: true }, async function (msg, meta) {
      meta.custom.state().count += msg.x
      return { ok: true }
    })
    assert.equal((await seneca.post('a:1,x:2')).ok, true)
    assert.deepEqual(state(seneca), { count: 3 })
    await seneca.close()
  })

  test('the changes of a failed action are dropped', async function () {
    const seneca = await make({ state: { count: 1 } })
    seneca.add({ a: 1, redux$: true }, function (msg, reply, meta) {
      meta.custom.state().count = 2
      throw new Error('bad-action')
    })
    await assert.rejects(seneca.post('a:1'), /bad-action/)
    assert.deepEqual(state(seneca), { count: 1 })
    await seneca.close()
  })

  test('other actions do not get the state', async function () {
    const seneca = await make({ state: { count: 1 } })
    seneca.add('a:1', function (msg, reply, meta) {
      reply({ found: typeof meta.custom.state })
    })
    assert.equal((await seneca.post('a:1')).found, 'undefined')
    await seneca.close()
  })
})
