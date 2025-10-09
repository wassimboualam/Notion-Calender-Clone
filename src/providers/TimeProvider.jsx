import { createContext, useEffect, useState } from "react";

const TimeContext = createContext(null);

function TimeProvider({ children }) {
    const [ time, setTime ] = useState(new Date());

    useEffect(() => {

        // to keep the time up to date
        const callback = () => setTime(new Date());
        
        const interval = setInterval(callback , 1000);

        return ()=>clearInterval(interval);

    }, [])


    return (
        <TimeContext.Provider value={{ time, setTime }}>
            {children}
        </TimeContext.Provider>
    );
    
}

export { TimeContext, TimeProvider };