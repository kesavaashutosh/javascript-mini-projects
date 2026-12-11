let count=document.getElementById("count");
let increase=document.getElementById("increase");
let decrease=document.getElementById("decrease");
let reset=document.getElementById("reset");
let value=0;
increase.addEventListener("click",function(){
    value++;
    count.textContent=value;
});
decrease.addEventListener("click",function(){
    value--;
    count.textContent=value;
});
reset.addEventListener("click",function(){
    value=0;
    count.textContent=value;
});

