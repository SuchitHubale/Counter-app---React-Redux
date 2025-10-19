import React from 'react'
import { useSelector } from 'react-redux'

const Count = () => {
    const {counterVal} = useSelector((store)=>store.counter);

    
    return (
        <div className="counter-display">
            {counterVal}
        </div>
    )
}

export default Count
