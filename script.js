// Today's Lucky Number

const lucky =
Math.floor(Math.random() * 9) + 1;

const todayLucky =
document.getElementById("todayLucky");

if(todayLucky){
todayLucky.innerText = lucky;
}

// Lucky Number Calculator

function calculateLuckyNumber(){

let dob =
document.getElementById("dob").value;

if(!dob){

document.getElementById(
"luckyResult"
).innerHTML =
"Please Select Your Date Of Birth";

return;

}

let numbers =
dob.replaceAll("-","");

let sum = 0;

for(let i=0;i<numbers.length;i++){

sum += Number(numbers[i]);

}

while(sum > 9){

let temp = 0;

String(sum)
.split("")
.forEach(num=>{

temp += Number(num);

});

sum = temp;

}

document.getElementById(
"luckyResult"
).innerHTML =
"✨ Your Lucky Number Is : " + sum;

}

// WhatsApp Appointment

function sendWhatsApp(){

let name =
document.getElementById("name").value;

let phone =
document.getElementById("phone").value;

let service =
document.getElementById("service").value;

let date =
document.getElementById("date").value;

let message =
document.getElementById("message").value;

if(name==="" || phone===""){

alert(
"Please Fill Name & Phone Number"
);

return;

}

let text =

`Vanakkam Sir,

Name: ${name}

Phone: ${phone}

Service: ${service}

Preferred Date: ${date}

Message:
${message}

I would like to book an appointment.`;

window.open(

`https://wa.me/919080413202?text=${encodeURIComponent(text)}`,

"_blank"

);

}

// Visitor Counter

let count =
localStorage.getItem(
"visitorCount"
);

if(!count){

count = 1000;

}

count++;

localStorage.setItem(
"visitorCount",
count
);

let visitor =
document.getElementById(
"visitorCount"
);

if(visitor){

visitor.innerText = count;

}

// Language Toggle

let tamil = false;

const langBtn =
document.getElementById(
"langBtn"
);

if(langBtn){

langBtn.addEventListener(
"click",
()=>{

if(!tamil){

document.querySelector(
".logo"
).innerHTML =
"🔱 வெற்றி நியூமராலஜி<br>ஜோதிட நிலையம்";

langBtn.innerText =
"English";

tamil = true;

}
else{

document.querySelector(
".logo"
).innerHTML =
"🔱 VETRIE NUMEROLOGY<br>JOTHIDA NILAYAM";

langBtn.innerText =
"தமிழ் / ENGLISH";

tamil = false;

}

}
);

}

// Counter Animation

const counters =
document.querySelectorAll(
".counter-card h3"
);

counters.forEach(counter=>{

const text =
counter.innerText;

if(
text.includes("+") ||
text.includes("%")
){

counter.style.opacity = "1";

}

});

// Smooth Fade Animation

const observer =
new IntersectionObserver(

entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";

entry.target.style.transform =
"translateY(0px)";

}

});

}

);

document
.querySelectorAll(
".service-card,.testimonial,.faq-item,.counter-card"
)
.forEach(el=>{

el.style.opacity = "0";

el.style.transform =
"translateY(30px)";

el.style.transition =
"all .8s ease";

observer.observe(el);

});

// Welcome Message

setTimeout(()=>{

console.log(
"Welcome to Vetrie Numerology Jothida Nilayam"
);

},1000);
