import React, { useState } from 'react'

function useInput(initial) {
    const [content, setVal]=useState(initial);
    function onChange(text){
        setVal(text)
    }
    function setValue(){
        setVal(initial)
    }
    function Reset(){
        setVal('')
    }

  return { content, onChange, setValue, Reset }

}

export default useInput
