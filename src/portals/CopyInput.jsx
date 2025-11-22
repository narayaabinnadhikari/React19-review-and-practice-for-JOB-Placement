import React from 'react'
import { useState } from 'react'
import PopupContent from './PopupContent'

function CopyInput() {
    const[inputText, setInputText] = useState('')
    const [copy, setCopy] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(inputText).then(()=>{
            setCopy(true)
            setTimeout(()=> setCopy(false), 10000)
        })
    }
  return (
    <div>
        <input type='text' value={inputText} onChange={(e)=> setInputText(e.target.value)} />
        <button onClick={handleCopy}>Copy Text to Clipboard</button>
        <PopupContent copy={copy} />
    </div>
  )
}

export default CopyInput