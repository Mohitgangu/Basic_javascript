// +, -, *,/,  %(modulus=> remainder);, **(power)

// a=-10;
// b=3;
// r=a%b
// console.log(r);

// Q1=> p,r,t


 //let p= 10000;
// let r= 4;
// let t=5;

// let p=100000;
// let r= 10;
// let t= 5;
// let simpleIntrest= (p*r*t)/100;
// console.log(simpleIntrest);


// compaund intrest => 
    // amt=p(1+r/100)^t
// amt-p

// let p=100000;
// let r= 10;
// let t= 5;
// let amt= p*(1+r/100)**t
// let ci= amt-p;
// console.log(ci);

// let tdays= 800;
// let year= parseInt(tdays/365);
// let tremainday = tdays%365;
// let month= parseInt(tremainday/30);
// let remainday= tremainday%30;
// console.log(`${year}year, ${month}month, ${remainday}day`);

// let a= 10.69859485;
// let b= 3;
// let sum=  a+b;
// let decimalPart= sum-Math.floor(sum);

// let a=10;
// let b= 4;
// let div= a/b;
// let integerPart= parseInt(div);
// let decimalPart= div-integerPart;

// console.log(decimalPart);
// let digit= 92;
// let lastDigit= digit%10;
// let firstDigit= (digit-lastDigit)/10
// console.log(lastDigit);
// console.log(firstDigit);
// console.log(`${lastDigit}${firstDigit}`);
// console.log(lastDigit*10+firstDigit);

// Reverse of three number
// let num= 129;
// let firstDigit= parseInt(num/100); // 1
// let secondDigit= parseInt(num/10)%10; //2
// let lastDigit= num%10; //9
// console.log(lastDigit*100+secondDigit*10+firstDigit);

// let num=1234;
// let sum = 0;
// let length = num.toString().length
// for(let i=0; i<length; i++){
//     let a= num%10;
//     sum += a;
//     num = (num-a)/10;

// }
//  console.log(sum);
//  console.log(length);

// Exchange of two number

// let a= 20;
// let b= 10;
// let t= a;  //10
//   a=b    // a=20, b=10
//   b=t   // b=10

// console.log(a,b)

a= 10;
b= 20;
a= a+b;  //30
b= a-b;  // 10
a= a-b;  // a= 30, b= 10 , new a=> 20
console.log(a,b)










