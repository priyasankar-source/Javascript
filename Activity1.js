//****************code to check the largest number****************
/*let a=10;
let b=20;

if(a>b){
    console.log("the largest number is ",a);
}
else{
    console.log("the largest number is ",b);
} */

/*class LargestOfIntegers{
    constructor(num1,num2){
        this.num1=num1;
        this.num2=num2;
    }

    verifyLargestNum(){
        if((this.num1)>(this.num2)){
            console.log("The largest number is ",this.num1);
        }else{
            console.log("The largest number is ",this.num2);
        }
    }
}    
const result1 = new LargestOfIntegers(10,5);
console.log(result1.verifyLargestNum()); */

//*************to check even number or odd number from 0 to 15*************

/*for(let i=0;i<=15;i++){
    if(i%2==0){
        console.log(i,"is even");
    }
    else{
        console.log(i," is odd");
    }
}*/

/*class CheckEvenOdd{
    
    verifyEvenOrOdd(){
        for(let i=0;i<=15;i++){
            if(i%2==0){
                console.log(i,"is an even number");
            }
            else{
                console.log(i,"is an odd number");
            }
        }
    }
}
    const result = new CheckEvenOdd();
    console.log(result.verifyEvenOrOdd()); */


//****************to find Amstrong numbers of 3 digits********************

/*
let x=0;
let y=0;
let z=0;
let result = Number(`${x}${y}${z}`); //153
//console.log(result);
//console.log(x**3+y**3+z**3);
//do{

for(let result=100;result<=500;result++){
 if((x**3+y**3+z**3)==result){
  console.log("number "+result+" is Amstrong");
}else{
    console.log("number "+result+" is not an Amstrong");
 }
}
//while(result<=500); */


/*

let x=3;
let y=7;
let z=1;
let result = Number(`${x}${y}${z}`); //provide as xyz
if((x**3+y**3+z**3)==result){
  console.log("number "+result+" is Amstrong");
}else{
    console.log("number "+result+" is not an Amstrong");
 }*/




//*****************construct a pattern using nested for loop********************
/*
    class Pattern{

    verifyPattern(){
    
    for(let k=0;k<1;k++){
 
    console.log("*");
    }
    for(let k=1;k<2;k++){
    console.log("**");
    }
    for(let k=2;k<3;k++){
        console.log("***");
    }
    for(let k=3;k<4;k++){
        console.log("****");
    }
    for(let k=4;k<5;k++){
        console.log("*****");
    } 
    }
    }
    const result = new Pattern();
    console.log(result.verifyPattern());

*/


/*for(let k=0;k<5;k++){
console.log("*");
}
 for(let l=1;l<5;l++){
 console.log("*");
 }
 for(let m=0;m<5;m++){
 console.log("*");
 }*/

