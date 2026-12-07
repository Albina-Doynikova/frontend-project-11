import { subscribe, snapshot } from 'valtio/vanilla'
import i18next from 'i18next'

const view = (state, elements) => {
  const render = () => {
    const snap = snapshot(state)
    const { input, feedback } = elements

    if (snap.form.error) {
      input.classList.add('is-invalid')
      feedback.textContent = i18next.t(snap.form.error)
    } else {
      input.classList.remove('is-invalid')
      feedback.textContent = ''
    }

    if (snap.loadingProcess.status === 'loading') {
      feedback.textContent = i18next.t('loading.loading')
    } else if (snap.loadingProcess.status === 'success') {
      feedback.textContent = i18next.t('loading.success')
    } else if (snap.loadingProcess.status === 'failed') {
      feedback.textContent = i18next.t(snap.loadingProcess.error)
    }
  
    const feedsContainer = document.querySelector('.feeds')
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
    
    const postsContainer = document.querySelector('.posts')
    postsContainer.innerHTML = `
      <h2>${i18next.t('posts')}</h2>
      <ul>
        ${snap.posts.map((post) => `
          <li>
            <a href="${post.link}" target="_blank">${post.title}</a>
          </li>
        `).join('')}
      </ul>
    `
  }

  subscribe(state, render)
  render()
}

export default view