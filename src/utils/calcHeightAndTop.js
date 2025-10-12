// This assumes the event starts and ends in the same day
// This also assumes that the start comes before the end
function calcEventHeight (event, cellHeight=60) {
    const { start, end } = event;
    // Handle when event spans different days
    if (start.toDateString() != end.toDateString()) {
        // throw new Error(`Enable to display event, can't hadle different days yet`);
    }

    const difference = ( end.getHours()-start.getHours() ) * 60 + ( end.getMinutes() - start.getMinutes() );
    
    return timeToPx(difference, cellHeight);
}


function calcTop(event, cellHeight=60) {
    const { start } = event;
    const totalMinutes = start.getMinutes() + start.getHours() * 60;

    return timeToPx(totalMinutes, cellHeight);
}

function timeToPx(minutes, cellHeight=60) {
    return cellHeight * minutes / 60;
}

export  { calcEventHeight , calcTop };