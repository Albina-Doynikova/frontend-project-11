import { proxy } from 'valtio/vanilla'

const state = proxy({
  form: { url: '', error: '', valid: true },
    feeds: [],
})

export default state