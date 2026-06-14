/**
 * title: 基础用法
 * desc: unmountedRef.current 代表组件是否已经卸载
 */

import { useBoolean, useUnmountedRef } from 'guoba7-hooks'
import { message } from 'antd'
import { useEffect } from 'react'

const MyComponent = () => {
  const unmountedRef = useUnmountedRef()
  useEffect(() => {
    setTimeout(() => {
      if (!unmountedRef.current) {
        message.info('component is alive')
      }
    }, 3000)
  }, [])
  return <p>Hello World!</p>
}

export default () => {
  const [state, { toggle }] = useBoolean(true)

  return (
    <>
      <button type="button" onClick={toggle}>
        {state ? 'unmounted' : 'mount'}
      </button>
      {state && <MyComponent />}
    </>
  )
}
