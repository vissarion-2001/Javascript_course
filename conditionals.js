var a;
var b;

a = 5;
b = 10;

if (a > b) {
    console.log("a is greater than b");
}   
else if (a < b) {
    console.log("a is less than b");
}   
else {
    console.log("a and b are equal");
}

switch (a) {
    case 1:
        console.log("a is 1");
        break;
    case 5:
        console.log("a is 5");
        break;
    default:
        console.log("a is something else");
}

var age = 10;
var age = 10;
if (age >= 65) {
   console.log('You get your income from your pension')
}
var age = 10;
if (age >= 65) {
   console.log('You get your income from your pension')
} else if (age < 65 && age >= 18) {
   console.log('Each month you get a salary')
}var age = 10;
if (age >= 65) {
   console.log('You get your income from your pension')
} else if (age < 65 && age >= 18) {
   console.log('Each month you get a salary')
} else if (age < 18) {
   console.log('You get an allowance')
}

var age = 10;
if (age >= 65) {
   console.log('You get your income from your pension')
} else if (age < 65 && age >= 18) {
   console.log('Each month you get a salary')
} else if (age < 18) {
   console.log('You get an allowance')
} else {
   //this block will run if no condition matches
   console.log('The value of the age variable is not numerical')
}