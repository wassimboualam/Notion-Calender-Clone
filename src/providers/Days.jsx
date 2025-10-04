import { createContext, useContext, useEffect, useState } from "react";
import dateAfterDays from "../utils/dateAfterDays";
import { TimeContext } from "./Time";

const DaysContext = createContext(null);

function DaysProvider({ children }) {
    const [ days, setDays ] = useState([]);
    const { time } = useContext(TimeContext);

    useEffect(() => {
        // Gets today, 4 days before and 4 days after
        const daysToGenerate = new Array(9).fill(1)
        .map((_,i) => {
            return dateAfterDays(i - 4, time.getTime());
        });
        setDays(daysToGenerate.map(v=>new Date(v)));
        console.log(days);
    }, [])

    return (
        <DaysContext.Provider value={{ days, setDays }}>
            {children}
        </DaysContext.Provider>
    );
    
}

// Generates days after a specific `startDay`
function generateDays(startDay, numberOfDays) {
    
}

export { DaysContext, DaysProvider };