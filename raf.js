let input=document.querySelector("input");
let btn=document.querySelector("button");
let ul=document.querySelector("ul");

btn.addEventListener("click",function(){
    let li=document.createElement("li");
    li.innerText=input.value;
    
   
    let dbtn=document.createElement("button");
    dbtn.innerText="delete";
    console.log(dbtn.innerText);
    dbtn.classList.add("delete");

    li.appendChild(dbtn);
    ul.appendChild(li);
    input.value="";
});


ul.addEventListener("click",function(event){
   if(event.target.nodeName=="BUTTON"){
        let listItem=event.target.parentElement;
        console.log(listItem)
        listItem.remove();
    }
})



