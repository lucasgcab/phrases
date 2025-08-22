import { usePhrasesStore } from "../store/phrasesStore"
import { useFilteredSelector } from "../store/useFilteredSelector"
import PhraseCard from "./PhraseCard"

export default function PhrasesList() {
  const filter = usePhrasesStore(s => s.filter)
  const filteredPhrases = useFilteredSelector()

  if (!filteredPhrases.length && !filter) return <p>Agrega tus frases</p>
  if (!filteredPhrases.length && filter) return <p>No se encontraron frases</p>

  return (
    <>
      {filteredPhrases.map(phrase =>
        <PhraseCard
          key={`card_${phrase.id}`}
          id={phrase.id}
          title={phrase.title}
        />
      )}
    </>
  )
}
