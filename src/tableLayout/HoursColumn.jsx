import { useContext } from "react";
import showTime from "../utils/showTime";
import { TimeContext } from "../providers/Time";

export default function HoursColumn(props) {
    const { time } = useContext(TimeContext);




    return (
    <div className="hours side-bar">
        <div className="time-indicator follow-time">{showTime(time)}</div>
        <div className="hour table-cell">12AM</div>
        <div className="hour table-cell">1AM</div>
        <div className="hour table-cell">2AM</div>
        <div className="hour table-cell">3AM</div>
        <div className="hour table-cell">4AM</div>
        <div className="hour table-cell">5AM</div>
        <div className="hour table-cell">6AM</div>
        <div className="hour table-cell">7AM</div>
        <div className="hour table-cell">8AM</div>
        <div className="hour table-cell">9AM</div>
        <div className="hour table-cell">10AM</div>
        <div className="hour table-cell">11AM</div>
        <div className="hour table-cell">12PM</div>
        <div className="hour table-cell">1PM</div>
        <div className="hour table-cell">2PM</div>
        <div className="hour table-cell">3PM</div>
        <div className="hour table-cell">4PM</div>
        <div className="hour table-cell">5PM</div>
        <div className="hour table-cell">6PM</div>
        <div className="hour table-cell">7PM</div>
        <div className="hour table-cell">8PM</div>
        <div className="hour table-cell">9PM</div>
        <div className="hour table-cell">10PM</div>
        <div className="hour table-cell">11PM</div>
    </div>

    )
}