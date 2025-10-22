let username = document.getElementById("username");
let batch = document.getElementById("batch");
let city = document.getElementById("city");
let btn = document.getElementById("btn");
let table = document.getElementById("table");


function getDetails(){
    let data = localStorage.getItem("details");
    if(data==null){
        return []
    }else{
        return JSON.parse(data);
    }
}

let details = getDetails()


let tr = document.createElement("tr");
table.appendChild(tr);

let th1 = document.createElement("th");
th1.textContent = "Name";
tr.appendChild(th1);

let th2 = document.createElement("th");
th2.textContent = "Batch";
tr.appendChild(th2);

let th3 = document.createElement("th");
th3.textContent = "City";
tr.appendChild(th3);

for(let i of details){
    createAndAppendRow(i.username,i.batch,i.city)
}


function createAndAppendRow(username,batch,city){
    let tr = document.createElement("tr");
    table.appendChild(tr)

    let td1 = document.createElement("td");
    td1.textContent = username;
    tr.appendChild(td1);

    let td2 = document.createElement("td");
    td2.textContent = batch;
    tr.appendChild(td2);

    let td3 = document.createElement("td");
    td3.textContent = city;
    tr.appendChild(td3);
}


btn.onclick=function(){
    if(username.value=="" || batch.value=="" || city.value==""){
        alert("Please enter valid inputs");
        return
    }
    createAndAppendRow(username.value, batch.value,city.value);
    let new_data={
        username:username.value,
        batch:batch.value,
        city:city.value
    }
    details.push(new_data);
    localStorage.setItem("details",JSON.stringify(details))
    console.log(details)
    username.value="";
    batch.value="";
    city.value="";
}

