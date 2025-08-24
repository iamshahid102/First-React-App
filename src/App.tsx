import { useState } from 'react'
import { GiLightBulb } from 'react-icons/gi';
import './App.css'

function App() {
  const [condition, setCondition] = useState(false)

  return (
    <div className='container'>
      <GiLightBulb className={`icon ${condition ? "light-on" : ""}`} />
      <button className='switch-btn' style={{ backgroundColor: `${condition ? "yellow" : "#1447E6"}`, color: `${condition ? "black" : "white"}` }} onClick={() => setCondition(!condition)}>{condition ? "OFF" : "ON"}</button>
    </div>
  )
}

export default App
