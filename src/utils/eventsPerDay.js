function eventsPerDay(day, events) {
    const eventsOfTheDay = []
    for (let i = 0; i < events.length; i++) {
        const event = events[i];
        if (event.start.toDateString() == day.toDateString()) {
            eventsOfTheDay.push(event);
        }
    }
    return eventsOfTheDay;

}

export default eventsPerDay;