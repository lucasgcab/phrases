import { usePhrasesStore } from "../store/phrasesStore";
import type { ModalProps } from "./AddModal";
import ModalWrapper from "./ModalWrapper";

interface DeleteModalProps extends ModalProps {
  id: string
  title: string
}

const MAX = 70

export default function DeleteModal({ setVisible, id, title }: DeleteModalProps) {
  const removePhrase = usePhrasesStore(s => s.remove)

  const formattedPhrase = title.length > MAX ? `"${title.slice(0, MAX)}..."` : `"${title}"`

  const handleCancel = () => {
    setVisible(false)
  }

  const handleDelete = () => {
    setVisible(false)
    removePhrase(id)
  }

  return (
    <ModalWrapper>
      <p>Vas a eliminar la frase {formattedPhrase}</p>
      <div className="modalButtonContainer">
        <button onClick={handleCancel}>Cancelar</button>
        <button onClick={handleDelete}>Borrar</button>
      </div>
    </ModalWrapper>
  )
}
