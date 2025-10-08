import { useContext, useEffect, useState } from "react";
import DatesRow from "./DatesRow";
import DayColumn from "./DayColumn";
import HoursColumn from "./HoursColumn";
import "./layout.css";
import { TimeContext } from "../providers/Time";
import { DaysContext } from "../providers/Days";
import updateTableStyle from "../utils/updateTableStyle";
import { EventsContext } from "../providers/Events";


export default function CalenderTable(props) {
    const {time, setTime} = useContext(TimeContext);
    const {days, setDays} = useContext(DaysContext);
    const { events } = useContext(EventsContext);

    return (
    <div className="table" onClick={()=>console.log(events)} style={updateTableStyle(time)} onScroll={()=>console.log("hi")}>
        <DatesRow />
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