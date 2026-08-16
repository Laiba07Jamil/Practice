const express = require('express')
const app = express()
const {products} = require('./02-express-tutorial/data')

// app.use(express.static('./public'))

// app.get('/',(req,res) => {
//     res.json(products)
//     console.log('/n')
//     // res.json(people)
// })

// app.get('/',(req,res) => {
//     res.status(200).send('<h1> Home Page </h1>')
// })

// app.get('/about' , (req,res)=>{
//     res.status(200).send("About Page")
// })

app.get('/' , (req,res) => {
    res.send('<h1>Home Page</h1> <a href="/api/products">Products</a>')

})

app.get('/api/products' , (req,res)=>{
    const newProducts = products.map((product) => {
        const { id,name,image} = product
        return {id,name,image}
    })
    res.json(newProducts)
})

app.get('/api/products/1' , (req,res)=>{
    const singleProducts = products.find((product) => {
        return product.id === 1
    })
    if(!singleProducts) {
        return res.status(404).send("Resource not found")
    }
    res.json(singleProducts)
})


app.get('/api/product/:productID/review/:reviews',(req,res) => {
    console.log(req.params)
    const {productID , reviews} = req.params  
    res.send(`${productID},${reviews}`)
    console.log("Hello World")
})


app.get('/api/products/query' , (req,res) => {
    const {name , id} = req.query
    console.log(req.query)
    let sortedProducts = [...products]
    if(name){
        sortedProducts = products.filter((product) => {
            return product.name.startsWith(name)
        })
    }
    if(id){
        sortedProducts = products.slice(0,id)
    }
    if(sortedProducts.length < 1){
        res.status(200).json({success : true , data : []})
    }
    res.status(200).send(sortedProducts)

})
app.use((req,res) => {
    res.status(404).send("Resourse not found")
})

app.listen(2000 , () => {
    console.log("server is listening : 3000")
})


//get  read data
//put  update data
//post  insert data
//all
//delete  delete data
//use
//listen