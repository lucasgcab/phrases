import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import DeleteModal from './DeleteModal'
import { usePhrasesStore } from '../store/phrasesStore'



describe('DeleteModal', () => {
  beforeEach(() => {
    usePhrasesStore.setState({ phrases: [], filter: '' })
    try { localStorage.clear() } catch { }
  })

  it('muestra el título y los botones', () => {
    const longTitle = 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Excepturi iure voluptates necessitatibus voluptatem quia amet, explicabo repellat consequuntur harum, corrupti incidunt perferendis voluptas at illum ut veniam repellendus, consequatur totam.'
    const setVisible = vi.fn()
    const id = 'id-1'

    usePhrasesStore.getState().add(longTitle)

    render(<DeleteModal setVisible={setVisible} id={id} title={longTitle} />)

    const expectedTruncated = longTitle.slice(0, 70) + '...'
    expect(
      screen.getByText(`Vas a eliminar la frase "${expectedTruncated}"`)
    ).toBeInTheDocument()

    expect(screen.getByRole('button', { name: /cancelar/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /borrar/i })).toBeInTheDocument()
  })

  it('Cancelar cierra el modal sin modificar el store', () => {
    const setVisible = vi.fn()
    usePhrasesStore.getState().add('Frase para no borrar')
    const realId = usePhrasesStore.getState().phrases[0].id

    render(<DeleteModal setVisible={setVisible} id={realId} title="Frase para no borrar" />)

    fireEvent.click(screen.getByRole('button', { name: /cancelar/i }))

    expect(setVisible).toHaveBeenCalledWith(false)
    expect(usePhrasesStore.getState().phrases).toHaveLength(1)
  })

  it('Borrar elimina la frase y cierra el modal', () => {
    const setVisible = vi.fn()
    usePhrasesStore.getState().add('Frase a borrar')
    const { id } = usePhrasesStore.getState().phrases[0]

    render(<DeleteModal setVisible={setVisible} id={id} title="Frase a borrar" />)

    fireEvent.click(screen.getByRole('button', { name: /borrar/i }))

    expect(setVisible).toHaveBeenCalledWith(false)
    expect(usePhrasesStore.getState().phrases).toHaveLength(0)
  })
})
