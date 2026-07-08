// ===============================
// EduSphere LMS JavaScript
// ===============================


// ===============================
// Page Navigation (SPA)
// ===============================

const pages = Array.from(
    document.querySelectorAll("[data-page]")
);


function showPage(name){

    pages.forEach(page => {

        page.classList.toggle(
            "hidden",
            page.getAttribute("data-page") !== name
        );

    });


    if(location.hash.replace("#","") !== name){
        location.hash = name;
    }

}



// Navigation links

document
.querySelectorAll('a[href^="#"]')
.forEach(link => {


    link.addEventListener("click", function(e){

        e.preventDefault();


        const target =
        this.getAttribute("href")
        .replace("#","");


        showPage(target);

    });


});



// Load initial page

const initialPage =
(location.hash &&
location.hash.replace("#",""))
||
"home";


showPage(initialPage);





// ===============================
// Dark Mode Toggle
// ===============================


const themeToggle =
document.getElementById("themeToggle");


if(themeToggle){

themeToggle.addEventListener(
"click",
()=>{


document.documentElement
.classList.toggle("dark");


themeToggle.textContent =
document.documentElement
.classList.contains("dark")
?
"🌙"
:
"☀️";


});


}





// ===============================
// Courses Data
// ===============================


const courses = [


{
id:1,
title:"Fullstack JavaScript",
tag:"frontend",
hours:40,
students:8200
},


{
id:2,
title:"React + Tailwind",
tag:"frontend",
hours:18,
students:4200
},


{
id:3,
title:"Node.js APIs",
tag:"backend",
hours:22,
students:3600
},


{
id:4,
title:"Design Systems",
tag:"design",
hours:12,
students:2100
},


{
id:5,
title:"Data Structures",
tag:"backend",
hours:30,
students:1500
},


{
id:6,
title:"Portfolio Projects",
tag:"frontend",
hours:8,
students:5000
}


];





// ===============================
// Render Course Cards
// ===============================


const coursesGrid =
document.getElementById("coursesGrid");



function renderCourses(
filter="all",
searchText=""
){


if(!coursesGrid)
return;



coursesGrid.innerHTML="";



const filteredCourses =
courses.filter(course =>{


return (

filter==="all"
||
course.tag===filter

)

&&

course.title
.toLowerCase()
.includes(
searchText.toLowerCase()
);


});



filteredCourses.forEach(course=>{


const card =
document.createElement("article");


card.className =
"p-4 glass rounded card-shadow";



card.innerHTML = `


<div class="flex items-start gap-3">


<div class="w-12 h-12 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center text-black font-bold">


${course.title
.split(" ")
.map(word=>word[0])
.slice(0,2)
.join("")}


</div>



<div class="flex-1">


<div class="font-medium">

${course.title}

</div>


<div class="text-xs text-slate-400">

${course.hours} hrs • ${course.students} students

</div>


</div>



<button
class="px-3 py-1 rounded bg-accent text-black course-view"
data-id="${course.id}">

View

</button>



</div>

`;



coursesGrid.appendChild(card);



});


}





// Initial rendering

renderCourses();




// Search

const search =
document.getElementById("search");


if(search){

search.addEventListener(
"input",
(e)=>{


const filter =
document.getElementById("filter")
.value;


renderCourses(
filter,
e.target.value
);


});


}





// Filter

const filter =
document.getElementById("filter");


if(filter){

filter.addEventListener(
"change",
(e)=>{


renderCourses(
e.target.value,
search.value
);


});


}
// ===============================
// Student Login
// ===============================


const loginBtn =
document.getElementById("loginBtn");


if(loginBtn){

loginBtn.addEventListener(
"click",
()=>{

showPage("student-login");

});

}




const studentLoginForm =
document.getElementById("studentLoginForm");



if(studentLoginForm){


studentLoginForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();


const email =
document.getElementById("stuEmail").value;



alert(
"Welcome back, " + email
);



showPage("home");


});


}





// ===============================
// Course Details
// ===============================


const courseContainer =
document.getElementById("courseContainer");



