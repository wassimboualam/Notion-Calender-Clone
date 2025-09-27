import { useEffect, useState } from "react";
import DatesRow from "./DatesRow";
import DayColumn from "./DayColumn";
import HoursColumn from "./HoursColumn";
import "./layout.css";
import dateAfterDays from "../utils/dateAfterDays";

export default function CalenderTable(props) {
    // This will handle the current time in the entire app
    const [time, setTime] = useState(Date.now());
    const [days, setDays] = useState([]);
    
    useEffect(() => {
        // Gets today, 4 days before and 4 days after
        const daysToGenerate = new Array(9).fill(1)
        .map((_,i) => {
            return dateAfterDays(i - 4, time);
        });
        setDays(daysToGenerate.map(v=>new Date(v)));

        // This is to stay up to date
        const interval = setInterval(() => {
            setTime(Date.now());
        }, 1000);

        return ()=>clearInterval(interval);
    }, []);


    return (
    <div className="table" onScroll={()=>console.log("hi")}>
        <DatesRow days={days}/>
        <div className="table-body">
            <HoursColumn />
            <div className="days">
                {days.map(day => 
                    <DayColumn day={day}/>
                )}
            </div>
        </div>
    </div>
    )
}