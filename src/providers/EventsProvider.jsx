import { createContext, useEffect, useState } from "react";
import EventHandler from "../eventApi/eventHandler";
import { eventsToPseudoEvents } from "../utils/pseudoEvents";

const EventsContext = createContext(null);

function EventsProvider({ children }) {
    const [ events, setEvents ] = useState(EventHandler.events);
    const setNewEvents = (e) => {
        EventHandler.createEvent(e)
        setEvents(EventHandler.events);
    }
    // This is for events that go beyond a day
    const pseudoEvents = eventsToPseudoEvents(events);



    return (
        <EventsContext.Provider value={{ events, setEvents, setNewEvents, pseudoEvents }}>
            {children}
        </EventsContext.Provider>
    );
    
}

export { EventsContext, EventsProvider };