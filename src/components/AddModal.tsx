import { useState } from "react";
import { usePhrasesStore } from "../store/phrasesStore";
import ModalWrapper from "./ModalWrapper";

export interface ModalProps {
  setVisible: React.Dispatch<React.SetStateAction<boolean>>
  id?: string
  title?: string
}

export default function AddModal({ setVisible, id, title = '' }: ModalProps) {
  const addPhrase = usePhrasesStore(s => s.add)
  const editPhrase = usePhrasesStore(s => s.edit)

  const [input, setInput] = useState(title)

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
  }

  const handleSubmit = () => {
    if (!input) return
    id ? editPhrase(id, input) : addPhrase(input)
    closeModal()
  }

  const closeModal = () => {
    setInput('')
    setVisible(false)
  }

  return (
    <ModalWrapper>
      <p>Agregar frase</p>
      <textarea
        value={input}
        onChange={handleInput}
        placeholder="Agrega tu frase aqui..."
        rows={7}
      />
      <div className="modalButtonContainer">
        <button onClick={closeModal}>Cancelar</button>
        <button disabled={!input} onClick={handleSubmit}>Confirmar</button>
      </div>
    </ModalWrapper>
  )
}
