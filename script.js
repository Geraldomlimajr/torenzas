let desc_prato_um = document.getElementById("descricao-prato-1");
let desc_prato_dois = document.getElementById("descricao-prato-2");
let desc_prato_tres = document.getElementById("descricao-prato-3");
let desc_prato_quatro = document.getElementById("descricao-prato-4");
let prato_um = document.getElementById("prato_um");
let prato_dois = document.getElementById("prato_dois");
let prato_tres = document.getElementById("prato_tres");
let prato_quatro = document.getElementById("prato_quatro");

let abrirmodal= document.querySelector('.abrir-modal');



abrirmodal.addEventListener('click', ()=>{
    let modalId=abrirmodal.getAttribute('data-modal')
    console.log(modalId);

})


prato_um.addEventListener("click",altera_prato1);
prato_dois.addEventListener("click",altera_prato2);
prato_tres.addEventListener("click",altera_prato3);
prato_quatro.addEventListener("click",altera_prato4);

function altera_prato1(){
    desc_prato_um.style.display = "flex";
    desc_prato_dois.style.display = "none";
    desc_prato_tre.style.display = "none";
    desc_prato_quatro.style.display = "none";

}
function altera_prato2(){
    desc_prato_um.style.display = "none";
    desc_prato_dois.style.display = "flex";
    desc_prato_tres.style.display = "none";
    desc_prato_quatro.style.display = "none";

}
function altera_prato3(){
    desc_prato_um.style.display = "none";
    desc_prato_dois.style.display = "none";
    desc_prato_tres.style.display = "flex";
    desc_prato_quatro.style.display = "none";

}
function altera_prato4(){
    desc_prato_um.style.display = "none";
    desc_prato_dois.style.display = "none";
    desc_prato_tres.style.display = "none";
    desc_prato_quatro.style.display = "flex";

}