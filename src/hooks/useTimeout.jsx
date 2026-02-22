import React from 'react'

function useTimeout(callback, delayMs, enabled) {

        let timer;
        function run(){
            timer = setTimeout(()=>{
                setInter(callback);
                enabled =true
            },delayMs)
            enabled = false
        }
        function cancel(){
            clearTimeout(timer);
            enabled = false
        
        }
        function isScheduled(){
            console.log(enabled);
            
        }
  return { run, cancel, isScheduled }
}

export default useTimeout
