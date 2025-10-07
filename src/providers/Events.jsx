import { createContext, useEffect, useState } from "react";
import EventHandler from "../eventApi/eventHandler";

const EventsContext = createContext(null);

function EventsProvider({ children }) {
    const [ events, setEvents ] = useState();

    useEffect(() => {
        // Retrieves events
        setEvents(EventHandler.events);
        console.log(events);
    }, [])


    return (
        <EventsContext.Provider value={{ events, setEvents }}>
            {children}
        </EventsContext.Provider>
    );
    
}

export { EventsContext, EventsProvider };