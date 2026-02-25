//Arrays

 var marks=Array(6); //this array can store 6 data

var marks=new Array(20,40,35,10,27,100); //another way of declaration having 6 elements

var marks=[20,40,35,10,27,100] //another way

console.log(marks[2]); //print second index elements, array starts with index of 0

marks[3]=14; //replace 3rd index value to 14
console.log(marks);

console.log(marks.length);

marks.push(65); //can add new element at the end
console.log(marks);
console.log(marks.length); //to print array length

marks.pop(); //removes an element from the end
console.log(marks);
console.log(marks.length);

marks.unshift(12); //adds an element at beginning
console.log(marks);

marks.shift(); //removes an element from the beginning
console.log(marks);

for(let i=0;i<marks.length;i++){ //this for loop will print arrays elements vertically
    console.log(marks[i]);
}
console.log(marks.indexOf(100)); //position of array value

console.log(marks.includes(27)); //checking if value 27 is available in the array 

let submarks = marks.slice(2,5); //Elements from index 2 to 5 will return, Last index will be excluded
console.log(submarks);

var sum=0;
for(let i=0;i<marks.length;i++)
{
    console.log(marks[i]);
    sum = sum+marks[i];
}
console.log(sum);

let total=marks.reduce((sum,m)=>sum+m,0); //alternative way of for loop to print sum of arrays marks
//sum and m are parameters, 0 means inititaling sum and m as 0, m indicates each element of array
console.log(total);

let average = marks.reduce((avg,m)=>avg+m/marks.length,0);
console.log(average);

let evenscores = [];
let scores=[12,13,14,16];
for(let i=0;i<scores.length;i++)
{
    if(scores[i]%2==0)
    {
        evenscores.push(scores[i]);
    }
}
console.log(evenscores);

let newFilterEvenScores= scores.filter(score=>score%2==0)// here filter is a function in which score is its parameter and right side we are specifying the logic
console.log(newFilterEvenScores);

let mappedArray = newFilterEvenScores.map(score=>score+3); //here each element in the array will be added by 3
console.log(mappedArray);

let totalValue = mappedArray.reduce((sum,val)=>sum+val,0)
console.log(totalValue);

var newScores = [12,13,14,16]
let sumValue = newScores.filter(score=>score%2==0).map(score=>score+3).reduce((sum,val)=>sum+val,0); //we can combine all the above functions in single line
console.log(sumValue);

let fruits = ["banana","mango","guava","apple"];
console.log(fruits.sort()); //sorting in ascending order by default

console.log(fruits.reverse()); //sorting in descending order

var scores1 = [12,3,19,16,14];
console.log(scores1.sort()); //this wont give a correct sorting order

scores1.sort(function(a,b){
    return a-b;
}) //logic to sort numeric array
console.log(scores1.sort((a,b)=>a-b)); //printing in ascending order

console.log(scores1.sort((a,b)=>b-a)); // this will print in descending order


