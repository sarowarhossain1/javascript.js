const age = 20
if(age >= 18){           //যদি age 18 বা তার বেশি হয় → ভোট দিতে পারবে ✅
    console.log("You can vote")
}else{
    console.log("you can't vote")
}


// let marks = 85

// if(marks>= 80){
//     console.log("A+")
// }else if(marks >= 70){
//     console.log("A")
// }
// else{
//     console.log("F")
// }

// let num = 10

// if(num % 2 === 0){
//     console.log("even")
// } else if(num % 2 === 1){
//     console.log("odds")
// }
// else{
//     console.log("string")
// }

// let number = 1

// if(number === 0){
//     console.log("0")
// }else if(number > 0){
//     console.log("positive")
// }else{
//     console.log("negative")
// }


// let num = 8

// if(num % 2 === 1){
//     console.log("even")
// } else{
//     console.log("odd")
// }


let a = 55;
let b = 40;
let c = 85

// if(a>b && a>c){
//     console.log( a+" is the largest")
// }else if(b>a && b>c){
//     console.log(b+ "is the largest")
// }else{
//     console.log(c+ "is the largest")
// }


// 80-100 → A
// 60-79  → B
// 40-59  → C
// < 40   → F

// ইউজার থেকে মার্কস ইনপুট নেওয়া
// let marks = parseInt(prompt("Enter marks:"));

// // শর্ত অনুযায়ী গ্রেড নির্ধারণ
// let grade;

//   if(marks >= 80) {
//   grade = "A";
// } else if (marks >= 60) {
//   grade = "B";
// } else if (marks >= 40) {
//   grade = "C";
// } else {
//   grade = "F";
// }

// ফলাফল প্রিন্ট করা
// console.log("Grade:", grade);
// alert("Your grade is: " + grade);

// readline মডিউল ইম্পোর্ট করা
const readline = require("readline");

// ইনপুট-আউটপুট সেট করা
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// ইউজারের কাছ থেকে ইনপুট নেওয়া
rl.question("তোমার নম্বর লিখো: ", function(marks) {
  marks = parseInt(marks); // স্ট্রিং → নাম্বার রূপান্তর

  // গ্রেড নির্ধারণের শর্ত
  if (marks >= 80 && marks <= 100) {
    console.log("🎉 তোমার গ্রেড হলো: A");
  } else if (marks >= 60 && marks <= 79) {
    console.log("👍 তোমার গ্রেড হলো: B");
  } else if (marks >= 40 && marks <= 59) {
    console.log("🙂 তোমার গ্রেড হলো: C");
  } else if (marks < 40 && marks >= 0) {
    console.log("😢 তোমার গ্রেড হলো: F");
  } else {
    console.log("⚠️ অবৈধ নম্বর! অনুগ্রহ করে 0 থেকে 100 এর মধ্যে একটি সংখ্যা লিখো।");
  }

  rl.close(); // ইনপুট বন্ধ করা
});
