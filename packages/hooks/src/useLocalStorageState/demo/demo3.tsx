import { useLocalStorageState } from 'guoba7-hooks'

export default () => {
  const [message, setMessage] = useLocalStorageState('use-local-storage-state-demo3', {
    defaultValue: 'hello nn',
    serializer: (value) => value ?? '',
    deserializer: (value) => value
  })

  return (
    <>
      <input value={message || ''} onChange={(e) => setMessage(e.target.value)} />
      <button type="button" onClick={() => setMessage('hello nn')}>
        reset
      </button>
      <button type="button" onClick={() => setMessage(undefined)}>
        clear
      </button>
    </>
  )
}
