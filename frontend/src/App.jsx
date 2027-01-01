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

      <div className="study-list">
        <StudyCard name= "Matemática" status= "Ativo" time="2h20" frequency="3 days"/>
        <StudyCard name= "História" color= "red" status="Concluído"/>
        <StudyCard name= "Programação" color="green" />
        <StudyCard name= "Português" color="yellow" />
        <StudyCard name= "Chines" color="orange" />
        <StudyCard name= "Redação" color="purple" />
      </div>

    </section>

    </main>
  )
}

export default App
