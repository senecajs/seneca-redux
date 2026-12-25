/* Slots, and the entity messages that fill them. */

const { test, describe, before } = require('node:test')
const assert = require('node:assert/strict')

const { make, state } = require('./make.js')

const INITIAL = { state: 'initial', when: 0, error: null }

describe('slots', function () {
  test('start empty', async function () {
    const seneca = await make({
      state: { count: 0 },
      slot: { foo: {}, 'red/bar': {} },
    })
    assert.deepEqual(state(seneca), {
      count: 0,
      entity: {
        meta: { foo: { item: INITIAL, list: INITIAL } },
        item: { foo: null },
        list: { foo: [] },
      },
      red: {
        entity: {
          meta: { bar: { item: INITIAL, list: INITIAL } },
          item: { bar: null },
          list: { bar: [] },
        },
      },
    })
    await seneca.close()
  })

  test('slotSelectors', async function () {
    const seneca = await make({ slot: { main: {}, foo: {}, 'red/bar': {} } })
    const slotSelectors = seneca.export('Redux/slotSelectors')
    const all = seneca.export('Redux/store').getState()

    for (const [path, space, slot] of [
      [undefined, ['entity'], 'main'],
      ['', ['entity'], 'main'],
      ['foo', ['entity'], 'foo'],
      ['/foo', ['entity'], 'foo'],
      ['red/bar', ['red', 'entity'], 'bar'],
      ['red.entity/bar', ['red', 'entity'], 'bar'],
    ]) {
      const found = slotSelectors(path)
      assert.deepEqual(found.space, space, path)
      assert.equal(found.slot, slot, path)
      assert.equal(found.selectItem(all), null, path)
      assert.deepEqual(found.selectList(all), [], path)
      assert.deepEqual(found.selectMeta(all, 'item'), INITIAL, path)
      assert.deepEqual(found.selectMeta(all, 'list'), INITIAL, path)
    }
    await seneca.close()
  })

  test('entityPrepare', async function () {
    const seneca = await make()
    const own = { a: 1 }
    seneca.export('Redux/entityPrepare')(own, 'b.c/d')
    assert.deepEqual(own, {
      a: 1,
      b: {
        c: {
          entity: {
            meta: { d: { item: INITIAL, list: INITIAL } },
            item: { d: null },
            list: { d: [] },
          },
        },
      },
    })
    await seneca.close()
  })
})

