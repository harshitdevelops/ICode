//Write a function that returns the secondLargest number in my array

function findSecondLargest(arr){
    if(arr.length < 2){
        return null;
    }
    let max1 = Number.MIN_SAFE_INTEGER;
    let max2 = Number.MIN_SAFE_INTEGER;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] > max1){
            max2 = max1;
            max1 = arr[i];
        } else if (arr[i] > max2 && arr[i] !== max1){ //to avoid duplicates
            max2 = arr[i];
        }
    }
    return max2;
}

let arr = [4, 9, 0, 2, 8, 1, 7, 9];

const ans = findSecondLargest(arr);
console.log(ans);