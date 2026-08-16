import React from "react"
export function Card({children,name}) {
    const handle = ({children,name}) =>{
        console.log(name);
        alert(`hello ${name}`)
    }
    
    return(
        <div className="card">
            {children}
     <button onClick={() => {
        handle({children,name});
     }}>Click me</button>
     </div>
    );
}