//Object is the collection of properties

let person = { //object declaration
    firstName : 'Tim',
    lastName : 'Joe',
    age : 24,
    fullName : function(){
        console.log(this.firstName+" "+this.lastName);
    }
}  //above format is the key value pair format

console.log(person.fullName()); //calling function


console.log(person.firstName); //printing first name of object person
console.log(person.lastName); //printing last name of object person
console.log(person['lastName']); //another way of printing last name
console.log(person.age);

person.firstName='Timdane'; //assigning a new value 'Timdane' as firstName
console.log(person.firstName);

person.gender="male";//from outside the object we can assign value to a data
console.log(person);

delete person.gender;//to delete a data from object person
console.log(person);

console.log('gender' in person); //checking gender data in object person

for(let key in person) //to print output vertically
{
    console.log(person[key]);
}

console.log(person.fullName()); //calling function fullName

