import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import Filter from './Filter'
import { usePhrasesStore } from '../store/phrasesStore'

describe('Filter', () => {
  beforeEach(() => {
    usePhrasesStore.setState({ phrases: [], filter: '' })
  })

  it('muestra el valor inicial del filtro', () => {
    usePhrasesStore.setState({ filter: 'hola' })
    render(<Filter />)
    expect(screen.getByRole('searchbox')).toHaveValue('hola')
  })

  it('actualiza el store cuando se escribe', () => {
    render(<Filter />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'nuevo' } })
    expect(usePhrasesStore.getState().filter).toBe('nuevo')
  })
})
