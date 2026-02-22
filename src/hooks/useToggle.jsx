import React, { useState } from 'react'

function useToggle(value) {
    const [val, setVal] = useState(value);
    function toggle(){

        
        setVal(!val)
    }
    function setTrue(){  
    
    
        setVal(true)
    }
    function setFalse(){
     
        
        setVal(false)
    }
  return {val, toggle, setTrue, setFalse}

}

export default useToggle
