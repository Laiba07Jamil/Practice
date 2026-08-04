// const names = require('./name')
// const sayhi = require('./2_intro')

// // console.log(names)
// // sayhi(names.jhon)
// // sayhi(names.peter)
// // console.log(names.items)

// //builtIn modules

// const os = require('os')

// // console.log(`The system time is ${os.uptime()} seconds`)

// const currentuser = {
//     name : os.type(),
//     release : os.release(),
//     totalmem : os.totalmem(),
//     freemem : os.freemem()
// }

// // console.log(currentuser)

// const path = require('path')
// const path1 = path.join('./content' , 'subfolder' , 'test.txt')
// console.log(path1)

// console.log(path.basename(path1))
// const absolute = path.resolve(__dirname , './content' , 'subfolder' , 'test.txt')
// console.log(absolute)

// const fs = require('fs')

// const test = fs.readFileSync('./content/subfolder/test.txt' , 'utf8')
// console.log(test)
// fs.writeFileSync('./content/first.txt',`here is the content of this file : ${test}`)


// const test1 = fs.readFileSync('./content/first.txt' , 'utf8')
// console.log(test1)

// const FS = require('fs')
// FS.readFile('./content/subfolder/test.txt' , 'utf8' , (err,res) => {
//     if(err){
//         console.log(err)
//         return
//     }
//     else{
//         console.log("Read 1:",res)
//     }
//     FS.writeFile('./content/subfolder/test1.txt' , `Asyn write ${res}` ,(err,res) => {
//         if(err){
//             console.log(err)
//             return
//         }
//         else{
//             console.log("write successfully")
//         }
//         FS.readFile('./content/subfolder/test1.txt' , 'utf8' , (err,res) =>{
//             if(err){
//                 console.log(err)
//             }
//             else{
//                 console.log("Read 2:",res)
//             }
//         })
//     })
// })

const http = require('http')
const server = http.createServer((req,res) => {
    // if(req.url === '/'){
    //     res.end("Welcome to the page")
    // }
    if(req.url === '/about'){
        res.end("this is the about page")
    }
    res.end(`
        <a href="/">Home back</a>
    `)
})

server.listen(5000)