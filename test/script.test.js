/* The umd and iife files as a page loads them, with a script tag: as classic
 * scripts, in a context that has browser globals only (window, self, console,
 * timers, fetch) and none of Node.js (process, require, module, Buffer,
 * global). No real browser runs here. */

const { test } = require('node:test')
const assert = require('node:assert/strict')
const Fs = require('node:fs')
const Path = require('node:path')
const Vm = require('node:vm')

const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')

const { file } = require('./load-seneca.js')

function browserContext(scripts) {
  const quiet = () => {}
  const win = {
    console: { log: quiet, info: quiet, debug: quiet, error: quiet, warn: quiet },
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    queueMicrotask,
    fetch,
    URL,
    TextEncoder,
    TextDecoder,
    AbortController,
    // The page brings its own React.
    React,
  }
  win.window = win
  win.self = win
  const context = Vm.createContext(win)
  for (const script of scripts) {
    Vm.runInContext(Fs.readFileSync(script, 'utf8'), context, {
      filename: Path.basename(script),
    })
  }
  return context
}

for (const format of ['umd', 'iife']) {
  test(format, async function () {
    const context = browserContext([
      file,
      Path.join(__dirname, '..', 'dist', `seneca-redux.${format}.js`),
    ])

    for (const name of ['process', 'require', 'module', 'Buffer', 'global']) {
      assert.equal(Vm.runInContext('typeof ' + name, context), 'undefined')
    }

    // The code below runs inside the context, as page code would.
    const out = await Vm.runInContext(
      `(async function () {
        const seneca = Seneca({ log: 'silent' })
          .use(SenecaRedux.default, { state: { count: 1 }, slot: { foo: {} } })
          .add('aim:req,on:count', (msg, reply) => reply({ incr: msg.incr }))
          .add('aim:res,on:count', function (msg) {
            const { state, res } = msg.res()
            state.count += res.incr
          })
        await seneca.ready()
        await seneca.post('aim:req,on:count,incr:2')
        await seneca.post('aim:store,set:state,section:a.b,content:3')

        const state = seneca.export('Redux/store').getState().seneca
        await seneca.close()
        return JSON.stringify({
          count: state.count,
          a: state.a,
          slots: Object.keys(state.entity.item),
        })
      })()`,
      context,
    )
    assert.deepEqual(JSON.parse(out), {
      count: 3,
      a: { b: 3 },
      slots: ['foo'],
    })

    const { SenecaProvider, useSeneca } = context.SenecaRedux
    const App = () => useSeneca().name
    assert.equal(
      renderToStaticMarkup(
        React.createElement(
          SenecaProvider,
          { seneca: { name: 'mine' } },
          React.createElement(App),
        ),
      ),
      'mine',
    )
  })
}
