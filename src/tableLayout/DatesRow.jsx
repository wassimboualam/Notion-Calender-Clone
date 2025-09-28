import formatDay from "../utils/formatDay";

export default function DatesRow(props) {
    const { days } = props;
    const today = formatDay(new Date());
    // For days to look like: Tue 23, Wed 24 ...
    const formatedDays = days.map(day => formatDay(day));
    return (
    <div className="table-head dates">
        <div className="empty side-bar table-cell"></div>
        {formatedDays.map(day => {
            const dayArr = day.split(" ");
            return <div className={"date table-cell"+(today==day?" today":"")}>
                {dayArr[0]} <span >{dayArr[1]}</span>
            </div>
        }
        )}
    </div>
        
    )
}