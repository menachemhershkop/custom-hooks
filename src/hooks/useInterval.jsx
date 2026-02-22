import React, { useState } from 'react'

function useInterval(callback, intervalMs, enabled=false) {
    const [inter, setInter] = useState()
    let timer;
    function start(){
        timer = setTimeout(()=>{
            setInter(callback);
            enabled =true
        },intervalMs)
        enabled = false
    }
    function stop(){
        clearTimeout(timer);
        enabled = false
    
    }
    function isRunning(){
        console.log(enabled);
        
    }
  return {inter, start, stop, isRunning}
}

export default useInterval
