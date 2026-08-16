const event = require('events')

class EventEmitter extends event {}

const myEvent = new EventEmitter()

myEvent.on('Waterfall' , () =>{
    console.log("Please turn off the motor.")
    setTimeout(() => {
        console.log("Turn the motor off immediately.")
    },3000)
})

console.log("The script is running.")
myEvent.emit('Waterfall')
console.log("The script is still running.")