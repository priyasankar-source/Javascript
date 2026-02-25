//Classes in javascript
//only if this class is exported it can be imported in the next file
module.exports = class Person //class declaration firstname should be in caps
{
  constructor(firstName,lastName)
  {
    this.firstName=firstName; // this keyword represents same class variables
    this.lastName=lastName;
  }

  fullName()
  {
    console.log(this.firstName+" "+this.lastName);
    
  }
 age=25;
 get location(){
    return 'canada';
 }
}

/*let person = new Person(); //object name declaration
console.log(person.age);
console.log(person.location);//no need to mention function bracket as system defined function

let person1= new Person("Tim","Jose"); //creating object using constructor

console.log(person1.fullName()); //calling user defined function, so function bracket is needed

let person2 = new Person("Chris","Johns");
console.log(person2.fullName());*/