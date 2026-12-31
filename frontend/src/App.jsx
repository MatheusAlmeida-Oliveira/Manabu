
import './App.css'
import StudyCard from './components/StudyCards'

function App() {

  return (
    <main>

      <header>
        <h1>Manabu</h1>
        <p>Fique de olho nos seus estudos!</p>
      </header>

    <section>
        <h2> Bem-vindo ao Manabu!</h2>
        <p> Organize seus estudos, acompanhe seu progresso e cumpra suas metas!</p>

        <StudyCard name= "Matemática" />
        <StudyCard name= "História" />
        <StudyCard name= "Programação" />
    </section>

    </main>
  )
}

export default App
