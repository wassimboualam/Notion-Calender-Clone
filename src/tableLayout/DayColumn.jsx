import { useEffect } from "react";
import isToday from "../utils/isToday";

export default function DayColumn(props) {
    const { day } = props;
    return (
    <div className={"day "+(isToday(day)?"today":"")} data-day={day}>
        <div className="time-line follow-time"></div>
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