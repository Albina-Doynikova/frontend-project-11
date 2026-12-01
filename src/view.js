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
  }

  subscribe(state, render)
  render()
}

export default view