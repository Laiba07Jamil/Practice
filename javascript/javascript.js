// const getpromise = ()=>{
//     return new Promise((resolve,reject) =>{
//         console.log("Promise here");
//         resolve("Promise resolved");
//     })
// }

// let promise = getpromise();
// promise.catch(() => {
//     console.log("Promise rejected");
// });

// const pro = (dta) =>{
//     return new Promise((resolve,reject) => {
//         console.log("I am a promise");
//         if(dta){
//             resolve("resolved");
//         }
//         else{
//             reject("error");
//         }
//     })
// }

// let promise = pro(0);
// promise.then((res) =>{
//     console.log("Promise ",res);
// })

// promise.catch((err) => {
//     console.log("Promise " , err);
// })

// //promise chaining

// function asyncFunc1() {
//     return new Promise((resolve , reject) => {
//         setTimeout(() => {
//         resolve("success");
//     }, 6000);
//     })
// }

// function asyncFunc2() {
//     return new Promise((resolve , reject) => {
//         setTimeout(() => {
//         resolve("success");
//         }, 4000);
//     })
// }

// console.log("Fetching data1");
// let pro = asyncFunc1();
// pro.then((res) => {
//     console.log("Username found",res);
//     console.log("Fetching data2");
//     let pro1 = asyncFunc2();
//     pro1.then((res)=>{
//         console.log("password found",res);
//     })
// })

// function getData(data ) {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("data ",data);
//             resolve("success");
//         },4000);
//     });
// }

// //IIFE

// async function getallData(){
//     await getData(1);
//     await getData(2);
//     await getData(3);
//     await getData(4);
// }


// let p1 = getData(1)
// p1.then((res) => {
// console.log("data1 found ",res);
// let p2 = getData(2)
//     p2.then((res) => {
//     console.log("data2 found ",res);
//     })
// });

// getData(1).then((res) => {
//     return getData(2);
// })
//  .then((res) => {
//     return getData(3);
//  })
//   .then((res) => {
//     setTimeout(() => {console.log(res);},1000)
//   })


// function api() {
//     return new Promise((resolve , reject) => {
//         setTimeout(()=> {
//             console.log("weather data");
//             resolve("success");
//         },2000);
//     })
// }

// async function getweatherData() {
//     await api();
//     await api();
// }

const URL = "https://dummyjson.com/products";

const factpara = document.querySelector("#fact");
const btn = document.querySelector("#btn");

// let getFacts = async () => {
//     console.log("Fetching data...");

//     let response = await fetch(URL);
//     console.log(response.status);

//     let data = await response.json();

//     factpara.innerText = data.products[0].title;
// };

function getFacts(){
    fetch(URL).then((response) =>{
        return response.json();
    }).then((data) => {
        factpara.innerText = data.products[2].title;
    });
}

btn.addEventListener("click", getFacts);