import { useRef } from "react";
import EventHandler from "../eventApi/eventHandler";

function NewEventForm(props) {
    const formRef = useRef();
    const today = new Date();
    
    return (
        <form action="" ref={formRef}>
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

            <input type="submit" onClick={e=>{
                e.preventDefault();
                const newEvent = 
                [...formRef.current.querySelectorAll("input")]
                .reduce((t,v) => {return {...t, [v.name]: v.value};},
                    // {console.log("t: ");console.log(t);console.log("v: ");console.log(v);return {...t, ...v.value};}, 
                    {});
                EventHandler.createEvent(newEvent);
            }} value="Submit event"/>
        </form>
    )
}
export default NewEventForm;