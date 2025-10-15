import { useState } from 'react'
import CalenderTable from './tableLayout/CalenderTable'
import { TimeProvider } from './providers/TimeProvider'
import { DaysProvider } from './providers/DaysProvider'
import NewEventForm from './forms/NewEventForm'
import { EventsProvider } from './providers/EventsProvider'
import Forms from './forms/Forms'

function App() {

  return (
    <>
      
    <TimeProvider>
      <DaysProvider>
        <EventsProvider>

          <Forms />
          <CalenderTable />
          
        </EventsProvider>
      </DaysProvider>
    </TimeProvider>
    </>
  )
}

export default App
