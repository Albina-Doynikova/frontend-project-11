import { subscribe, snapshot } from 'valtio/vanilla'

const view = (state, elements) => {
  const { input, feedback } = elements

  const render = () => {
    const snap = snapshot(state)

    if (snap.form.error) {
      input.classList.add('is-invalid')
      feedback.textContent = snap.form.error
    } else {
      input.classList.remove('is-invalid')
      feedback.textContent = ''
    }
  }

  subscribe(state, render)
  render()
}

export default view