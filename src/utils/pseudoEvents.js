// They handle events that go beyond a specific day
// They split them
function eventsToPseudoEvents(events) {
    const pseudoEvents = [];

    for (let i = 0; i < events.length; i++) {
        const event = events[i];
        if (event.start.toDateString() == event.end.toDateString()) {
            pseudoEvents.push(event);
        } else {
            pseudoEvents.push(handleBeyondDay(event));
        }
    }
    return pseudoEvents.flat();
}

// If the start and end dates are different, you
// go through each day in between
function handleBeyondDay(event) {
    const { start, end } = event;
    const pseudoEvents = [];
    let beginning = start;
    let ending = new Date(`${start.toDateString()} 23:59`);
    while (1) {
        const miniEvent = {...event, start:beginning, end:ending}
        pseudoEvents.push(miniEvent);

        if (ending === end) break;

        // Create a new beginning and ending
        // for the pseudo event of tomorrow
        beginning = new Date(`${beginning.toDateString()} 00:00`);
        beginning.setDate(beginning.getDate()+1);

        if (beginning.toDateString() == end.toDateString()) {
            ending = end;
        } else {
            ending = new Date(`${beginning.toDateString()} 23:59`);
        }

    }
    return pseudoEvents;
}


export { eventsToPseudoEvents };