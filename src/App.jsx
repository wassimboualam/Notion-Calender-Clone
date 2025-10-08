import { useState } from 'react'
import CalenderTable from './tableLayout/CalenderTable'
import { TimeProvider } from './providers/Time'
import { DaysProvider } from './providers/Days'
import NewEventForm from './events/NewEventForm'
import { EventsProvider } from './providers/Events'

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
