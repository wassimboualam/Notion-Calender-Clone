import { useContext } from "react";
import { TimeContext } from "../providers/Time";


const cellDimentions = {
    width: 120,
    height: 60
};

// Time indicator height
const indicatorHeight = 20;

const tableLength = 1500;

function updateTableStyle(time) {
    const tableStyle = {
        "--cell-width": cellDimentions.width+"px",
        "--cell-height": cellDimentions.height+"px",
        "--top": "",
        "--indicator-top":"",
        "--indicator-height":indicatorHeight+"px",
        "--table-length": tableLength+"px"
    };
    // This is to keep time lines up to date with the current time
    const timeInMinutes = time.getHours() * 60 + time.getMinutes();
    const top = cellDimentions.height * timeInMinutes / 60;
    tableStyle["--top"] = top+"px";
    
    // Now for the time indicator
    
    // If top is smaller than half of the indicator's height
    if (top < (indicatorHeight/2) ) {
        // No height needed
    }

    // If all that's left of the day is less than half of the indicator's height 
    else if ( top > (cellDimentions.height*24 - indicatorHeight/2)) {
        
        // Make the indicator stick to the bottom of the calender
        tableStyle["--indicator-top"] = (cellDimentions.height*24 - indicatorHeight)+"px";
    } 
    
    else {
        tableStyle["--indicator-top"] = (top - indicatorHeight/2)+"px";
    }
    return tableStyle;
}


export default updateTableStyle;