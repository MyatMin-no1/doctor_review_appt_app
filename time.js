let date = new Date();
console.log(`today date: ${date.toDateString()}`);

//now date
let now_El = document.getElementById("now");
now_El.innerHTML = "Current time is : " + date.toDateString();


// 1month with blood and dr appt
let wk3date = date.setDate(date.getDate()+ 21);
console.log(`extended date is ${date.toDateString()}`);
let wk3_El = document.getElementById("3wkdate");
wk3_El.innerHTML = "blood 1month is : " +  date.toDateString();

let wk4date = date.setDate(date.getDate()+ 7);
let wk4_El = document.getElementById("4wkdate");
wk4_El.innerHTML = "doctor 1month is : " +  date.toDateString();

// 2month with blood and dr appt
let wk7date = date.setDate(date.getDate()+ 21);
console.log(`extended date is ${date.toDateString()}`);
let wk7_El = document.getElementById("7wkdate");
wk7_El.innerHTML = "blood 2month is : " +  date.toDateString();

let wk8date = date.setDate(date.getDate()+ 7);
console.log(`extended date is ${date.toDateString()}`);
let wk8_El = document.getElementById("8wkdate");
wk8_El.innerHTML = "doctor 2month is : " +  date.toDateString();


// 3month with blood and dr appt
let wk11date = date.setDate(date.getDate()+ 21);
console.log(`extended date is ${date.toDateString()}`);
let wk11_El = document.getElementById("11wkdate");
wk11_El.innerHTML = "blood 3month is : " +  date.toDateString();

let wk12date = date.setDate(date.getDate()+ 7);
console.log(`extended date is ${date.toDateString()}`);
let wk12_El = document.getElementById("12wkdate");
wk12_El.innerHTML = "doctor 3month is : " +  date.toDateString();

// 4month with blood and dr appt
let wk15date = date.setDate(date.getDate()+ 21);
console.log(`extended date is ${date.toDateString()}`);
let wk15_El = document.getElementById("15wkdate");
wk15_El.innerHTML = "blood 4month is : " +  date.toDateString();

let wk16date = date.setDate(date.getDate()+ 7);
console.log(`extended date is ${date.toDateString()}`);
let wk16_El = document.getElementById("16wkdate");
wk16_El.innerHTML = "doctor 4month is : " +  date.toDateString();

// 5month with blood and dr appt
let wk19date = date.setDate(date.getDate()+ 21);
console.log(`extended date is ${date.toDateString()}`);
let wk19_El = document.getElementById("19wkdate");
wk19_El.innerHTML = "blood 5month is : " +  date.toDateString();

let wk20date = date.setDate(date.getDate()+ 7);
console.log(`extended date is ${date.toDateString()}`);
let wk20_El = document.getElementById("20wkdate");
wk20_El.innerHTML = "doctor 5month is : " +  date.toDateString();

// 6month with blood and dr appt
let wk23date = date.setDate(date.getDate()+ 21);
console.log(`extended date is ${date.toDateString()}`);
let wk23_El = document.getElementById("23wkdate");
wk23_El.innerHTML = "blood 6month is : " +  date.toDateString();

let wk24date = date.setDate(date.getDate()+ 7);
console.log(`extended date is ${date.toDateString()}`);
let wk24_El = document.getElementById("24wkdate");
wk24_El.innerHTML = "doctor 6month is : " +  date.toDateString();

