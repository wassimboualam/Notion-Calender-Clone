import DatesRow from "./DatesRow";
import DayColumn from "./DayColumn";
import HoursColumn from "./HoursColumn";
import "./layout.css";

export default function CalenderTable(props) {
    return (

    <div className="table">
        <DatesRow />
        <div className="table-body">
            <HoursColumn />
            <div className="days">
                <DayColumn />
                <DayColumn />
                <DayColumn />
            </div>
        </div>
    </div>
    )
}