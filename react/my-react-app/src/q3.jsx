import { useState } from "react";

export function PhoneNumberInput(){
    const [num , setnum] = useState("")

    const handlechange = (e) =>{
        let value = e.target.value
        value = value.replace(/\D/g,"")
        let formatted
        value = value.slice(0,10)

        if(value.length < 4){
            formatted = value
        }
        else if(value.length < 7){
            formatted = `(${value.slice(0,3)})${value.slice(3)}`
        }
        else{
            formatted = `(${value.slice(0,3)})${value.slice(3,6)}-${value.slice(6)}`
        }
        setnum(formatted)
        return;
    
        
    }
    return(
        <div>
            <input type="text" 
            value = {num}
            onChange={handlechange}
            placeholder="Enter the digits"
            data-testid="phone-number-input"></input>
        </div>

    )
}

