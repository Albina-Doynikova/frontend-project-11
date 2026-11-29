import * as yup from 'yup'
import elements from './elements.js'
import state from './state.js'
import view from './view.js'

const { form, input, feedback } = elements

const schema = yup.object({
    url: yup.string()
      .required('Не должно быть пустым')
      .url('Ссылка должна быть валидным URL')
})

view(state, elements)

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const url = input.value

  if (state.feeds.includes(url)) {
    state.form.error = 'RSS уже существует'
    return
  }

  schema.validate({ url })
    .then(() => {
      state.feeds.push(url)
      state.form.error = ''
      form.reset()
      input.focus()
    })
    .catch((error) => {
      state.form.error = error.message
    })
})
