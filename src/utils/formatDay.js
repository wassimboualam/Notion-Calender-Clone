
// Converts day to a format like: Tue 23, Wed 24 ...
function formatDay(day) {
    day = day.toString();
    const daySplit = day.split(" ");
    return `${daySplit[0]} ${daySplit[2]}`;
}

export default formatDay;