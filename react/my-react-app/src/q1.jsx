
import React from 'react'
import {useEffect , useRef} from "react"

export function Component() {
  const ref = useClickOutside(() => {
    alert('clicked outside')
  });
  return <div ref={ref}>..</div>
}

export function useClickOutside(callback) {
  const ref = useRef(null)

  useEffect(() => {
    const handleclick = (e) => {
      if(ref.current && !ref.current.contains(e.target)){
        callback();
      }
    }
    document.addEventListener("click" , handleclick)
    return(() => {
        document.removeEventListener("click" ,handleclick)
    })
  })

  return ref;
}