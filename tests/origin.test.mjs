import assert from 'node:assert/strict'
import { test } from 'node:test'

import { visitParams, withOrigin } from '../lib/origin.mjs'

const APP = 'https://app.suagrana.com'
const SIGNUP = `${APP}/login?criar=1`

test('campanha do link segue pro cadastro', () => {
  const p = visitParams(
    '?utm_source=instagram&utm_medium=ads&utm_campaign=assinaturas&fbclid=abc',
    'https://l.instagram.com/'
  )
  assert.equal(
    withOrigin(SIGNUP, APP, p),
    `${SIGNUP}&utm_source=instagram&utm_medium=ads&utm_campaign=assinaturas`
  )
})
test('sem marcação, usa a rede de onde veio', () => {
  assert.deepEqual(visitParams('', 'https://www.tiktok.com/'), {
    utm_source: 'tiktok',
  })
  assert.deepEqual(visitParams('', 'https://exemplo.com/'), {})
  assert.deepEqual(visitParams('', ''), {})
})
test('clique de anúncio vira só o nome da rede', () => {
  assert.deepEqual(visitParams('?ttclid=x', ''), {
    utm_source: 'tiktok',
    utm_medium: 'ads',
  })
  assert.deepEqual(visitParams('?fbclid=x', ''), { utm_source: 'meta' })
})
test('e-mail no link não passa; outros links não mudam', () => {
  assert.deepEqual(visitParams('?utm_source=a@b.com', ''), {})
  const p = { utm_source: 'instagram' }
  for (const h of ['https://wa.me/55', 'mailto:a@b.com', 'https://suagrana.com/'])
    assert.equal(withOrigin(h, APP, p), h)
  const once = withOrigin(SIGNUP, APP, p)
  assert.equal(withOrigin(once, APP, p), once)
})
