/*

ভ্যারিবেবল কোন ভ্যালু স্টোর করতে ব্যাবহার হয়। জাভাস্ক্রিপ্টে ৩ ভাবে ভ্যারিয়েবল ডেক্লার করা হয়।
1) let
2) var
3) const

*/

// Using Let

let x = 10;

console.log(x); //Output:10

x = 20; //Let দিয়ে ভ্যারিয়েবল ডেক্লার করলে পরে তার ভ্যালু চেঞ্জ করা যায়।

console.log(x); //Output:20


//let x = 20; Let দিয়ে variable redaclare করা যায় না। তাই এরর দেখাবে।


// Using var

var y = 30;

console.log(y); //Output : 30

y = 40; //Var দিয়ে ভ্যারিয়েবল ডেক্লার করলে পরে তার ভ্যালু চেঞ্জ করা যায়।

console.log(y); //Output : 40

var y = 50; //Var দিয়ে variable redaclare করা যায়। তাই এরর দেখাবে না।

console.log(y); //Output : 50


// Using const

const z = 60;

console.log(z); //Output : 60


z = 70; //Const দিয়ে ভ্যারিয়েবল ডেক্লার করলে পরে তার ভ্যালু চেঞ্জ করা যায় না। তাই এরর দেখাবে।

const z = 70; //Const দিয়ে variable redaclare করা যায় না। তাই এরর দেখাবে।