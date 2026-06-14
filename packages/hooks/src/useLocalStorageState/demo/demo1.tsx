import { useLocalStorageState } from 'guoba7-hooks'

export default () => {
  const [message, setMessage] = useLocalStorageState('use-local-storage-state', {
    defaultValue: 'hello guoba7-hooks'
  })

  return (
    <>
      <input
        type="text"
        value={message || ''}
        placeholder="请输入"
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="button" onClick={() => setMessage('hello guoba7-hooks')}>
        Reset
      </button>
      <button type="button" onClick={() => setMessage(undefined)}>
        清空
      </button>
    </>
  )
}
