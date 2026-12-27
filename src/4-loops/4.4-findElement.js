//write a function that returns the index of an element in an array
//if the element is not found, return -1

let arr = [4, 2, 0, 10, 8, 30];
let k = 30;

//brute force
function searchElement(arr, item) {
    for(let i = 0 ; i < arr.length; i++){
        if(arr[i] === item){
            return i
        }
    }
    return -1;
}
// console.log(arr.length);
const ans  = searchElement(arr, item);
console.log(ans);