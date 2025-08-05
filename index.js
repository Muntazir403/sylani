//question 1//
//Modify an Array Element//
var fruit = ["Apple", "Banana", "Orange"];
console.log(fruit.splice(1,1,"Mango"));
console.log(fruit);
//question 2//
//Replace a Character in a String//
var names ="muntazir";
console.log(names.replace(/m/, "M")); 

//question 3//
// replace the whole string
var names = "muntazir";
identity=names
identity="ali"
console.log(identity);

//question 4///
//Use pop(), unshift(), and shift() on an Array
var colors = ["red", "green", "blue"];
console.log(colors);

///pop//
colors.pop(1);
console.log(colors);

//unshift///
colors.unshift("black");
console.log(colors);

///shift///
colors.shift();
console.log(colors);