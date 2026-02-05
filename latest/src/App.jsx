import { useState } from 'react'


import './App.css'


import Navbar from './Components/Navbar.jsx'
import { counterContext } from './Context/Context.js'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <counterContext.Provider  value={count} >


    <Navbar  />
  
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
   
      </div>
   
      </counterContext.Provider>
    </>
  )
}

export default App
