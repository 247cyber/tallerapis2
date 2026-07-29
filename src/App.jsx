import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import Posts from './componentes/Posts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <h1>Actividad ADSO - Consumo de APIs con </h1>
      <h2>Axios</h2>
      <hr />
      <Posts />
    </div>
  )
}

export default App