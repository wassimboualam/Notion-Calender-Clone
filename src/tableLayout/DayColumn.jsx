import { useContext, useEffect } from "react";
import isToday from "../utils/isToday";
import { EventsContext } from "../providers/EventsProvider";
import Event from "../events/Event";
import eventsPerDay from "../utils/eventsPerDay";

export default function DayColumn(props) {
    const { day } = props;
    const { pseudoEvents } = useContext(EventsContext);
    let events = eventsPerDay(day, pseudoEvents);
    return (
    <div className={"day "+(isToday(day)?"today":"")} data-day={day}>
        <div className="time-line follow-time"></div>
        {events.map(e=><Event height={10} event={e}/>)}
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
        <div className="table-cell"></div>
    </div>
    )
}