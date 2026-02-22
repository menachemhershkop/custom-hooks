import React from 'react'
import { useState } from 'react';

function useDebouncedValue(value, delayMs) {
    const [deb, setDeb] = useState(value);
    let timer;
    function back(e){
        clearTimeout(timer);
        timer = setTimeout(()=>{
            console.log(123);
            
            setDeb(e)
        }, delayMs);

}
    return  {deb, back}

};

export default useDebouncedValue
