class Animal{}
class Dog extends Animal{}
/**
 * @param {*} obj
 * @param {*} classFunction
 * @return {boolean}
 */
var checkIfInstanceOf = function(obj, classFunction) {

    if (obj === null || obj === undefined) {
        return false;
    }

    if (typeof classFunction !== "function") {
        return false;
    }

    try {
        return Object(obj) instanceof classFunction    } catch {
        return false;
    }
};


let result1 = checkIfInstanceOf(5n ,Object); // true
console.log(result1);

class Container{
    constructor(value) {
        this.value = value;
    }
}
class Box{
    constructor(value) {
        this.value = value; 
    };;
}
    const b = new Box(1); 
    let result=  checkIfInstanceOf(b, Container);
    console.log(result);

console.log(typeof Object);