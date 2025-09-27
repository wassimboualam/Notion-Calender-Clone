export default function DatesRow(props) {
    const { days } = props;
    // For days to look like: Tue 23, Wed 24 ...
    const formatedDays = days.map(day => {
        day = day.toString();
        const daySplit = day.split(" ");
        return `${daySplit[0]} ${daySplit[2]}`
    });
    return (
    <div className="table-head dates">
        <div className="empty side-bar table-cell"></div>
        {formatedDays.map(day => (

        <div className="date table-cell">{day}</div>
        ))}
    </div>
        
    )
}