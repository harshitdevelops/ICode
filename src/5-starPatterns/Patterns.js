// * * * * *
// * * * * *
// * * * * *
// * * * * *
// * * * * *

function printStarPattern1() {
    for (let i = 0; i < 5; i++) {
        let row = "";
        for (let j = 0; j < 5; j++) {
            row += "* "
        }
        console.log(row);
    }
}

printStarPattern1();

console.log("-----------------------------------------------")

// * 
// * *
// * * *
// * * * *
// * * * * *

function printStarPattern2() {
    for (let i = 0; i < 5; i++) {
        let row = "";
        for (let j = 0; j <= i; j++) {
            row += "* "
        }
        console.log(row);
    }
}

printStarPattern2();

console.log("-----------------------------------------------")

// 1 
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

function printStarPattern3() {
    for (let i = 0; i < 5; i++) {
        let row = ``;
        for (let j = 0; j <= i; j++) {
            row += j + 1 + " "
        }
        console.log(row);
    }
}

printStarPattern3();

console.log("-----------------------------------------------")

// 1 
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5

function printStarPattern4() {
    for (let i = 0; i < 5; i++) {
        let row = ``;
        for (let j = 0; j <= i; j++) {
            row += i + 1 + " "
        }
        console.log(row);
    }
}

printStarPattern4();

console.log("-----------------------------------------------")

// 1 2 3 4 5 
// 1 2 3 4
// 1 2 3
// 1 2 
// 1 

function printStarPattern5() {
    for (let i = 0; i < 5; i++) {
        let row = ``;
        for (let j = 0; j < 5 - i; j++) {
            row = row + (j + 1) + " "
        }
        console.log(row);
    }
}

printStarPattern5();

console.log("-----------------------------------------------")

// * * * * *
// * * * * 
// * * * 
// * *  
// * 

function printStarPattern6() {
    for (let i = 0; i < 5; i++) {
        let row = ``;
        for (let j = 0; j < 5 - i; j++) {
            row = row + "* "
        }
        console.log(row);
    }
}

printStarPattern6();

console.log("-----------------------------------------------")

//         *
//       * *
//     * * * 
//   * * * *  
// * * * * * 

// i + 1 stars, n - (i+1) empty spaces

function printStarPattern7() {
    for (let i = 0; i < 5; i++) {
        let row = ``;
        for (let j = 0; j < 5 - (i+1); j++) {
            row = row + "  "
        }
        for (let k = 0; k < i + 1; k++){
            row = row + " *"
        }
        console.log(row);
    }
}

printStarPattern7();

console.log("-----------------------------------------------")

// 1
// 1 0
// 1 0 1
// 1 0 1 0
// 1 0 1 0 1

// i + 1 stars, n - (i+1) empty spaces

function printStarPattern8() {
    for (let i = 0; i < 5; i++) {
        let row = ``;
        let startChar = 1;
        for (let j = 0; j <= i; j++){
            row = row + startChar + " ";
            if (startChar === 1) {
                startChar = 0;
            } else {
                startChar = 1;
            }
        }
        console.log(row);
    }
}

printStarPattern8();

console.log("-----------------------------------------------")

// 1
// 0 1
// 0 1 0
// 1 0 1 0
// 1 0 1 0 1

// i + 1 stars, n - (i+1) empty spaces

function printStarPattern9() {
    let startChar = 1;
    for (let i = 0; i < 5; i++) {
        let row = ``;
        for (let j = 0; j <= i; j++) {
            row = row + startChar + " ";
            if (startChar == 1) {
                startChar = 0;
            } else {
                startChar = 1;
            }
        }
        console.log(row);
    }
}

printStarPattern9();

console.log("-----------------------------------------------")