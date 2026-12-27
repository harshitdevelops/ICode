//Write a function that returns the smallest number in my array

function findSmallest(arr){
    let min = Number.MAX_SAFE_INTEGER; // or Infinity or arr[0]
    for(let i = 0; i < arr.length; i++){
        if(arr[i] <= min){
            min = arr[i];
        }
    }
    return min;
}

let arr = [5, 0, 10, 8, 17, 1];

const ans = findSmallest(arr);
console.log(ans);