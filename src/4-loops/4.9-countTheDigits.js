//write a function to count the digits in a given number.

let num = 259;

function countDigits(n){
    if(n == 0){
        return 1;
    }
    n = Math.abs(n); //for negatives
    let digits = 0;
    console.log(n)
    while(n > 0){
        n = Math.floor(n/10);
        digits++;
    }
    return digits;
}

const ans = countDigits(num);
console.log(ans);