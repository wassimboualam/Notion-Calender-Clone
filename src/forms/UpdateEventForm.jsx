import { useContext, useEffect, useRef } from "react";
import EventHandler from "../eventApi/eventHandler";
import { EventsContext } from "../providers/EventsProvider";

function UpdateEventForm(props) {
    const formRef = useRef();
    const { events, setEventsAfterUpdate } = useContext(EventsContext);
    
    useEffect(()=>{
        // makes the values of the date inputs the current date
        // it doesn't work somehow directly on the input                                            aaaaqqqq                                                                                                                                                                                                                qtag
        const today = new Date();
        formRef.current.querySelectorAll("[type='date']")
        .forEach(input => {
            input.value = today.toISOString().substring(0,10)
        });
    }, []);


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