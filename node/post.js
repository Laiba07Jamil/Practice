const express = require("express")
const app = express()
const {people} = require("./02-express-tutorial/data")

app.use(express.static("./02-express-tutorial/methods-public"))
app.use(express.urlencoded({extended : false}))
app.use(express.json())

app.get('/api/people' , (req,res) => {
    console.log("Running")
    res.send({"success" : true , data : people})
})

app.post('/login',(req,res) => {
    const {name} = req.body
    if(name){
        res.send(`Welcome ${name}`)
    }
    else{
        res.status(404).send("Please provide a name")
    }

})

app.post('/api/people', (req, res) => {
    const { name } = req.body

    if (!name) {
        return res.status(404).json({
            success: false,
            msg: "Please provide a name."
        })
    }

    res.status(200).json({
        success: true,
        person: name
    })
})
app.use((req,res)=>{
    res.status(404).send("Resource not found")
})
app.listen(5000,() => {
    console.log("Server is running.")
})