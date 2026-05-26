let title =document.getElementById('title');
let price =document.getElementById('price');
let taxes =document.getElementById('taxes');
let ads =document.getElementById('ads');
let discount =document.getElementById('discount');
let total  =document.getElementById('total');
let count =document.getElementById('count');
let category =document.getElementById('category');
let submit =document.getElementById('submit');
let mood = 'create';
let tmp;

//git total
function gittotal(){
    if(price.value  != ''){
        let result = (+price.value + +taxes.value + +ads.value  ) - +discount.value;
        total.innerHTML=result
        total.style.background = 'rgb(8, 109, 8)'
    }
    else{
         total.innerHTML='';
        total.style.background = 'rgb(223, 12, 12)'
    }
};
//create product
submit.onclick = function(){
let mewpro ={
title:title.value,
price:price.value,
taxes:taxes.value,
ads:ads.value,
discount:discount.value,
total:total.innerHTML,
count:count.value,
category:category.value,
}
//count
if(title.value != ''
&& price.value !=''
&& mewpro.count < 101 
){
    if(mood === 'create'){
if(mewpro.count > 1){
    for(let i =0; i < mewpro.count; i++){
        datapro.push(mewpro);
    }
}else{
  datapro.push(mewpro);
}
}else{
    datapro[tmp] = mewpro;
    mood = 'create';
    submit.innerHTML = 'create';
    count.style.display = 'block'
}
cleardata()
};


localStorage.setItem('datapro' , JSON.stringify(datapro))

showdata()
};
//save localstoreg
let datapro;
if(localStorage.datapro != null){
datapro =JSON.parse(localStorage.datapro)
}else{
    datapro =[];
};
//cler inputs
function cleardata(){
title.value = '';
price.value = '';
taxes.value= '';
ads.value = '';
discount.value = '';
total.innerHTML = '';
count.value = '';
category.value = ''; 
};
//read
function showdata(){
let table = '';
for(let i= 0 ; i < datapro.length; i++){
    table += `
             <tr>
            <td>${i+1}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="ubdatedata(${i})" id="ubdate">ubdate</button></td>
            <td><button onclick="deletdata(${i})" id="delete">delete</button></td>
        </tr>
    `

}
document.getElementById('tbody').innerHTML= table;
let ptndelete =document.getElementById('deleteAll');
let ptnexport = document.getElementById('Exporte')
if(datapro.length >0){
   ptndelete.innerHTML = `<button id="deleteA" onclick="deletAll()">deleteAll(${datapro.length})</button>`  
   ptnexport.innerHTML = `<button id="ptnexport" onclick="Exportdata()">export<i class="fa-solid fa-arrow-up-right-from-square" style="color: rgb(159, 152, 152);"></i></button>`
   
}else{
    ptndelete.innerHTML ='' ;
    ptnexport.innerHTML ='';
}
};
showdata()
//delete
function deletdata(i){
 datapro.splice(i,1)
 localStorage.datapro =JSON.stringify(datapro)
 showdata()
};
//deletAll
function deletAll(){
    localStorage.clear()
    datapro.splice(0)
    showdata()
};
//update
function ubdatedata(i){
title.value = datapro[i].title;
price.value = datapro[i].price;
taxes.value = datapro[i].taxes;
ads.value = datapro[i].ads;
discount.value = datapro[i].discount;
gittotal();
count.style.display= 'none'
category.value = datapro[i].category;
submit.innerHTML = 'ubdate';
mood = 'ubdate';
tmp = i;
scroll({
    top:0,
    behavior: 'smooth'
})
};
//export
function Exportdata() {
    let hideElements = document.getElementById('tbody').querySelectorAll('td:nth-child(9), td:nth-child(10)');
    let hideHeaders = document.querySelectorAll('th:nth-child(9), th:nth-child(10)');
    hideElements.forEach(el => el.style.display = 'none');
    hideHeaders.forEach(el => el.style.display = 'none');
    const element = document.querySelector("table");
    const options = {
        margin: 10,
        filename: 'full_report.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2, 
            useCORS: true,
            height: element.scrollHeight, 
            windowHeight: element.scrollHeight + 100 
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' },
        pagebreak: { mode: 'avoid-all' } 
    };
    html2pdf().set(options).from(element).save().then(() => {
       
        hideElements.forEach(el => el.style.display = 'table-cell');
        hideHeaders.forEach(el => el.style.display = 'table-cell');
    });
}
//searchmood
let searchmood = 'title';
function getsearchmood(id){
    let search = document.getElementById('search');
    if(id == 'searchtitle'){
    searchmood = 'title';
    
    }else{
    searchmood = 'category';
    
    }
     search.placeholder='search by ' + searchmood;
search.focus()
search.value = '';
showdata()
}
//searchdata
function searchdata(value){
    let table = '';
   if (searchmood == 'title'){
     
    for(let i = 0 ; i < datapro.length ; i++){
        if(datapro[i].title.includes(value)){
           table += `
             <tr>
            <td>${i}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="ubdatedata(${i})" id="ubdate">ubdate</button></td>
            <td><button onclick="deletdata(${i})" id="delete">delete</button></td>
        </tr>
    ` ;
        }
    }
   }else{
   for(let i = 0 ; i < datapro.length ; i++){
        if(datapro[i].category.includes(value)){
           table += `
             <tr>
            <td>${i}</td>
            <td>${datapro[i].title}</td>
            <td>${datapro[i].price}</td>
            <td>${datapro[i].taxes}</td>
            <td>${datapro[i].ads}</td>
            <td>${datapro[i].discount}</td>
            <td>${datapro[i].total}</td>
            <td>${datapro[i].category}</td>
            <td><button onclick="ubdatedata(${i})" id="ubdate">ubdate</button></td>
            <td><button onclick="deletdata(${i})" id="delete">delete</button></td>
        </tr>
    ` ;
        }
    }



   }
document.getElementById('tbody').innerHTML= table;
}
//clear data

