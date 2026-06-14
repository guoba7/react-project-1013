import { useMount, useBoolean } from 'guoba7-hooks'
import { message } from 'antd'

const MyComponent = () => {
  useMount(() => {
    message.info('mount')
  })
  return <div>Hello World</div>
}

export default () => {
  const [state, { toggle }] = useBoolean(false)

  return (
    <>
      <button type="button" onClick={toggle}>
        {state ? 'unmount' : 'mount'}
      </button>
      {state && <MyComponent />}
    </>
  )
}
