import { usePhrasesStore } from "./phrasesStore";

export const useFilteredSelector = () => {
  const phrases = usePhrasesStore(s => s.phrases)
  const filter = usePhrasesStore(s => s.filter)

  const query = filter.trim().toLowerCase();
  
  return query
    ? phrases.filter((phrase) => phrase.title.toLowerCase().includes(query))
    : phrases
}
