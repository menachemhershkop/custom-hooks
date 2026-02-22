import React, { useState } from 'react'

function useCounter(number) {
    const [num, setNum] = useState(number);
    function inc(){
        setNum(num+5)
        console.log(num);
    }
    function dec(){
        setNum(num-5)
        console.log(num);
    }
    function reset(){
        console.log(num);
        
        setNum(number)
    }
  return { num, inc, dec, reset }

}

export default useCounter
