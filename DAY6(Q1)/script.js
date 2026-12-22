let count=0;
const counter=document.getElementById("count")
const inc=document.getElementById("inc")
const dec=document.getElementById("dec")
const reset=document.getElementById("reset")


inc.addEventListener("click",()=>{
    count++;
    counter.innerText = count;
    changeColor(count);
})
dec.addEventListener("click",()=>{
    count--;
    counter.innerText = count;
     changeColor(count);
})
reset.addEventListener("click",()=>{
    count=0;
    counter.innerText=count;
     changeColor(count);
})

function changeColor() {
    if (count > 0) {
        counter.style.color = "green";
    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }
}