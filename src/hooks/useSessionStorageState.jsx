import React, { useState } from 'react'

function useSessionStorageState(key, defaultValue) {
 const [Slocal, setSLocal] = useState();
     function setValueLocalS(text){
         setSLocal(text)
         sessionStorage.setItem(key, Slocal)
     }
     function removeS(){
         localStorage.setItem(key, defaultValue)
         setSLocal(localStorage.getItem(key))
     }
   return { Slocal, setValueLocalS, removeS }
}

export default useSessionStorageState
