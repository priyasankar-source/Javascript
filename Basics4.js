function add(a,b){
    return a+b;
}
let sum = add(2,3);
console.log(sum);

//Anonymous methods

let sumOfIntegers = function(c,d)
{
    return c+d;
}
console.log(sumOfIntegers(2,3));

//latest method of writing function

let sumOfNumbers = (c,d)=>c+d;
console.log(sumOfNumbers(2,3));

let addNumbers = (e,f)=>e+f;
console.log(addNumbers(4,5));
