// let p=100;
// if(p<50){
//     console.log("a")
// }
// else if(p>70){
//     console.log("B")
// }
// if(p>70){
//     console.log("C")
// }
// if(p<40){
//     console.log("D")
// }
 

// let n= 15;
//  if(n%15===0){
//     console.log("hello world")
//  }   
//  if(n%5===0){
//     console.log("world")
// }  if(n%3===0){
//     console.log("hello")
// } 
//  else{
//     console.log("not div by any number")
// }

// let n=200;

// if(n%4==0){
//     if(n%100!=0){
//         console.log("leap year 1")
//     }
//      else if(n%400==0){
//         console.log("Leap year")
//     }
//     else {
//         console.log("not leap year")
//     }
// }
// else if(n%400==0){
//     console.log("leap year hai")
// }
// else {
//     console.log("leap year nhi hai")
// }

// let a= 70;
// let b= 70;
// let c= 40;
// if((a+b+c)==180 && a>0 && b>0 && c>0){
//     console.log("triangle is valid")

//      if (a==b && b==c ){
//     console.log("equilateral triangle")
//     } else if(a==b || b==c|| a==c){
//         console.log("isoscales triangle")
//     } else {
//         console.log("scalene triangle")
//     }
// }
// else {
//  console.log("not valid")
// }    

//     a= 70;
//     b= 70;
//     c= 40;

// if ((a==b &&  a!=c) || (b==c && a!=c ) || (a==c && a!=b)){
//     console.log("triangle is isoscales")
// }
// else {
//     console.log("not isoscales triangle")
// }
// Enter number of electricity units consumed and calculate amount to pay, based on the rules below

// Q =============>
// For first 50 units, Rs: 1/unit
// For next 100 units, Rs.2/unit
// For next 100 units, Rs. 3/ units
// For units above 250, Rs.4/units
// For all bills above 150 rupees additional surcharge of 20% of total bill amount is added.

// Constraints:
// 0 <= number of units <= 1000
// Input:
// 120

// Output:
// 228


let units= 400;
let bill= 0;
if(units<=50){      
    bill= units*1;
} else if(units<=150){
    bill= 50*1+(units-50)*2;
} else if(units<=250){
    bill= 50*1+100*2+ (units-150)*3;
} else {
    bill= 50*1+100*2 + 100*3+ (units-250)*4;
}
if (bill>150){
    bill= bill+ (bill*.2);
}

console.log("Total bill :", bill);