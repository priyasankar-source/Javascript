const Person = require("./Basics7"); //importing the Person class from basics7 file

class Pet extends Person //Inheritance syntax
{
get location(){
    return "New York";
}
constructor(firstName,lastName){
    super(firstName,lastName) // using super keyword, we can access base calss variables and functions
}
}

const pet = new Pet("sam","san"); //object creation: creating an object pet for class Pet

console.log(pet.location); //calling system defined function from class Person using object pet
console.log(pet.fullName());// calling user defined function from class Person using object pet