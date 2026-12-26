import { subscribe, snapshot } from 'valtio/vanilla'
import i18next from 'i18next'

const view = (state, elements) => {
  const render = () => {
    const snap = snapshot(state)
    const { input, feedback, feedsContainer, postsContainer } = elements

  if (snap.form.error) {
  input.classList.add('border-red-500')
  feedback.textContent = i18next.t(snap.form.error)
} else if (snap.loadingProcess.status === 'loading') {
  input.classList.remove('border-red-500')
  feedback.textContent = i18next.t('loading.loading')
} else if (snap.loadingProcess.status === 'success') {
  input.classList.remove('border-red-500')
  feedback.textContent = i18next.t('loading.success')
} else if (snap.loadingProcess.status === 'failed') {
  input.classList.remove('border-red-500')
  feedback.textContent = i18next.t(snap.loadingProcess.error)
} else {
  input.classList.remove('border-red-500')
  feedback.textContent = ''
}

    feedsContainer.innerHTML = `
      <h2>${i18next.t('feeds')}</h2>
      <ul>
        ${snap.feeds.map((feed) => `
          <li>
            <h3>${feed.title}</h3>
            <p>${feed.description}</p>
          </li>
        `).join('')}
      </ul>
    `

    postsContainer.innerHTML = `
      <h2>${i18next.t('posts')}</h2>
      <ul>
        ${snap.posts.map((post) => {
          const isSeen = snap.watchedPosts.has(post.id)
          return `
            <li>
              <a href="${post.link}" target="_blank"
              data-seen="${isSeen}"
                 class="${isSeen ? '' : 'font-bold'}">${post.title}</a>
              <button type="button" data-id="${post.id}">
                ${i18next.t('preview')}
              </button>
            </li>
          `
        }).join('')}
      </ul>
    `
  }

  subscribe(state, render)
  render()
}

export default view