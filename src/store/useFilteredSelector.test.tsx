import { describe, it, expect } from 'vitest'
import { act } from '@testing-library/react'
import { useFilteredSelector } from '../../src/store/useFilteredSelector'
import { usePhrasesStore } from '../../src/store/phrasesStore'
import { renderHook } from '@testing-library/react'

describe('useFilteredSelector', () => {
  beforeEach(() => {
    act(() => usePhrasesStore.setState({ phrases: [], filter: '' }))
  })

  it('devuelve todas cuando filter vacío', () => {
    act(() => {
      usePhrasesStore.getState().add('Hola Mundo')
      usePhrasesStore.getState().add('Otro Texto')
    })
    const { result } = renderHook(() => useFilteredSelector())
    expect(result.current).toHaveLength(2)
  })

  it('filtra case-insensitive por includes', () => {
    act(() => {
      usePhrasesStore.getState().add('Hola Mundo')
      usePhrasesStore.getState().add('chau')
      usePhrasesStore.getState().setFilter('  MUN  ')
    })
    const { result } = renderHook(() => useFilteredSelector())
    expect(result.current.map(p => p.title)).toEqual(['Hola Mundo'])
  })
})
