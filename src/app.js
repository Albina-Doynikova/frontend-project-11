import * as yup from 'yup'
import elements from './elements.js'
import state from './state.js'
import view from './view.js'
import i18next from 'i18next'
import ru from './locales/ru.js'
import axios from 'axios'
import getParsingData from './parser.js'

let nextId = 1
const getUniqueId = () => {
  const id = nextId
  nextId += 1
  return id
}

i18next.init({
  lng: 'ru',
  resources: { ru },
})

yup.setLocale({
  mixed: {
    required: () => 'errors.required',
    notOneOf: () => 'errors.duplicate',
  },
  string: {
    url: () => 'errors.url',
  },
})

const { form, input } = elements

const schema = yup.object({
    url: yup.string().trim().required().url().notOneOf(state.feeds.map((feed) => feed.url)),
})

view(state, elements)

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const url = input.value

   if (url.trim() === '') {
    state.form.error = 'errors.required'
    return
  }

  if (state.feeds.some((feed) => feed.url === url)) {
    state.form.error = 'errors.duplicate'
    return
  }

  schema.validate({ url })
    .then(() => {
      state.form.error = ''
      state.loadingProcess = { status: 'loading', error: null }

      const proxyUrl = `https://allorigins.hexlet.app/get?disableCache=true&url=${encodeURIComponent(url)}`
      return axios.get(proxyUrl)
    })
    .then((response) => {
      const parsed = getParsingData(response.data.contents)
      const feedId = getUniqueId()

      const feed = {
        id: feedId,
        url,
        title: parsed.title,
        description: parsed.description,
      }

      const posts = parsed.items.map((post) => ({
        ...post,
        id: getUniqueId(),
        feedId,
      }))

      state.feeds.unshift(feed)
      state.posts.unshift(...posts)
      state.loadingProcess = { status: 'success', error: null }
      state.form.error = ''
      form.reset()
      input.focus()
    })
    .catch((error) => {
      if (error.name === 'ValidationError') {
        state.form.error = error.message
        return
      }

      let errorKey = 'errors.unknown'
      if (error.isAxiosError) errorKey = 'errors.network' 
      if (error.isParsingError) errorKey = 'errors.notRSS'

      state.loadingProcess = { status: 'failed', error: errorKey }
    })
})

const fetchNewPosts = (state) => {
  const promises = state.feeds.map((feed) => {
    const proxyUrl = `https://allorigins.hexlet.app/get?disableCache=true&url=${encodeURIComponent(feed.url)}`

    return axios.get(proxyUrl).then((response) => {
      const parsed = getParsingData(response.data.contents)

      const oldTitles = new Set(
        state.posts
          .filter((post) => post.feedId === feed.id)
          .map((post) => post.title)
      )

      parsed.items.forEach((item) => {
        if (!oldTitles.has(item.title)) {
          state.posts.unshift({
            ...item,
            id: getUniqueId(),
            feedId: feed.id,
          })
        }
      })
    }).catch(() => {})
  })

  Promise.all(promises).finally(() => {
    setTimeout(() => fetchNewPosts(state), 5000)
  })
}

fetchNewPosts(state)

elements.modalLink.textContent = i18next.t('readFull')
elements.modalClose.textContent = i18next.t('close')

elements.postsContainer.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]')
  if (!button) return

  const postId = button.dataset.id
  const post = state.posts.find((p) => String(p.id) === postId)
  if (!post) return

  state.watchedPosts.add(post.id)

  elements.modalTitle.textContent = post.title
  elements.modalDescription.textContent = post.description || ''
  elements.modalLink.href = post.link

  elements.dialog.showModal()
})

elements.modalClose.addEventListener('click', () => {
  elements.dialog.close()
})
