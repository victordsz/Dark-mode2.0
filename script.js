// console.log ("olá mundo");

//  busca elementos pelo id 
document.getElementById("btn"); 

const btn = document.getElementById("btn");

// console.log(btn);

// entrada de eventos
const btn2 = document.getElementById("#btn");
let mode = true;

// Processos
btn.addEventListener("click", () => {
    alert("clicou no botão");

    if (mode) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    } else {
            document.body.style.backgroundColor = "white";
            document.body.style.color = "black";
    }
    
    mode = !mode;

});

// condicionais - são formas de fazer o computador tomar decisões 
// exemplos de condições - if // else sendo if para (si) e else para (si não)
//  (if) executa o código

// if (condição) {
//     console.log("mensagem exibida");
// } else {
//     console.log("mensgem caso a condição seja falsa");
// }