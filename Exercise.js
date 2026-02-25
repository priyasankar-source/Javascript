/* function add(a,b){
    return a+b;
}

let sum = add(4,5);
console.log(sum);

function sayHello() {
  return "Hello World";
}
let word=sayHello();
console.log(word);

function subtract(a, b) {
  return a - b;
}

let x1 = subtract(10, 5);
let x2 = subtract(5, 10);
console.log(x1);
console.log(x2);

let addition = (i,h)=>(i*h);
console.log(addition(10,5));

let square = x=>x*x;
console.log(square(5)); */

/*class Student{
  constructor(name,marks){
    this.name=name;
    this.marks=marks;
  }

  result(){
    return this.marks >=35 ? "Pass":"Fail";
  }
}
const student1 = new Student("Anu",72);
console.log(student1.result()); */

/*class Multiplication{ // class without constructor
  multiply(a,b){
    return a*b;
  }
}
const result = new Multiplication();
console.log(result.multiply(6,6));
console.log(result.multiply(2,3));
const result2 = new Multiplication();
console.log(result2.multiply(4,4)); */

class Multiplication{//with constructor
  constructor(num1,num2)
  {
    this.num1=num1;
    this.num2=num2;
    }

    multiply(){
     return this.num1*this.num2;
    }
  }

const result1 = new Multiplication(2,3);
const result2 = new Multiplication(8,9);
console.log(result1.multiply()); 
console.log(result2.multiply());

/*class User{//class with constructor
  constructor(name,age){
    this.name=name;
    this.age=age;
  }
}

const user1 = new User("Anu",24);
const user2 = new User("Rahul",25);
console.log(user1.name+"'s age is "+user1.age);
console.log(user2.name+"'s age is "+user2.age);*/



