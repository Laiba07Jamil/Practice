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

// // const http = require('http')
// // const server = http.createServer((req,res) => {
// //     // if(req.url === '/'){
// //     //     res.end("Welcome to the page")
// //     // }
// //     if(req.url === '/about'){
// //         res.end("this is the about page")
// //     }
// //     res.end(`
// //         <a href="/">Home back</a>
// //     `)
// // })

// // server.listen(5000)


// const http = require('http')

// const server = http.createServer((req , res) => {
//     if(req.url === '/'){
//         return res.end("Home Page")
//     } 
   
//     if(req.url === '/about'){
//          for(let i = 0; i < 1000 ;i++){
//         for(let j = 0 ; j < 1000 ; j++){
//             console.log(`${i} ${j}`)
//         }
//     }
//        return  res.end("About Page")
//     }
//     return res.end("Error loading page")
// })

// server.listen(5000 , () => {
//     console.log("server listening to port 5000")
// })
const FS = require('fs')
const util = require('util')
const readFilePromise = util.promisify(FS.readFile)
const writeFilePromise = util.promisify(FS.writeFile)



// const gettext = (path) => {
//     return new Promise((resolve,reject) => {
//      FS.readFile(path , 'utf8',(err,res) => {
//     if(err){
//         reject(err)
//     }
//     else{
//         resolve(res)
//     }
//   })
// })
// } 

const start = async () =>{
    const first = await readFilePromise('./content/subfolder/test1.txt', 'utf8')
    const second = await readFilePromise('./content/subfolder/test.txt', 'utf8')
    await writeFilePromise('./content/writing' , `This is the content of the file 1 : ${first} \n This is the content of file 2 : ${second}`)
    console.log("Writing successfully")
    console.log(await readFilePromise('./content/writing','utf8'))
    console.log(first,"\n",second)
}

start()
