
const Express = require('express')
const CookieParser = require('cookie-parser')
const Seneca = require('seneca')


const PORT = {
  express: 51600
}


const seneca = new Seneca({legacy:false})
      .test('print')
      .use('entity')
      .use('repl')
      .use('gateway$public', {
        allow: {
          'aim:req,on:count': [],
          // The messages of @seneca/browser-store.
          'aim:req,on:entity,save:entity': [{ name: 'foo' }],
          'aim:req,on:entity,load:entity': [{ name: 'foo' }],
          'aim:req,on:entity,list:entity': [{ name: 'foo' }],
          'aim:req,on:entity,remove:entity': [{ name: 'foo' }],
        },
        error: {
          message: true,
          details: true,
        },
        debug: {
          response: true,
          log: true,
        }
      })
      .use('gateway-express$public', {})

      // .use('gateway$private', {})
      // .use('gateway-express$private', {
      //  auth: { token: { name: 'seneca-redux-app-auth-example' } }
      // })
      // .use(
      //   'gateway-auth$private',
      //   {
      //     spec: {
      //       express_cookie: {
      //         active: true,
      //         user: { auth: true, require: true }
      //       }
      //     }
      //   }
      // )

      .use(function count() {
        const seneca = this
        
        seneca
          .message('aim:count,cmd:incr', { incr: Number }, async function cmdIncr(msg) {
            return {ok:true,incr:msg.incr}
          })
          .message('aim:count,cmd:error', { message: String }, async function cmdError(msg) {
            if(msg.reserr) {
              return new Error(msg.message)
            }
            throw new Error(msg.message)
          })

      })

      .use(function api() {
        const seneca = this
        
        seneca
          .message('aim:req,on:count,cmd:incr', async function(msg) {
            let res = await this.post('aim:count,cmd:incr', {incr:msg.incr})
            if(!res.ok) {
              return {ok:false,why:res.why}
            }
            return {
              ok:true,
              incr: res.incr
            }
          })
          .message('aim:req,on:count,cmd:error', async function(msg) {
            return this.post('aim:count,on:null', msg)
          })
        
        seneca
          .fix('aim:req,on:entity')
          .message('save:entity', async function save(msg) {
            return {
              ok: true,
              item: (await this.entity(canon(msg)).save$(msg.ent)).data$(),
            }
          })
          .message('load:entity', async function save(msg) {
            return {
              ok: true,
              item: (await this.entity(canon(msg)).load$(msg.q))?.data$(),
            }
          })
          .message('list:entity', async function save(msg) {
            return {
              ok: true,
              list: (await this.entity(canon(msg)).list$(msg.q)).map((n) =>
                n.data$(),
              ),
            }
          })
          .message('remove:entity', async function remove(msg) {
            return {
              ok: true,
              item: (
                await this.entity(canon(msg)).remove$({ ...msg.q, load$: true })
              )?.data$(),
            }
          })
      })


      .ready(async function() {
        const seneca = this

        console.log('aim:count,cmd:incr',
                    await seneca.post('aim:count,cmd:incr,incr:1'))

        console.log('aim:req,on:count,cmd:incr',
                    await seneca.post('aim:req,on:count,cmd:incr,incr:1'))

        runExpress(seneca)
      })


function canon(msg) {
  return {
    zone: msg.zone,
    base: msg.base,
    name: msg.name,
  }
}

function runExpress(seneca) {
  const app = Express()

  app
    .use(Express.json())
    .use(new CookieParser())
    .post(
      '/api/public/:end',
      seneca.export('gateway-express$public/handler')
    )
    // .post(
    //   '/api/private/:end',
    //   seneca.export('gateway-express$private/handler')
    // )
    .listen(PORT.express)

}
