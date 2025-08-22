import { useState, memo } from "react"
import { type Phrase } from "../store/phrasesStore"
import DeleteModal from "./DeleteModal"
import AddModal from "./AddModal"

function PhraseCard({ id, title }: Phrase) {
  const [visible, setVisible] = useState(false)
  const [visibleDelete, setVisibleDelete] = useState(false)

  return (
    <div className="phraseCard" data-testid={`phrase-card-${id}`}>
      <p>{title}</p>
      <div className="buttonContainer">
        <button type="button" onClick={() => setVisible(true)} aria-label={`Editar ${title}`}>
          Editar
        </button>
        <button type="button" onClick={() => setVisibleDelete(true)} aria-label={`Borrar ${title}`}>
          Borrar
        </button>
      </div>
      {visible && <AddModal setVisible={setVisible} id={id} title={title} />}
      {visibleDelete && <DeleteModal setVisible={setVisibleDelete} id={id} title={title} />}
    </div>
  )
}

export default memo(PhraseCard)
