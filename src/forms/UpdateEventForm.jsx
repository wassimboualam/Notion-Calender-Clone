import { useContext, useEffect, useRef } from "react";
import EventHandler from "../eventApi/eventHandler";
import { EventsContext } from "../providers/EventsProvider";
import { SelectedEventContext } from "../providers/SelectedEventProvider";
import { addZero } from "../utils/showTime";

function UpdateEventForm(props) {
    const formRef = useRef();
    const { events, setEventsAfterUpdate } = useContext(EventsContext);
    const { selectedEvent } = useContext(SelectedEventContext);
    
    useEffect(()=>{
        // makes the values of the date inputs the current date
        // it doesn't work somehow directly on the input                                            aaaaqqqq                                                                                                                                                                                                                qtag
        const today = new Date();
        formRef.current.querySelectorAll("[type='date']")
        .forEach(input => {
            input.value = today.toISOString().substring(0,10)
        });
    }, []);

    useEffect(() => {
        if (!selectedEvent.id) return;
        const {start, end} = selectedEvent;
        const formEvent = {
            ...selectedEvent
            , 
            startTime:`${addZero(start.getHours())}:${addZero(start.getMinutes())}`,
            startDate:`${start.getFullYear()}-${addZero(start.getMonth()+1)}-${addZero(start.getDate())}`,
            start: undefined,
            endTime:`${addZero(end.getHours())}:${addZero(end.getMinutes())}`,
            endDate:`${end.getFullYear()}-${addZero(end.getMonth()+1)}-${addZero(end.getDate())}`,
            end:undefined
        }
        console.log(formEvent)
        formRef.current.querySelectorAll("input:not([type='submit'])")
        .forEach(input => {
            input.value = formEvent[input.name];    
        })
    }, [selectedEvent]);


    const onSubmit = e => {
        e.preventDefault();
        const inputs = [...formRef.current.querySelectorAll("input:not([type='submit'])")];
        const newEvent = inputs.reduce((t,v) => {
                return {...t, [v.name]: v.value};
            },
        {});

        // Puts date and time together
        newEvent.start = `${newEvent.startDate} ${newEvent.startTime}`;
        newEvent.startDate = undefined
        newEvent.startTime = undefined

        newEvent.end = `${newEvent.endDate} ${newEvent.endTime}`;
        newEvent.endDate = undefined
        newEvent.endTime = undefined

        // Update event
        setEventsAfterUpdate(newEvent.id, newEvent);
        
        // Empty out form
        inputs.forEach(input => input.value = "");
    }
    
    return (
        <form action="" ref={formRef}>
            <h3>update event form</h3>
            <label htmlFor="">Id: </label>
            <input type="number" name="id" /> <br />
            
            <label htmlFor="">Name: </label>
            <input type="text" name="name" /> <br />

            <label htmlFor="">Start Time: </label>
            <input type="time" name="startTime" /> <br />

            <label htmlFor="">Start Date: </label>
            <input type="date" name="startDate" 
            /> <br />
            
            <label htmlFor="">End Time: </label>
            <input type="time" name="endTime" /> <br />
            
            <label htmlFor="">End Date: </label>
            <input type="date" name="endDate" 
            /> <br />
            
            <label htmlFor="">Description: </label>
            <input type="text" name="description" /> <br />

            <input type="submit" onClick={onSubmit} value="Submit event"/>
        </form>
    )
}
export default UpdateEventForm;