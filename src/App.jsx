import DancingCat from './components/DancingCat'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🐱 댄싱 고양이 🐱</h1>
        <p>고양이가 춤추는 모습을 감상해보세요!</p>
      </header>
      <main className="app-main">
        <DancingCat />
      </main>
    </div>
  )
}

export default App
