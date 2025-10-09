import { useContext } from "react";
import showTime from "../utils/showTime";
import { TimeContext } from "../providers/TimeProvider";

export default function HoursColumn(props) {
    const { time } = useContext(TimeContext);

    const timesOfDay = [
        "12AM", "1AM", "2AM", "3AM", "4AM", "5AM", "6AM", "7AM", "8AM", "9AM", "10AM", "11AM",
        "12PM", "1PM", "2PM", "3PM", "4PM", "5PM", "6PM", "7PM", "8PM", "9PM", "10PM", "11PM"
    ];

    function getTimeOfDay() {
        const hours = time.getHours();
        return hours<=12? hours+"AM" : (hours-12)+"PM";
    }



    return (
    <div className="hours side-bar">
        <div className="time-indicator follow-time">{showTime(time)}</div>
        {timesOfDay.map(v => {
            if (getTimeOfDay() == v && time.getMinutes() > 30) {
                
                return <div className="hour table-cell"></div>;
            }
            return <div className="hour table-cell">{v}</div>;
        })}
        
    </div>

    )
}