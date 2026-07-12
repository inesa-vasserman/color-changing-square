import { useState } from 'react'
import {Square} from "./components/Square.tsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Square/>
    </>
  )
}

export default App
