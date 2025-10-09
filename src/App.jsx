import { useState } from 'react'
import CalenderTable from './tableLayout/CalenderTable'
import { TimeProvider } from './providers/TimeProvider'
import { DaysProvider } from './providers/DaysProvider'
import NewEventForm from './events/NewEventForm'
import { EventsProvider } from './providers/EventsProvider'

function App() {

  return (
    <>
      
    <TimeProvider>
      <DaysProvider>
        <EventsProvider>

          <NewEventForm />
          <CalenderTable />
          
        </EventsProvider>
      </DaysProvider>
    </TimeProvider>
    </>
  )
}

export default App
