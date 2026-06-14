import { useUpdate } from 'guoba7-hooks'

export default () => {
  const update = useUpdate()

  return (
    <>
      <div>Time: {Date.now()}</div>
      <button type="button" onClick={update} style={{ marginTop: 8 }}>
        update
      </button>
    </>
  )
}
