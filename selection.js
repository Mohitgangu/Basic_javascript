let arr=[10, 20,9,4,30,50,1]
function SelectionSort(arr){
    let n= arr.length
    for(let i=0; i<=n-1; i++){
     let minIndex=i;
     for(let j=i+1; j<n; j++){
        if(arr[j]<arr[minIndex]){
            minIndex=j;
        }
     }
     if(minIndex !==i){
        [arr[i], arr[minIndex]]=[arr[minIndex], arr[i]];
     }
    }
    return arr;
}
console.log(SelectionSort(arr));