import React, { useState } from 'react'

function useTextarea(initial) {
  const [Xcontent, setVal]=useState(initial);
      function XonChange(text){
          setVal(text)
      }
      function XsetValue(){
          setVal(initial)
      }
      function XReset(){
          setVal('')
      }
  
    return { Xcontent, XonChange, XsetValue, XReset }
}

export default useTextarea
