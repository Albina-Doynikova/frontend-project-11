import { proxy } from 'valtio/vanilla'

const state = proxy({
  form: { url: '', error: '' },
    feeds: [],
    posts: [],
    loadingProcess: { status: 'idle', error: null },
})

export default state