import * as yup from 'yup'

const schema = yup.object({
    url: yup.string()
      .required('')
      .url('')
})
