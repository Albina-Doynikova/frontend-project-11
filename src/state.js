import { proxy } from 'valtio/vanilla'

const state = proxy({
  form: { url: '', error: '' },
    feeds: [],
    postrs: [],
    loadingProcess: { status: 'idle', error: null },
})

export default state