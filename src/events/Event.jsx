import EventHandler from "../eventApi/eventHandler";

function Event(props) {
    const { event, height } = props;

    return (
        <div style={{height: height+"px"}}>{event.name}</div>
    )

    
}

export default Event;