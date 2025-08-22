import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import PhraseCard from './PhraseCard'
import { usePhrasesStore } from '../store/phrasesStore'

vi.mock('./AddModal', () => ({
  default: ({ setVisible, title }: any) => (
    <div data-testid="add-modal">
      <p>Editar: {title}</p>
      <button onClick={() => setVisible(false)}>Cerrar Add</button>
    </div>
  ),
}))
vi.mock('./DeleteModal', () => ({
  default: ({ setVisible, title }: any) => (
    <div data-testid="delete-modal">
      <p>Borrar: {title}</p>
      <button onClick={() => setVisible(false)}>Cerrar Delete</button>
    </div>
  ),
}))

describe('PhraseCard', () => {
  beforeEach(() => {
    usePhrasesStore.setState({ phrases: [], filter: '' })
  })

  it('renderiza el título y los botones', () => {
    render(<PhraseCard id="1" title="Hola" />)
    expect(screen.getByText('Hola')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /editar/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /borrar/i })).toBeInTheDocument()
  })

  it('abre el AddModal al hacer click en Editar', () => {
    render(<PhraseCard id="1" title="Hola" />)
    fireEvent.click(screen.getByRole('button', { name: /editar/i }))
    expect(screen.getByTestId('add-modal')).toBeInTheDocument()
  })

  it('abre el DeleteModal al hacer click en Borrar', () => {
    render(<PhraseCard id="1" title="Hola" />)
    fireEvent.click(screen.getByRole('button', { name: /borrar/i }))
    expect(screen.getByTestId('delete-modal')).toBeInTheDocument()
  })

  it('cierra cada modal cuando se dispara su cierre', () => {
    render(<PhraseCard id="1" title="Hola" />)

    fireEvent.click(screen.getByRole('button', { name: /editar/i }))
    expect(screen.getByTestId('add-modal')).toBeInTheDocument()
    fireEvent.click(screen.getByText(/cerrar add/i))
    expect(screen.queryByTestId('add-modal')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /borrar/i }))
    expect(screen.getByTestId('delete-modal')).toBeInTheDocument()
    fireEvent.click(screen.getByText(/cerrar delete/i))
    expect(screen.queryByTestId('delete-modal')).not.toBeInTheDocument()
  })
})
