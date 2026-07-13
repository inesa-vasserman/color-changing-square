import { useState } from 'react'
import {Square} from "./components/Square.tsx";

function App() {
    const [colorClass, setColorClass] = useState("");

  return (
    <>
        <div className={`filling-canva ${colorClass}`}>
        </div>
      <Square setColorClass={setColorClass}/>
    </>
  )
}

export default App
