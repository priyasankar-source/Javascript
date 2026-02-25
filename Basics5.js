//calling predefined methods

 let day = "tuesday";
console.log(day.length); //printing length of 'tuesday'

let subday = day.slice(0,4);//splitting tuesday as starting from index 0 till 4th index where 4th index will be excluded
console.log(subday);

console.log(day[1]);//printing 1st index of tuesday

let splitDay = day.split("s");//splitting into arrays by letter s
console.log(splitDay[1]); //fetch index value 1
console.log(splitDay[0]);//fetch index value 0

let date ="23";
let nextDate = "27";
let diff = parseInt(nextDate)-parseInt(date); //converting string value into an integer to find the difference
console.log(diff);

let newQuote = day+" is funday";
console.log(newQuote);

let val =  newQuote.indexOf("day");//fetch index of day as 4 that is index of 'd'
console.log(val);
let value = newQuote.indexOf("day",5);//fetch index of d starting from 5th index
console.log(value);

//how many times day variable present
let count =0;
while(val!==-1)
{
    count++;
    val = newQuote.indexOf("day",val+1);
}
console.log(val);
console.log(count); 


