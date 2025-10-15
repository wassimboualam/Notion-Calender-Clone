import { createContext, useContext, useEffect, useState } from "react";
import dateAfterDays from "../utils/dateAfterDays";
import { TimeContext } from "./TimeProvider";
import EventHandler from "../eventApi/eventHandler";

const SelectedEventContext = createContext(null);

function SelectedEventProvider({ children }) {
    const [ selectedEvent, setSelectedEvent ] = useState({});
    const findAndSelectEventById = id => {
        const e = EventHandler.getEvent(id);
        setSelectedEvent(e);
        console.log(e);
    };
    return (
        <SelectedEventContext.Provider value={{ 
            selectedEvent, 
            setSelectedEvent, 
            findAndSelectEventById 
        }}>
            {children}
        </SelectedEventContext.Provider>
    );
    
}

// Generates days after a specific `startDay`
function generateDays(startDay, numberOfDays) {
    
}

export { SelectedEventContext, SelectedEventProvider };