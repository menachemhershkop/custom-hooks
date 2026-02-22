import React, { useState } from 'react'

function useThrottleValue(value, intrralMs) {
    const [thorll, setThorll] = useState(value);
    function  throttle(e) {
        let t = 0;
        
            let now = Date.now();
            if (now - t >= intrralMs) {

                // value.apply(this, intrralMs);
                t = now;
                setThorll(e)
            
        };
    }
  return  {thorll, throttle}
}

export default useThrottleValue
