import { useContext, useEffect, useState } from "react";
import DatesRow from "./DatesRow";
import DayColumn from "./DayColumn";
import HoursColumn from "./HoursColumn";
import "./layout.css";
import { TimeContext } from "../providers/TimeProvider";
import { DaysContext } from "../providers/DaysProvider";
import updateTableStyle from "../utils/updateTableStyle";
import { EventsContext } from "../providers/EventsProvider";
import Event from "../events/Event";
import eventsPerDay from "../utils/eventsPerDay";


export default function CalenderTable(props) {
    const { time } = useContext(TimeContext);
    const { days } = useContext(DaysContext);
    const { events, pseudoEvents } = useContext(EventsContext);
    
    return (
    <div className="table" onClick={()=>console.log(pseudoEvents)} style={updateTableStyle(time)} onScroll={()=>console.log("hi")}>
        <Event height="20" event={events[0]}></Event>
        <DatesRow />
        <div className="table-body">
            <HoursColumn />
            <div className="days">
                {days.map(day => <DayColumn day={day} />)}
            </div>
        </div>
    </div>
    )
}