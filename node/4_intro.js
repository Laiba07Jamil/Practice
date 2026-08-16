const FS = require('fs')

const getText = (path) => {
    return new Promise((resolve,reject) => {
     FS.readFile(path , 'utf8',(err,res) => {
    if(err){
        reject(err)
    }
    else{
        resolve(res)
    }
  })
})
} 

const start = async () =>{
    const first = await getText('./content/subfolder/test1.txt')
    const second = await getText('./content/subfolder/test.txt')
    console.log(first,second)

}


