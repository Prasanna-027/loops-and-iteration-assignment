//section1
//question1
console.log("1.FizzBuzz:                         " );
for (let i = 1; i <= 50; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i % 3 === 0) {
        console.log("Fizz");
    }
    else if (i % 5 === 0) {
        console.log("Buzz");
    }
    else {
        console.log(i);
    }

}

//question2
console.log("2.Greatest common Divisor(GCD):             " )
let num1 = 12;
let num2 = 18;
let gcd = 1;

for (let i = 1; i <= num1 && i <= num2; i++) {

    if (num1 % i === 0 && num2 % i === 0) {
        gcd = i;
    }

}

console.log(`The GCD of ${num1} and ${num2} is ${gcd}`);

let num3=13;
let num4=11;
let gcd2=1;

for(let i=1;i<=num3 && i<=num4; i++)
{
    if(num3%i===0 && num4%i===0){
        gcd2=i;
    }
}
 
console.log(`The GCD of ${num3} and ${num4} is ${gcd2}`);

let num5 = 20;
let num6 = 30;
let gcd3 = 1;

for (let i = 1; i <= num1 && i <= num2; i++) {

    if (num5 % i === 0 && num6 % i === 0) {
        gcd3 = i;
    }

}

console.log(`The GCD of ${num5} and ${num6} is ${gcd3}`);

//question3
console.log("3.Sum of Multipule:           ")
let sum = 0;

for (let i = 1; i < 50; i++) {

    if (i % 3 === 0 || i % 5 === 0) {
        sum = sum + i;
    }

}

console.log(`The sum of all multiples of 3 or 5 below 50 is ${sum}`);

//question4
console.log("4.Pattern Printing (Nested Loops):        ")
//pattern1
console.log("pattern1:                             ");
for (let i = 5; i >= 1; i--) {

    let row = "";

    for (let j = 1; j <= i; j++) {
        row += "* ";
    }

    console.log(row);
}

//pattern2

console.log("pattern2:                             ");
let num = 1;

for (let i = 1; i <= 5; i++) {

    let row = "";

    for (let j = 1; j <= i; j++) {
        row += num + " ";
        num++;
    }

    console.log(row);
}

//pattern3


let numb = 1;
console.log("pattern3:                             ");
for (let i = 5; i >= 1; i--) {

    let row = "";

    for (let j = 1; j <= i; j++) {
        row += numb + " ";
        numb++;
    }

    console.log(row);
}

//pattern4


console.log("pattern4:                             ");

for (let i = 1; i <= 5; i++) {

    let row = "";

    for (let j = 1; j <= 5 - i; j++) {
        row += "1";
    }

    for (let j = 1; j <= (2 * i - 1); j++) {
        row += "*";
    }

    for (let j = 1; j <= 5 - i; j++) {
        row += "1";
    }

    console.log(row);
}

//pattern5

console.log("pattern5:                             ");


for (let i = 1; i <= 5; i++) {

    let row = "";

    for (let j = 1; j <= 5 - i; j++) {
        row += " ";
    }

    for (let j = 1; j <= (2 * i - 1); j++) {
        row += "*";
    }

    console.log(row);
}

//question5

console.log("5.Advanced Loop Conditions:                   ")

for (let i = 1; i <= 1000; i++) {

    let result = "";

    if (i % 2 === 0) {
        result += "Foo";
    }

    if (i % 3 === 0) {
        result += "Fizz";
    }

    if (i % 5 === 0) {
        result += "Buzz";
    }

    if (i % 7 === 0) {
        result += "Bar";
    }

    if (result === "") {
        console.log(i);
    } else {
        console.log(result);
    }

}

//section2

//task1
console.log("Task 1:       ")
for (let i = 1; i <= 10; i++) {
    console.log("Hello World");
}
//task2
console.log("Task 2:                          ")

for (let i = 10; i <= 50; i += 10) {
    console.log(i);
}
//task3
console.log("Task 3:      ")

for (let i = 0; i < 5; i++) {
    const name = "Sindhura";
    console.log(i);
}

console.log(i);
 //output:
 // 0
// 1
// 2
// 3
// 4
// ReferenceError: i is not defined

//Task4
console.log("Task 4:       ")
for (var i = 0; i < 5; i++) {
    console.log(i);
}

console.log(i);
//task5
console.log("Task 5:             ")
for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}
//task6
console.log("Task 6:        ")
for (let i = 1; i <= 5; i++) {
    console.log("*");
}
//task7
console.log("Task 7: ")
for (let i = 1; i <= 4; i++) {
    console.log("*".repeat(i));
}
//task8
console.log("Task 8:   ")
for (let i = 1; i <= 4; i++) {
    console.log("****");
}
//task9
console.log("Task 9: ")
for (let i = 1; i <= 8; i++) {
    let result = "";

    for (let j = 1; j <= i; j++) {
        result += j;
    }

    console.log(result);
}
//task10
console.log("Task 10: ")
for (let i = 9; i >= 1; i--) {
    let result = "";

    for (let j = 9; j >= i; j--) {
        result += j;
    }

    console.log(result);
}
//task11
console.log("Task 11:    ")
for (let i = 5; i >= 1; i--) {
    let result = "";

    for (let j = 1; j <= i; j++) {
        result += j;
    }

    console.log(result);
}
//task12
console.log("Task 12:  ")
for (let i = 1; i <= 5; i++) {
    let result = "";

    for (let j = 1; j <= 5; j++) {
        if (j <= 5 - i) {
            result += "1";
        } else {
            result += "8";
        }
    }

    console.log(result);
}
//task13
console.log("task 13: ")
let numm= "";

for (let i = 0; i <= 8; i++) {
    if (i === 0) {
        numm = "0";
    } else {
        numm += (10 - i);
    }

    let result = Number(numm) * 9 + (8 - i);

    console.log(`${numm} * 9 + ${8 - i} = ${result}`);
}
//task14
console.log("task 14: ")
let number = "";

for (let i = 1; i <= 9; i++) {
    number += i;

    let result = Number(number) * 8 + i;

    console.log(`${number} x 8 + ${i} = ${result}`);
}
//task15
console.log("Task 15: ")
for (let i = 1; i <= 6; i++) {
    console.log(i, 10 - i, (i - 1) * 2);
}
//extra1
console.log("Extra 1: ")
let summ = 0;

for (let i = 1; i <= 100; i++) {
    summ += i;
}

console.log(summ);
//extra2
console.log("Extra 2: ")
let numbe = 5;
let fact = 1;

for (let i = 1; i <= numbe; i++) {
    fact *= i;
}

console.log(fact);
//extra3
console.log("Extra 3: ")
let numr = 90817;
let count = 0;

while (numr > 0) {
    count++;
    numr = Math.floor(numr / 10);
}

console.log(count);
//extra4
console.log("extra 4: ")
let numer = 1234;
let reverse = 0;

while (numer > 0) {
    let digit = numer % 10;
    reverse = reverse * 10 + digit;
    numer = Math.floor(numer / 10);
}

console.log(reverse);
//extra5
console.log("Extra 5:     ")
let numn = 29;
let isPrime = true;

for (let i = 2; i < numn; i++) {
    if (numn % i === 0) {
        isPrime = false;
        break;
    }
}

if (numn<= 1) {
    isPrime = false;
}

if (isPrime) {
    console.log("Prime");
} else {
    console.log("Not Prime");
}
