import { usePhrasesStore } from '../store/phrasesStore'

export default function Filter() {
  const filter = usePhrasesStore(s => s.filter)
  const setFilter = usePhrasesStore(s => s.setFilter)

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value)
  }

  return (
    <input
      type="search"
      value={filter}
      onChange={handleInput}
      placeholder='Buscar frase'
      className='filterInput'
      autoComplete="off"
    />
  )
}
