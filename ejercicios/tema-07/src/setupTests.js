import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// sin globals no hay limpieza automatica: desmonto lo renderizado tras cada test
afterEach(() => {
  cleanup()
})
