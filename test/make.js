/* The built bundle of the plugin, in the Seneca 4 of @seneca/browser. The
 * bundle is loaded by the package name, so the tests also cover the
 * `exports` of package.json. Run `npm run build` first. */

const Entity = require('@seneca/entity')

const { Seneca, bundle } = require('./load-seneca.js')

const SenecaRedux = require('@seneca/redux')

// An instance with the entity plugin and the redux plugin.
function make(options, spec = {}) {
  return new Promise(function (resolve, reject) {
    const seneca = Seneca({
      legacy: false,
      log: 'silent',
      system: { exit: () => {} },
      ...spec.seneca,
    })
    seneca
      .error(reject)
      .use(Entity)
      .use(spec.plugin || SenecaRedux.default, options || {})
      .ready(function () {
        // From here the tests handle the errors.
        seneca.error(() => {})
        resolve(seneca)
      })
  })
}

function state(seneca) {
  return seneca.export('Redux/store').getState().seneca
}

module.exports = { make, state, bundle }
