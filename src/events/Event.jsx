import EventHandler from "../eventApi/eventHandler";
import { calcEventHeight, calcTop } from "../utils/calcHeightAndTop";

function Event(props) {
    const { event, height } = props;

    return (
        <div className="event" style={{height: calcEventHeight(event), top: calcTop(event)}}>
            {event.name} ({event.id})
        </div>
    )

    
}

export default Event;