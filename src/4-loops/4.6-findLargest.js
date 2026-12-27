//Write a function that returns the largest number in my array

function findLargest(arr){
    let max = Number.MIN_SAFE_INTEGER; // or -Infinity or arr[0]
    for(let i = 0; i < arr.length; i++){
        if(arr[i] >= max){
            max = arr[i];
        }
    }
    return max;
}

let arr = [5, 0, 10,8, 17, 1];

const ans = findLargest(arr);
console.log(ans);