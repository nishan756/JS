// JS এ Number ডেটা টাইপটি সংখ্যার মান ধারণ করে। এটি ইন্টিজার, ফ্লোট, সাইন, ইনফিনিটি এবং ন্যান (NaN) সহ বিভিন্ন ধরনের সংখ্যাকে প্রতিনিধিত্ব করতে পারে।

var num = NaN;

console.log(num); // NaN (Not a Number)

// NaN এর সাথে যে ম্যাথম্যাটিক্যাল অপারেশন করা হয়, তার ফলাফল সবসময় NaN হবে।
console.log(num + 5); // NaN

console.log(num ** 5); // NaN

// কিন্তু NaN ** 0 করলে ফলাফল 1 হবে, কারণ যেকোনো সংখ্যা (NaN সহ) এর 0 তম পাওয়ার সবসময় 1 হয়।
console.log(num**0); // 1


var num = Infinity;

console.log(num); // Infinity

var num = -Infinity;

console.log(num); // -Infinity



// BigINT ( JS Number 2**53 - 1 এর থেকে বড় এবং -2**53 -1 এর থেকে ছোট সংখ্যা রিপ্রেজেন্ট করতে পারে না। তাই BigINT ব্যাবহার করা হয়। BigINT এর জন্য n suffix ব্যাবহার করা হয়।)

var bigNum = 12345678901234567890123456789n;

console.log(bigNum); // 12345678901234567890123456789n

bigNum = -12345678901234567890123456789n;

console.log(bigNum); // -12345678901234567890123456789n


// String (Double quotes , single qoutes , backticks এর মধ্যে থাকা যেকোন ক্যারেক্টার হচ্ছে স্ট্রিং);

var str1 = "Hello, World!";

console.log(str1); // Hello, World!


var inst = "Dhaka Polytechnic Institute";

var name = "Ata Alahy Nishan";

var roll = 853756;

// যদি কোনো স্ট্রিং এর মধ্যে ভেরিয়েবল বা এক্সপ্রেশন ব্যাবহার করতে হয়, তাহলে ব্যাকটিক্স (``) ব্যবহার করা হয়। ব্যাকটিক্সের মধ্যে ${} এর ভিতরে ভেরিয়েবল বা এক্সপ্রেশন ব্যাবহার করা হয়।
console.log(`About ${name}: ${inst} ${roll}`); // About Ata Alahy Nishan: Dhaka Polytechnic Institute 853756


// Boolean 

let isStudent = true;

let isTeacher = false;

console.log('Student status: ' + isStudent); // true

console.log('Teacher status: ' + isTeacher); // false


// Null (Nothing / Unknown value বোঝাতে null ব্যাবহার করা হয়)
let nullValue = null;

console.log(nullValue); // null


// undefined (কোন ভ্যারিয়েবলের ভ্যালু অ্যাসাইন না করলে সেটি undefined হয়)

let undefinedValue;

console.log(undefinedValue); // undefined

// undefined সাধারনত কোন empty ভ্যারিয়েবলের জন্য ব্যাবহার করা হয় না। কারন ঃ undefined হচ্ছে কোন unassigned ভ্যারিয়েবলের জন্য ডিফল্ট ভ্যালু। 

// type of অপারেটর ব্যাবহার করে কোন ভ্যারিয়েবলের ডেটা টাইপ জানা যায়;

console.log(typeof NaN);
console.log(typeof Infinity);
console.log(typeof -Infinity);
console.log(typeof bigNum);
console.log(typeof undefinedValue);
console.log(typeof nullValue);