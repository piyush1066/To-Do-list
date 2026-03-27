let btn=document.querySelector("button")
let ul =document.querySelector("ul")
let ipt=document.querySelector("input")

btn.addEventListener("click",function(){
    let item=document.createElement("li")
    item.innerText=ipt.value
    let delbtn=document.createElement("button")
    delbtn.innerText="delete"
    delbtn.classList.add("delete")
    item.appendChild(delbtn)
    ul.appendChild(item)
    ipt.value=""
})

// let delbtns=document.querySelectorAll(".delete");
// for(delbtn of delbtns){
//     delbtn.addEventListener("click",function(){
//         let par = this.parentElement;
//         par.remove();
//     })
// }
ul.addEventListener("click",function(event){
    if(event.target.classList.contains("delete")){
        event.target.parentElement.remove();
    }
})