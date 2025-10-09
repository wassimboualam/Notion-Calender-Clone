import { createContext, useEffect, useState } from "react";
import EventHandler from "../eventApi/eventHandler";

const EventsContext = createContext(null);

function EventsProvider({ children }) {
    const [ events, setEvents ] = useState();
    const setNewEvents = (e) => {
        EventHandler.createEvent(e)
        setEvents(EventHandler.events);
    }

    useEffect(() => {
        // Retrieves events
        setEvents(EventHandler.events);
    }, [])


    return (
        <EventsContext.Provider value={{ events, setEvents, setNewEvents }}>
            {children}
        </EventsContext.Provider>
    );
    
}

export { EventsContext, EventsProvider };