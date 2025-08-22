import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import AddModal from './AddModal'
import { usePhrasesStore } from '../store/phrasesStore'

describe('AddModal', () => {
  beforeEach(() => {
    usePhrasesStore.setState({ phrases: [], filter: '' })
    try {
      localStorage.clear()
    } catch {}
  })

  it('inicia con Confirmar deshabilitado cuando no hay input', () => {
    const setVisible = vi.fn()
    render(<AddModal setVisible={setVisible} />)
    const confirmBtn = screen.getByRole('button', { name: /confirmar/i })
    expect(confirmBtn).toBeDisabled()
  })

  it('agrega una frase y cierra el modal al confirmar', () => {
    const setVisible = vi.fn()
    render(<AddModal setVisible={setVisible} />)

    const textarea = screen.getByRole('textbox')
    fireEvent.change(textarea, { target: { value: 'Hola mundo' } })

    const confirmBtn = screen.getByRole('button', { name: /confirmar/i })
    expect(confirmBtn).toBeEnabled()

    fireEvent.click(confirmBtn)

    const { phrases } = usePhrasesStore.getState()
    expect(phrases).toHaveLength(1)
    expect(phrases[0].title).toBe('Hola mundo')
    expect(setVisible).toHaveBeenCalledWith(false)
  })

  it('edita una frase existente cuando se pasa id y title', () => {
    usePhrasesStore.getState().add('Vieja frase')
    const id = usePhrasesStore.getState().phrases[0].id

    const setVisible = vi.fn()
    render(<AddModal setVisible={setVisible} id={id} title="Vieja frase" />)

    const textarea = screen.getByRole('textbox')
    fireEvent.change(textarea, { target: { value: 'Frase nueva' } })

    fireEvent.click(screen.getByRole('button', { name: /confirmar/i }))

    const { phrases } = usePhrasesStore.getState()
    expect(phrases).toHaveLength(1)
    expect(phrases[0].id).toBe(id)
    expect(phrases[0].title).toBe('Frase nueva')
    expect(setVisible).toHaveBeenCalledWith(false)
  })

  it('Cancelar cierra el modal sin modificar el store', () => {
    const setVisible = vi.fn()
    render(<AddModal setVisible={setVisible} />)

    fireEvent.click(screen.getByRole('button', { name: /cancelar/i }))

    const { phrases } = usePhrasesStore.getState()
    expect(phrases).toHaveLength(0)
    expect(setVisible).toHaveBeenCalledWith(false)
  })
})
