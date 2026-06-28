// <, >, <=, >=, ==, ===, !=, !==

// a=10;
// b= 20; 
// let d= a<b;
// let c= a>b;
// let e= a==b;
// let f= a===b;
// let g= a!=b;
// let h= a!==b;
// console.log(c, typeof(c));  // false
// console.log(d, typeof(d));  // true
// console.log(e, typeof(e));  // false
// console.log(f, typeof(f));  // false
// console.log(g, typeof(g));  // true
// console.log(h, typeof(h));  // true

// let n1= 2100
// let n2= 2000;
// let n3= 2023;
// let n4= 2024
// let ans1= (n1%1==0 && n1%100 !=0) || (n1&100==0 && n1%400==0)
// let ans2= (n2%4==0 && n2%100 !=0) || (n2&100==0 && n2%400==0)
// let ans3= (n3%4==0 && n3%100 !=0) || (n3&100==0 && n3%400==0)
// let ans4= (n4%4==0 && n4%100 !=0) || (n4&100==0 && n4%400==0)
// console.log(ans1)
// console.log(ans2)
// console.log(ans3)
// console.log(ans4)


// let n= 15;
// if(n%5==0){
//     console.log("divisible by 5")
// }
// else {
//     console.log("not divisible by 5")
// }

// Q1=>Take a number and check if it div by 5 or not 


// let n= 15;
// if(n%5==0){
//     console.log("divisible by 5")
// }
// else {
//     console.log("not divisible by 5")
// }


// Q2=> Take a number and check if it is integer number or decimal number
//  let n= 12.0 //
//  let integer_num= parseInt(n);      //12
//  let decimal_num= n-integer_num;    //0.5
//  if(decimal_num==0){
//     console.log("number is integer")   //0
//  } else{
//     console.log("number is decimal");
//  }

//Q3 => Take two number and find the greatest among them 

// let a= 19;
// let b= 17;
// if(a>b){
//     console.log(`number ${a} is greater than number ${b}`);
// } else{
//     console.log(`number  ${b} is greater than number  ${a}`);
// }

// Q4 =>Take three numbers and find the greatest among them 

// let a= 10;
// let b= 10;
// let c= 10;
// if(a>b && a>c){
//     console.log("a is greater")
// } else if(b>c && b>a){
//     console.log(" b is greater than")
// } else if (c>a && c>b){
//     console.log(" c is greater than")
// } else {
//     console.log(" all number are equal")
// }

// Q5 => Take a number and and print "Hello" if it div by 3, print World if it is div by 5 , if div by 15 print "Hello World"

// let n= 15;
//  if(n%15===0){
//     console.log("hello world")
//  }   
// else if(n%5===0){
//     console.log("world")
// } else if(n%3===0){
//     console.log("hello")
// } 
//  else{
//     console.log("not div by any number")
// }

// let marks=80;
// if (marks>90){
//     console.log("a")
// } else if (marks>80 && marks<90){
//     console.log("B")
// } else if( marks>70 && marks<80){
//     console.log("C")
// }
// else if(marks>50 && marks<70){
//     console.log("D")
// } 
// else {
//     console.log("F")
// }

// Determine whether a given calendar date is valid or invalid. A calendar date is valid if it meets the following rules:

// Month must be between 1 and 12.
// Day must fit the month and year:
// 31-day months: January, March, May, July, August, October, December (1, 3, 5, 7, 8, 10, 12)
// 30-day months: April, June, September, November (4, 6, 9, 11)
// February (2) has 29 days in a leap year and 28 days otherwise.
// Leap year criteria: A year is a leap year if it is divisible by 4 and not divisible by 100, unless also divisible by 400.
// You are given three integers: day, month, and year. Write a JavaScript function to determine whether the given date is valid or invalid.

// Input Three integers (each on its own line):

// day
// month
// year
// Output Print exactly one of:

// Valid
// or

// Invalid

let date= 28;
let month= 2;
let year= 2024;
let DayInmonth;
if(month<1 || month>12){
    console.log("invalid");
    
}else {
    if(month==1 || month==3 || month==5 || month==7 || month==8 || month==10 || month==12){
    DayInmonth=31;
} else if(month==4 || month==6 || month==9 || month==11 ){
    DayInmonth= 30
} else if((year%4==0 && year%100 !==0)||( year%4==0 && year%400==0)) {
    DayInmonth=29
} else {
    DayInmonth= 28 
}
}
if(date>=1 && date<=DayInmonth){
    console.log("Valid")
} else{
    console.log("Invalid")
}

