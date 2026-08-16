
import {useEffect, useRef} from "react"

export function UseUpdateEffect(effect, deps) {
  const isFirstRender = useRef(true)

  useEffect(() => {
    if(isFirstRender.current){
        isFirstRender.current = false
        return
    }
    return(
            effect()
    )
  },deps)
}


// to try your code on the right panel
// export App() component like below

// export function App() {
//   ...
//   return <div>BFE.dev</div>
// }





