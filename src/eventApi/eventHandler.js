import eventSchema from "./eventSchema";

class EventHandler {
    static get events() {
        const localEvents = JSON.parse(
            localStorage.getItem("events")
        );

        // converts string date value into Date object
        localEvents.forEach(e => {
            e.start = new Date(e.start);
            e.end = new Date(e.end);
        });

        return localEvents?localEvents:[];
    }

    static set events(newEvents) {
        // checks if you have all necessery properties
        // before setting the new events
        newEvents.forEach((event, eventIndex) => {
            console.log(event)
            eventSchema.forEach(eAtt=>{
                if (event[eAtt] === undefined) {
                    console.log(newEvents)
                    throw new Error(`The event of index ${eventIndex} doesn't have the property ${eAtt}`);
                }
            })
        });

        // Sets events in localStorage
        localStorage.setItem(
            "events", 
            JSON.stringify(newEvents)
        );
    }

    static getEvent(id) {
        const events = this.events;
        return events.find(event=>event.id == id);
    }

    static createEvent(eventData={}) {
        const events = this.events;
        // Gets the highest id + 1
        eventData.id = events.reduce((t,v)=>{
            return t.id>v.id?t.id:v.id;
        },1) + 1

        events.push(eventData);

        return this.events = events;
    }

    static changeEvent(id, newEventData) {
        const events = this.events;

        const eventToChange = events.find(e => e.id == id);

        for (const key in newEventData) {
            const value = newEventData[key];
            eventToChange[key] = value;
        }
        
        return this.events = events;
    }

    static deleteEvent(id) {
        const events = this.events;
        let eventIndex = events.findIndex(e => e.id == id)
        events.splice(eventIndex, 1);
        
        return this.events = events;
    }
}

export default EventHandler;