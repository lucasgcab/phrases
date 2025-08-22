import { render, screen } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import PhrasesList from './PhrasesList'
import { usePhrasesStore } from '../store/phrasesStore'

vi.mock('./PhraseCard', () => ({
  default: ({ title }: { id: string; title: string }) => (
    <div data-testid="phrase-card">{title}</div>
  ),
}))

describe('PhrasesList', () => {
  beforeEach(() => {
    usePhrasesStore.setState({ phrases: [], filter: '' })
    try { localStorage.clear() } catch {}
  })

  it('muestra "Agrega tus frases" cuando no hay frases y no hay filtro', () => {
    render(<PhrasesList />)
    expect(screen.getByText('Agrega tus frases')).toBeInTheDocument()
    expect(screen.queryByText('No se encontraron frases')).not.toBeInTheDocument()
  })

  it('muestra "No se encontraron frases" cuando hay filtro y no hay coincidencias', () => {
    usePhrasesStore.setState({ filter: 'xyz' })
    render(<PhrasesList />)
    expect(screen.getByText('No se encontraron frases')).toBeInTheDocument()
    expect(screen.queryByText('Agrega tus frases')).not.toBeInTheDocument()
  })

  it('renderiza los PhraseCard cuando hay frases', () => {
    const s = usePhrasesStore.getState()
    s.add('Hola')
    s.add('Chau')

    render(<PhrasesList />)

    const cards = screen.getAllByTestId('phrase-card')
    expect(cards).toHaveLength(2)
    expect(screen.getByText('Hola')).toBeInTheDocument()
    expect(screen.getByText('Chau')).toBeInTheDocument()
    expect(screen.queryByText('Agrega tus frases')).not.toBeInTheDocument()
    expect(screen.queryByText('No se encontraron frases')).not.toBeInTheDocument()
  })

  it('respeta el filtro (case-insensitive, includes)', () => {
    const s = usePhrasesStore.getState()
    s.add('React')
    s.add('Zustand')
    s.setFilter('zUs')

    render(<PhrasesList />)

    expect(screen.queryByText('React')).not.toBeInTheDocument()
    expect(screen.getByText('Zustand')).toBeInTheDocument()
  })
})
