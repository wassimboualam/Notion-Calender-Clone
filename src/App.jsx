import { useState } from 'react'
import CalenderTable from './tableLayout/CalenderTable'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CalenderTable />
    </>
  )
}

export default App
