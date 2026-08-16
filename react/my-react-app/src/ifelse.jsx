import { useState } from "react"

export function Ifelse() {
    const [isloggedIn , setloggedIn] = useState(false)
    let content;
    if(isloggedIn){
        content = <h1>Welcome to Page.</h1>
    }
    else{
        content = <h1>Please login.</h1>
    }

    return(
        <div>
            {content}
            <button onClick={()=>{
                setloggedIn(!isloggedIn)
            }}>{isloggedIn ? "logout" :  "login"}</button>
        </div>
    )
}

export function Ternary(){
    const [isDay , setisDay] = useState(true)
    let content;

    isDay ? content = <h1>Good morning</h1> : content = <h1>Afternoon</h1>
    return(
        <div>
            {content}
            <button onClick={()=>{
                setisDay(!isDay)
            }}>Toggle Time</button>
        </div>
    )
}

export function Notify(){
    const [hasnotification , setNotification] = useState(true)
    const [count,setcount] = useState(0)

    let content;
    hasnotification ? content = <h3>you have {count} notifications</h3> : <h3>You have no notifications</h3>

    return(
        <div >
            {content}
            <button className="notification" onClick={() => {
                setcount(count + 1)
            }}>Add notification</button>

            <button className="notification" onClick={() => {
                setcount(0)
            }}>Reset</button>
        </div>
    )
}



export function Texting() {
  const [username, setUsername] = useState("");

 return(
    <div>
        <input type="text" value = {username} placeholder="Enter the name" onChange={(e) => {
            setUsername(e.target.value)
        }}></input>
        <button onClick={() => {
            if(username.trim() === ""){
                alert("This field is required")
            }
            else{
            alert("Submitted successfully")
            }
        }}>Submit</button>
        
        
    </div>
 )
}

export function Looping(){
    const movies = ["Avengers","Interstellar","Inception","Jhon Wick"]

    return(
        <div>
            <h2>My favourite movies</h2>
            <ul>
            {movies.map((movie) => (
                <li>{movie}</li>
            ))}
            </ul>
        </div>
    )
}

export function Students(){
    const students = [
        {id : 1 , name : "Laiba" , age : 19},
        {id : 2 , name : "Absar" , age : 16},
        {id : 3 , name : "Hassan" , age : 17}
    ]

    return(
        <div>
            <h1>My brothers name</h1>
            <ul>
                {students.map((std) => (
                    <li key = {std.id}>
                        {std.name} - {std.age} -years {""}
                        {std.age >= 18 ? "Adult" : "Minor"}
                    </li>
                ))}
            </ul>
        </div>
    )
}