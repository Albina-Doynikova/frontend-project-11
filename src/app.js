import * as yup from 'yup'
import elements from './elements.js'
import state from './state.js'
import view from './view.js'
import i18next from 'i18next'
import ru from './locales/ru.js'

i18next.init({
  lng: 'ru',
  resources: { ru },
})

yup.setLocale({
  mixed: {
    required: () => i18next.t('errors.required'),
  },
  string: {
    url: () => i18next.t('errors.url'),
  },
})

const { form, input } = elements

const schema = yup.object({
    url: yup.string().required().url(),
})

view(state, elements)

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const url = input.value

  if (state.feeds.includes(url)) {
    state.form.error = 'errors.duplicate'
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
