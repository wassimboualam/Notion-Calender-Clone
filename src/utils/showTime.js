function showTime(time) {
    const hours = addZero(time.getHours());
    const minutes = addZero(time.getMinutes());
    return `${hours}:${minutes}`;
}

// Turns '2' to '02'
function addZero(num) {
    if (num.toString().length == 1) {
        num = "0"+num;
    }
    return num;
}

export default showTime;
export {addZero};