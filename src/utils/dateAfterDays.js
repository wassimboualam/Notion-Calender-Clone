const dayInMilliseconds = 24*60*60*1000;

function dateAfterDays(days = 1, currentDate = Date.now()) {
    const newDate = currentDate + days * dayInMilliseconds;
    return newDate;
}

export default dateAfterDays;