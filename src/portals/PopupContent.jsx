import React from 'react'
import { createPortal } from 'react-dom'

const PopupContent = ({copy}) => {
  return  createPortal(
    <section>
        {copy && (
            <div style={{ position:'absolute', top: '1rem', maxWidth: "400px", margin: '10px', border: "2px solid red", padding: '8px 40px', borderRadius:'8px', backgroundColor: '#4684e8ff' }}>Text is Copied to Clipboard. ✅ ✅</div>
        )}
    </section>,
    document.querySelector('#popup_content')
  )
}

export default PopupContent