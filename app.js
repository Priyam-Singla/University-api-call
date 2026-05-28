
let url4 = "http://universities.hipolabs.com/search?country=";

async function getCollege(cont){
    try{
        let res= await axios.get(url4 + cont);
        return res.data;
    } catch(e){
        return e;
    }
    
}

let butn = document.querySelector("#search");


function show(clgArr,cont){
    let list = document.querySelector("#result3");
    list.innerText = "";

    if (clgArr.length != 0){
        list.innerHTML = `<big><b> ${cont.toUpperCase()} colleges list with their official sites</b></big>`;
    }else{
        list.innerHTML = `<big><b> ${cont.toUpperCase()} is the incorrect search key`;
    }

    for (clg of clgArr){
        let li = document.createElement("li");
        li.innerHTML = `${clg.name} &nbsp-&nbsp  <b> ${clg.domains}</b>`;
        list.append(li);
    }
}


butn.addEventListener("click", async ()=>{
    let inpt = document.querySelector("input");
    let cont = inpt.value;
    let clgArr = await getCollege(cont);
    inpt.value = "";


    if(cont == "india"){
        indiaCollege(clgArr);
    }else{
       let b =  document.querySelectorAll(".india");
       if(b) b.forEach(el => el.remove());
        show(clgArr,cont);
    }
});



function indiaCollege(clgArr){
   let input = document.createElement("input");
   input.setAttribute("placeholder","enter the state");
   input.classList.add("india");
   
   
   let btn = document.createElement("button");
   btn.innerText = "search";
   btn.classList.add("india");
   

   let a =document.querySelector("#search");
   a.insertAdjacentElement("afterend", btn);
   a.insertAdjacentElement("afterend", input);



   btn.addEventListener("click",()=>{
    let list = document.querySelector("#result3");
    list.innerText = "";
    for(clg of clgArr){
        if(clg["state-province"] == input.value){
            let li = document.createElement("li");
            li.innerHTML = `${clg.name} &nbsp-&nbsp  <b> ${clg.domains}</b>`;
            list.append(li);
        }
    }
   })
}
