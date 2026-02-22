import React, { useState } from 'react'

function useLocalStorageState(key, defaultValue) {
    const [local, setLocal] = useState();
    function setValueLocal(text){
        setLocal(text)
        localStorage.setItem(key, local)
    }
    function remove(){
        localStorage.setItem(key, defaultValue)
        setLocal(localStorage.getItem(key))
    }
  return { local, setValueLocal, remove }
}

export default useLocalStorageState
