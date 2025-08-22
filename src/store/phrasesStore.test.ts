import { act } from '@testing-library/react'
import { usePhrasesStore } from '../../src/store/phrasesStore'

describe('usePhrasesStore', () => {
  beforeEach(() => {
    act(() => usePhrasesStore.setState({ phrases: [], filter: '' }))
    window.localStorage.clear()
  })

  it('add agrega frase con id y trim', () => {
    act(() => usePhrasesStore.getState().add('  hola  '))
    const { phrases } = usePhrasesStore.getState()
    expect(phrases).toHaveLength(1)
    expect(phrases[0].title).toBe('hola')
    expect(phrases[0].id).toBeTruthy()
  })

  it('edit actualiza por id y trim', () => {
    act(() => usePhrasesStore.getState().add('hola'))
    const id = usePhrasesStore.getState().phrases[0].id
    act(() => usePhrasesStore.getState().edit(id, '  chau  '))
    expect(usePhrasesStore.getState().phrases[0].title).toBe('chau')
  })

  it('remove elimina por id', () => {
    act(() => usePhrasesStore.getState().add('hola'))
    const id = usePhrasesStore.getState().phrases[0].id
    act(() => usePhrasesStore.getState().remove(id))
    expect(usePhrasesStore.getState().phrases).toHaveLength(0)
  })

  it('setFilter setea el filtro', () => {
    act(() => usePhrasesStore.getState().setFilter('abc'))
    expect(usePhrasesStore.getState().filter).toBe('abc')
  })

  it('persist solo guarda phrases (no filter)', () => {
    act(() => {
      const s = usePhrasesStore.getState()
      s.add('hola')
      s.setFilter('xxx')
    })
    const raw = window.localStorage.getItem('phrases-store')
    expect(raw).toBeTruthy()
    const parsed = JSON.parse(raw!)
    expect(parsed.state.phrases).toHaveLength(1)
    expect(parsed.state.filter).toBeUndefined()
  })
})
