import { useState } from 'react'
import CalenderTable from './tableLayout/CalenderTable'
import { TimeProvider } from './providers/Time'
import { DaysProvider } from './providers/Days'

function App() {

  return (
    <TimeProvider>
      <DaysProvider>
        <CalenderTable />
      </DaysProvider>
    </TimeProvider>
  )
}

export default App
