// Run the actual route with a fake transport. No credentials or network required.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const ts = require('typescript')
const { test } = require('node:test')

function load(file, imports = {}) {
  const source = fs.readFileSync(file, 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true,
  } })
  const result = {}
  const resolve = id => {
    assert(Object.hasOwn(imports, id), 'Unmocked import ' + id)
    return imports[id]
  }
  new Function('exports', 'require', 'process', 'console', outputText)(
    result, resolve, { env: {} }, { error() {} }
  )
  return result
}

test('reject malformed requests before sending and handle mail failures', async () => {
  let fail = false
  const sent = []
  const { POST } = load('src/app/api/contact/route.ts', {
    'next/server': require('next/server'),
    '../../../lib/enquiry': load('src/lib/enquiry.ts'),
    nodemailer: {
      createTransport: () => ({
        async sendMail(mail) {
          sent.push(mail)
          if (fail) throw Error('simulated delivery failure')
        },
      }),
    },
  })
  const valid = { name: ' Test ', email: 'test@example.invalid', message: ' Test message ' }
  const send = (body, type = 'application/json') => POST(new Request('http://localhost/api/contact', {
    method: 'POST', headers: { 'content-type': type },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }))
  for (const value of ['{', null, {}, [], { ...valid, name: 42 }, { ...valid, message: ' ' },
    { ...valid, name: 'a\nb' }, { ...valid, email: 'invalid' }, { ...valid, message: 'x'.repeat(5001) }]) {
    assert.equal((await send(value)).status, 400)
  }
  assert.equal((await send(valid, 'text/plain')).status, 415)
  assert.equal((await send('x'.repeat(32769))).status, 413)
  assert.equal(sent.length, 0)
  fail = true
  assert.equal((await send(valid)).status, 500)
  fail = false
  assert.equal((await send(valid)).status, 200)
  assert.equal(sent.length, 2)
  assert.equal(sent[1].subject, 'New contact message from Test')
  assert.equal(sent[1].text, 'Test message\n\nFrom: Test <test@example.invalid>')
})