const courseTopics = {


1:[

{
title:"Intro to JavaScript",
yt:"upJOt5c0p1g"
},

{
title:"Async & Promises",
yt:"DHvZLI7Db8E"
},

{
title:"Build a REST API",
yt:"Oe421EPjeBE"
}

],



2:[

{
title:"React Fundamentals",
yt:"w7ejDZ8SWv8"
},

{
title:"Hooks Deep Dive",
yt:"dpw9EHDh2bM"
}

],



3:[

{
title:"Node.js Basics",
yt:"TlB_eWDSMt4"
},

{
title:"Express Routing",
yt:"L72fhGm1tfE"
}

],



4:[

{
title:"Design Principles",
yt:"2Bj1mS3pQpA"
},

{
title:"Design Systems in Figma",
yt:"V3d0ZQ5Qh6M"
}

],



5:[

{
title:"Arrays & Linked Lists",
yt:"bum_19loj9A"
},

{
title:"Trees & Graphs",
yt:"zaBhtODEL0w"
}

],



6:[

{
title:"Portfolio Setup",
yt:"t1C3-6XW3pY"
},

{
title:"Deploying Projects",
yt:"Z1RJmh_OqeA"
}

]


};





function renderCoursePage(courseId){


const course =
courses.find(
c=>c.id==courseId
);



if(!course){

showPage("courses");
return;

}



const topics =
courseTopics[courseId] || [];



courseContainer.innerHTML = `


<div class="glass p-6 rounded card-shadow">


<h2 class="text-2xl font-bold">

${course.title}

</h2>


<p class="text-slate-400 mt-2">

${course.hours} hrs •
${course.students} students

</p>


<button
id="enrollToPayment"
class="mt-4 px-4 py-2 rounded bg-accent text-black">

Proceed to Payment

</button>


</div>



${topics.map(topic=>`


<div class="glass p-4 rounded card-shadow">


<h3 class="font-semibold">

${topic.title}

</h3>



<div class="aspect-video mt-3">


<iframe

class="w-full h-full rounded"

src="https://www.youtube.com/embed/${topic.yt}"

allowfullscreen>

</iframe>


</div>


</div>


`).join("")}



`;



showPage("course");



const paymentButton =
document.getElementById(
"enrollToPayment"
);



if(paymentButton){


paymentButton.addEventListener(
"click",
()=>{

showPage("payment");

});


}



}





// View button click

document.addEventListener(
"click",
(e)=>{


if(
e.target.classList.contains(
"course-view"
)
){


const id =
e.target.dataset.id;


renderCoursePage(
Number(id)
);


}


});
// ===============================
// Payment Method Switching
// ===============================


const paymentMethods =
document.querySelectorAll(
'input[name="method"]'
);


const upiSection =
document.getElementById("upiSection");


const cardSection =
document.getElementById("cardSection");


const netSection =
document.getElementById("netSection");



function changePaymentMethod(method){


if(!upiSection || !cardSection || !netSection)
return;



upiSection.classList.add("hidden");

cardSection.classList.add("hidden");

netSection.classList.add("hidden");



if(method==="upi"){

upiSection.classList.remove("hidden");

}


else if(method==="card"){

cardSection.classList.remove("hidden");

}


else if(method==="netbanking"){

netSection.classList.remove("hidden");

}


}




paymentMethods.forEach(method=>{


method.addEventListener(
"change",
(e)=>{


changePaymentMethod(
e.target.value
);


});


});





// ===============================
// Payment Submit
// ===============================


const paymentForm =
document.getElementById(
"paymentForm"
);


const paymentResult =
document.getElementById(
"paymentResult"
);



if(paymentForm){


paymentForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();



const selectedMethod =
document.querySelector(
'input[name="method"]:checked'
).value;



if(paymentResult){


paymentResult.classList.remove(
"hidden"
);



paymentResult.innerHTML = `

<h3 class="font-semibold text-lg">

Payment Successful 🎉

</h3>


<p class="text-slate-300 mt-2">

Payment method:
${selectedMethod.toUpperCase()}

</p>


<p class="text-slate-400">

Transaction ID:
LMS${Date.now()}

</p>


`;

}


});


}





// ===============================
// Footer Year
// ===============================


const year =
document.getElementById(
"year"
);



if(year){

year.innerText =
new Date().getFullYear();

}





// ===============================
// Course page fallback
// ===============================


window.addEventListener(
"hashchange",
()=>{


const page =
location.hash.replace("#","");


if(page){

showPage(page);

}


});





console.log(
"LMS Loaded Successfully"
);