describe('entities', function () {
  async function setup(options) {
    const seneca = await make({ slot: { foo: {}, 'red/bar': {} }, ...options })
    const slot = (path) => {
      const all = seneca.export('Redux/store').getState()
      const found = seneca.export('Redux/slotSelectors')(path)
      return {
        item: found.selectItem(all),
        list: found.selectList(all),
        itemMeta: found.selectMeta(all, 'item'),
        listMeta: found.selectMeta(all, 'list'),
      }
    }
    for (const [id, x] of [
      ['f1', 1],
      ['f2', 2],
    ]) {
      await seneca.entity('foo').data$({ id$: id, x }).save$()
    }
    return { seneca, slot }
  }

  const f = (id, x) => ({ entity$: slotCanon, id, x })
  let slotCanon

  before(async function () {
    // The canon that data$() gives.
    const seneca = await make()
    slotCanon = seneca.entity('foo').data$().entity$
    await seneca.close()
  })

  test('without slot$ nothing is stored', async function () {
    const { seneca, slot } = await setup()
    await seneca.entity('foo').load$({ id: 'f1' })
    await seneca.entity('foo').list$()
    assert.deepEqual(slot('foo'), {
      item: null,
      list: [],
      itemMeta: INITIAL,
      listMeta: INITIAL,
    })
    await seneca.close()
  })

  test('load', async function () {
    const { seneca, slot } = await setup()
    const start = Date.now()

    const f1 = await seneca.entity('foo').load$({ id: 'f1', slot$: 'foo' })
    assert.equal(f1.x, 1)

    let foo = slot('foo')
    assert.deepEqual(foo.item, f('f1', 1))
    // The item is also added to the list.
    assert.deepEqual(foo.list, [f('f1', 1)])
    assert.equal(foo.itemMeta.state, 'loaded')
    assert.equal(foo.itemMeta.error, null)
    assert.ok(start <= foo.itemMeta.when)
    assert.deepEqual(foo.listMeta, INITIAL)

    // The slot of another space is not changed.
    assert.equal(slot('red/bar').item, null)
    await seneca.entity('foo').load$({ id: 'f2', slot$: 'red/bar' })
    assert.deepEqual(slot('red/bar').item, f('f2', 2))
    assert.deepEqual(slot('foo').item, f('f1', 1))

    // Not found: the item stays.
    assert.equal(
      await seneca.entity('foo').load$({ id: 'f0', slot$: 'foo' }),
      null,
    )
    foo = slot('foo')
    assert.equal(foo.itemMeta.state, 'done')
    assert.deepEqual(foo.item, f('f1', 1))
    await seneca.close()
  })

  test('add$ keeps the item out of the list', async function () {
    const { seneca, slot } = await setup()
    await seneca.entity('foo').load$({ id: 'f1', slot$: 'foo', add$: true })
    assert.deepEqual(slot('foo').item, f('f1', 1))
    assert.deepEqual(slot('foo').list, [])
    await seneca.close()
  })

  test('list', async function () {
    const { seneca, slot } = await setup()
    await seneca.entity('foo').list$({ slot$: 'foo' })
    const foo = slot('foo')
    assert.deepEqual(foo.list, [f('f1', 1), f('f2', 2)])
    assert.equal(foo.listMeta.state, 'listed')
    assert.equal(foo.item, null)
    assert.deepEqual(foo.itemMeta, INITIAL)
    await seneca.close()
  })

  test('save', async function () {
    const { seneca, slot } = await setup()
    await seneca.entity('foo').list$({ slot$: 'foo' })

    const f1 = await seneca.entity('foo').load$('f1')
    f1.x = 11
    f1.slot$ = 'foo'
    await f1.save$()

    let foo = slot('foo')
    assert.deepEqual(foo.item, f('f1', 11))
    // The item is replaced in the list, at the same place.
    assert.deepEqual(foo.list, [f('f1', 11), f('f2', 2)])
    assert.equal(foo.itemMeta.state, 'saved')

    // A new item goes to the end.
    const f3 = seneca.entity('foo').make$({ id$: 'f3', x: 3 })
    f3.slot$ = 'foo'
    await f3.save$()
    foo = slot('foo')
    assert.deepEqual(foo.item, f('f3', 3))
    assert.deepEqual(foo.list, [f('f1', 11), f('f2', 2), f('f3', 3)])
    await seneca.close()
  })

  test('remove', async function () {
    const { seneca, slot } = await setup()
    await seneca.entity('foo').list$({ slot$: 'foo' })
    await seneca.entity('foo').load$({ id: 'f1', slot$: 'foo' })

    await seneca.entity('foo').remove$({ id: 'f2', slot$: 'foo' })
    let foo = slot('foo')
    assert.deepEqual(foo.list, [f('f1', 1)])
    assert.deepEqual(foo.item, f('f1', 1))
    assert.equal(foo.itemMeta.state, 'loaded')

    await seneca.entity('foo').remove$({ id: 'f1', slot$: 'foo' })
    foo = slot('foo')
    assert.deepEqual(foo.list, [])
    assert.equal(foo.item, null)
    assert.equal(foo.itemMeta.state, 'removed')
    await seneca.close()
  })

  test('remove with the removed entity as the result', async function () {
    const { seneca, slot } = await setup()
    await seneca.entity('foo').list$({ slot$: 'foo' })
    await seneca.entity('foo').load$({ id: 'f1', slot$: 'foo' })

    const f1 = await seneca
      .entity('foo')
      .remove$({ id: 'f1', slot$: 'foo', load$: true })
    assert.equal(f1.id, 'f1')
    assert.deepEqual(slot('foo').list, [f('f2', 2)])
    assert.equal(slot('foo').item, null)
    assert.equal(slot('foo').itemMeta.state, 'removed')
    await seneca.close()
  })

  test('error', async function () {
    const { seneca, slot } = await setup()
    seneca.add('sys:entity,cmd:load,name:bad', function (msg, reply) {
      const err = new Error('bad-load')
      err.code = 'bad_load'
      reply(err)
    })
    await assert.rejects(
      seneca.entity('bad').load$({ id: 'b1', slot$: 'foo' }),
      /bad-load/,
    )
    const meta = slot('foo').itemMeta
    assert.equal(meta.state, 'error')
    assert.equal(meta.error.code, 'bad_load')
    assert.equal(slot('foo').item, null)

    // The next result clears the error.
    await seneca.entity('foo').load$({ id: 'f1', slot$: 'foo' })
    assert.equal(slot('foo').itemMeta.state, 'loaded')
    assert.equal(slot('foo').itemMeta.error, null)
    await seneca.close()
  })

  test('a slot must be declared', async function () {
    const { seneca } = await setup()
    await assert.rejects(
      seneca.entity('foo').load$({ id: 'f1', slot$: 'nope' }),
      { code: 'sub_outward_action_failed', message: /slot not prepared: nope/ },
    )
    await seneca.close()
  })
})
