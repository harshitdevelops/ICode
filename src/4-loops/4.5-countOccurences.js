//write a function that returns the count of negative numbers in a n array

let arr = [2, -9, 17, 0, 1, -10, -4, 8];

//brute force
function countElements(arr) {
    let count = 0;
    for(let i = 0 ; i < arr.length; i++){
        if(arr[i] < 0){
            count++;
        }
    }
    return count;
}
// console.log(arr.length);
const ans  = countElements(arr);
console.log(ans);