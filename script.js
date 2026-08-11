// MENU MOBILE

const menu = document.querySelector(".menu-toggle");

const nav = document.querySelector("nav");


if(menu){

menu.addEventListener("click",()=>{

nav.classList.toggle("active");

});

}



// ANIMAÇÃO AO SCROLL


const observer = new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("show");

}


});


},
{
threshold:.15
});



document.querySelectorAll(
".service-card,.stat,.about-video,.about-text"
)
.forEach(el=>{


el.classList.add("hidden");

observer.observe(el);


});
