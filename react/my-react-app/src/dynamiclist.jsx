import { useState } from "react";

export function ShoppingList(){
    const [items , setitems ] = useState(["Milk" , "Bread"])
    const [newitem , setnewitem] = useState("")

    const add = (newitem) => {
        if(newitem.trim() === "") return
        setitems([...items,newitem])
        setnewitem("")
    }

    const remove = (index) => {
        setitems(items.filter((items,i) => i != index))
    }
    return(
        <div>
            <input type="text" value={newitem} onChange={(e) => setnewitem(e.target.value)} placeholder="Add Elements"></input>
            <button onClick={() => add(newitem)}>ADD</button>

            <ul>
                {items.map((item,i) => (
                    <li key={i}>{item}
                    <button onClick={() => remove(i)}>Remove</button></li>
                ))}
            </ul>
        </div>
    )
}