import { useEffect, useState } from "react";
import DatesRow from "./DatesRow";
import DayColumn from "./DayColumn";
import HoursColumn from "./HoursColumn";
import "./layout.css";
import dateAfterDays from "../utils/dateAfterDays";
import formatDay from "../utils/formatDay";


export default function CalenderTable(props) {
    // This will handle the current time in the entire app
    const [time, setTime] = useState(new Date());
    const [days, setDays] = useState([]);
    
    const cellDimentions = {
        width: 100,
        height: 40
    };
    const tableStyle = {
        "--cell-width": cellDimentions.width+"px",
        "--cell-height": cellDimentions.height+"px",
        "--top": "",
        "--indicator-top":""
    };
    
    useEffect(() => {
        // Gets today, 4 days before and 4 days after
        const daysToGenerate = new Array(9).fill(1)
        .map((_,i) => {
            return dateAfterDays(i - 4, time.getTime());
        });
        setDays(daysToGenerate.map(v=>new Date(v)));
        console.log(days);

        // This is to stay up to date
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return ()=>clearInterval(interval);
    }, []);


    // This is to keep time lines up to date with the time
    const timeInMinutes = time.getHours() * 60 + time.getMinutes();
    const top = cellDimentions.height * timeInMinutes / 60;
    tableStyle["--top"] = top+"px";

    // Now for the time indicator
    const indicatorHeight = 20;

    // If top is smaller than half of the indicator's height
    // Or if all that's left of the day is less than half of the indicator's height 
    if (
        top < (indicatorHeight/2) || 
        top > (cellDimentions*24 - indicatorHeight/2)) {
        // Do nothing
    } else {
        tableStyle["--indicator-top"] = (top - indicatorHeight/2)+"px";
    }

    return (
    <div className="table" style={tableStyle} onScroll={()=>console.log("hi")}>
        <DatesRow days={days}/>
        <div className="table-body">
            <HoursColumn time={time}/>
            <div className="days">
                {days.map(day => 
                    <DayColumn day={day}/>
                )}
            </div>
        </div>
    </div>
    )
}