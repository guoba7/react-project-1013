import { StrictMode } from 'react'
import { renderHook } from '@testing-library/react'

export * from '@testing-library/react'

const Wrapper = process.env.REACT_MODE === 'strict' ? StrictMode : undefined

const customeRender: typeof renderHook = (ui, options) =>
  renderHook(ui, { wrapper: Wrapper, ...options })

export { customeRender as renderHook }
