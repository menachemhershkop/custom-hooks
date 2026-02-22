import React, { useState } from 'react'

function usePrevios(value) {
    const [priv, setPrive] = useState(value);

  return {priv, setPrive}
}

export default usePrevios
