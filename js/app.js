// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS

const elements = document.querySelectorAll(
".service-card, .info-card, .about-text, .about-images, .numbers div"
);


const observer = new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},
{
threshold:0.15
});



elements.forEach(element=>{


element.classList.add("hidden");


observer.observe(element);


});





// HEADER DINÂMICO AO ROLAR


const header = document.querySelector(".header");


window.addEventListener("scroll",()=>{


if(window.scrollY > 80){


header.style.background="#031b0c";


header.style.boxShadow="0 5px 20px rgba(0,0,0,.25)";


}else{


header.style.background="#052612";


header.style.boxShadow="none";


}



});





// SCROLL SUAVE NOS LINKS


document.querySelectorAll("nav a").forEach(link=>{


link.addEventListener("click",(e)=>{


e.preventDefault();


const target = document.querySelector(
link.getAttribute("href")
);


if(target){

target.scrollIntoView({

behavior:"smooth"

});

}


});


});





// EFEITO DE CONTAGEM DOS NÚMEROS


const counters = document.querySelectorAll(".numbers strong");


counters.forEach(counter=>{


let finalValue = counter.innerText;


counter.innerText="0";



let count=0;



let interval=setInterval(()=>{


count += Math.ceil(
parseInt(finalValue) / 80
);



if(count >= parseInt(finalValue)){


counter.innerText=finalValue;


clearInterval(interval);


}else{


counter.innerText=count+"+";


}



},30);



});