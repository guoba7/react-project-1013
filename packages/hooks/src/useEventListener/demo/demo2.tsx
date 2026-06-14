import { useState } from 'react'
import { useEventListener } from 'guoba7-hooks'

export default () => {
  const [value, setValue] = useState('')

  useEventListener('keydown', (ev) => {
    setValue(ev.code)
  })

  return <p>Your press key is {value}</p>
}
