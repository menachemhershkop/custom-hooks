import React, { useState } from 'react'

function useCounterWithStep(number, step) {
  const [num, setNum] = useState(number);
      function inc(){
          setNum(num+step)
      }
      function dec(){
          setNum(num-step)
      }
      function reset(){
          setNum(number)
      }
    return { num, inc, dec, reset }
}

export default useCounterWithStep
