import { useState } from "react";

export function Signup(){
    const [formdata , setformdata] = useState({
        'First Name' : "",
        'Last Name' : "",
        "email" : ""
    })

    const handleinput = (e) => {
        setformdata({...formdata, 
            [e.target.name] : e.target.value
        })
    }

    return (
        <div>
            <input type="text" 
            name = "First Name"
            value={formdata["First Name"]}
            onChange={handleinput}
            placeholder="First name"></input>
            <input type="text" 
            name = "Last Name"
            value={formdata["Last Name"]}
            onChange={handleinput}
            placeholder="Last name"></input>   

            <input type="email"
            name = "Email" 
            value={formdata["email"]}
            onChange={handleinput}
            placeholder="Email"></input>   
            
            <strong></strong>
        </div>
    )
}