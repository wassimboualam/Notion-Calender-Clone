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


export default function CalenderTable(props) {
    const {time, setTime} = useContext(TimeContext);
    const {days, setDays} = useContext(DaysContext);
    const { events } = useContext(EventsContext);
    
    return (
    <div className="table" onClick={()=>console.log(events[0])} style={updateTableStyle(time)} onScroll={()=>console.log("hi")}>
        <Event height="20" event={events[0]}></Event>
        <DatesRow />
        <div className="table-body">
            <HoursColumn />
            <div className="days">
                {days.map(day => 
                    {
                        const eventsOfTheDay = []
                        for (let i = 0; i < events.length; i++) {
                            const event = events[i];
                            if (event.start.toDateString() == day.toDateString()) {
                                eventsOfTheDay.push(event);
                            }
                        }
                        return <DayColumn day={day} events={eventsOfTheDay}/>;
                    }
                )}
            </div>
        </div>
    </div>
    )
}