import { useState } from "react";

export function Filtering(){
    const [filters , setfilteritem] = useState("")
    const allitems = ["Apple" , "Avocado" , "Banana" , "Pineapple" , "Mango"]

    const filtereditem = allitems.filter((item) => (item.toLowerCase()).includes(filters.toLowerCase()))

    return(
        <div>
            <input type="text" value ={filters} onChange={(e) => {
                setfilteritem(e.target.value)
            }} placeholder="Search the fruit"></input>

            <ul>
                {filtereditem.map((item) => (
                    <li>{item}</li>
                ))}
            </ul>
            {filtereditem.length === 0 && <p>No result found.</p>}
        </div>
    )
} 

