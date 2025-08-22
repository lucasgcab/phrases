import { useState } from 'react'
import './App.css'
import PhrasesList from './components/PhrasesList'
import Filter from './components/Filter'
import AddModal from './components/AddModal'

function App() {
  const [visible, setVisible] = useState(false)

  const openModal = () => {
    setVisible(true)
  }

  return (
    <>
      <header className='headerContainer'>
        <Filter />
        <button onClick={openModal}>Agregar frase</button>
      </header>
      <main>
        <PhrasesList />
      </main>
      {visible && <AddModal setVisible={setVisible} />}
    </>
  )
}

export default App
