//✅ ১. বয়স চেক — ভোট দিতে পারবে কিনা
//age যদি ১৮ বা বেশি হয়, "Can Vote" প্রিন্ট করবে, না হলে "Can't Vote"।age যদি ১৮ বা বেশি হয়, "Can Vote" প্রিন্ট করবে, না হলে "Can't Vote"।




//✅ ২. পজিটিভ / নেগেটিভ / জিরো সংখ্যা চেক
//একটা সংখ্যা ইনপুট নাও:
//0 হলে → "Zero"
//0 এর বেশি → "Positive"
//0 এর কম → "Negative"


//✅ ৩. জোড় / বিজোড় সংখ্যা চেক
//একটা নাম্বার even না odd চেক করো।





//✅ ৪. সর্বোচ্চ সংখ্যা বের করা
//তিনটি সংখ্যা দেওয়া থাকবে।
//সর্বোচ্চ সংখ্যাটি বের করে প্রিন্ট করো।




//✅ ৫. গ্রেড সিস্টেম
//marks ইনপুট নিয়ে গ্রেড প্রিন্ট করো:
//80-100 → A
//60-79  → B
//40-59  → C
//<40   → F




//✅ ৬. LeapYear চেক
//একটা বছর leap year কিনা চেক করো:
//year % 4 == 0 → Leap Year
let year = 2060
if(year % 4 === 0){
    console.log("leapYear")
}else if(year % 100 !== 0){
    console.log("leapYer")
}else if(year % 400 === 0){
    console.log("leapYear")
}else{
    console.log("not a leapYear")
}


// let year = 2060;

// if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//   console.log(year + " হলো একটি Leap Year ✅");
// } else {
//   console.log(year + " হলো একটি সাধারণ বছর ❌")
// }


//✅ ৭. বয়স ভিত্তিক Movie Ticket Price
//age < 10  → free
//age 10-17 → 100 taka
//age >=18  → 200 taka

let age = 15

if(age < 10){
    console.log("free")
}else if(age > 10 && age <17){
    console.log("100")
}else if(age >= 18){
    console.log("200")
}


//✅ ৮. Password Strength Check
//length < 4    → Weak
//4-7 chars     → Medium
//>= 8 chars    → Strong




//✅ ৯. Traffic Signal System
//signal ভেরিয়েবল থাকবে:
//"red"    → Stop
//"yellow" → Wait
//"green"  → Go



//✅ ১০. divisible check
//একটা সংখ্যা:
//3 দ্বারা বিভাজ্য → "Divisible by 3"

//5 দ্বারা বিভাজ্য → "Divisible by 5"

//উভয় দ্বারা → "Divisible by 3 & 5"
