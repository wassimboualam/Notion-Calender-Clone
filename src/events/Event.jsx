import { useContext } from "react";
import EventHandler from "../eventApi/eventHandler";
import { calcEventHeight, calcTop } from "../utils/calcHeightAndTop";
import { SelectedEventContext } from "../providers/SelectedEventProvider";
import "./event.css";

function Event(props) {
    const { event, height } = props;
    const { selectedEvent, findAndSelectEventById } = useContext(SelectedEventContext);

    return (
        <div className={`event ${( selectedEvent.id==event.id)?" selected":""}`} 
        style={{height: calcEventHeight(event), top: calcTop(event)}}
        onClick={() => findAndSelectEventById(event.id)}>
            {event.name} ({event.id})
        </div>
    )

    
}

export default Event;