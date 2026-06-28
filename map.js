let arr= [ 1,1,1,1,1,1,1,2,2,2,2,2,2,2,5,5,5,55,5,7,77,7,7,7,7,7,9,9,9,9,9,8,8,8,5,5,5,5,6,6,666,6,6,6,6,6,6];
// let freq = {};

// arr.map((num) => {
//   freq[num] = (freq[num] || 0) + 1;
// });

// console.log(freq);

// function countFreq(arr){
//     const freq= new Map();
//     for(let i=0; i<arr.length; i++){
//         freq.set(arr[i], (freq.get(arr[i]) ||0)+1)
//     }
//     return freq;
// }
// console.log(countFreq(arr));


//EVM MACHINE

function countVotes(votes) {
  let voters= new Map();
  let partyVotes= new Map();
// do not return console.log here as directed in example
// Your code here
for(let i=0; i<votes.length;i++){
 let voterId= votes[i][0]
 let partyName= votes[i][1]

 if(!voters.has(voterId)){
  voters.set(voterId, partyName);
  if(partyVotes.has(partyName)){
    partyVotes.set(partyName, partyVotes.get(partyName)+1);
  }
  else{
  partyVotes.set(partyName,1)
 }
}

}
Ans=[]
for(let[key, value] of partyVotes.entries()){
  Ans.push([key, value])
}
Ans.sort();
for(let i=0; i<Ans.length; i++){
  console.log(Ans[i][0]+" " + Ans[i][1])
}
}

