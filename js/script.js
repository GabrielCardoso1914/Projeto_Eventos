const btn = document.getElementById("btn");

btn.addEventListener("click",() =>{
confirm("Parabéns você clicou no botão");
});

const btnMudarCor = document.getElementById("btnMudarCor");
btnMudarCor.addEventListener("click", () => {
    const cores = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"];
    const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
    document.body.style.backgroundColor = corAleatoria;
});

function alteraFundo(){
    const corpo =  document.body;
    corpo.style.backgroundColor =
    corpo.style.backgroundColor === "black" ? "red" : "black";
}

let valor = 0;
let valor1 = 0;
document.addEventListener("keydown", (e)=>{
   console.log(e.key);
   const quad = document.getElementById("quad");
   if(e.key === "ArrowRight"){
    valor += 10;
    quad.style.left = valor +"px";
}
 if(e.key === "ArrowLeft"){
    valor -= 10;
    quad.style.left = valor +"px";
}
 if(e.key === "ArrowUp"){
    valor1 -= 10;
    quad.style.top = valor1 +"px";
}
if(e.key === "ArrowDown"){
    valor1 += 10;
    quad.style.top = valor1 +"px";
}
alteraFundo();
});

// Calculadora com addEventListener
const btnCalcular = document.getElementById("btnCalcular");
btnCalcular.addEventListener("click", () => {
    const valor1 = parseFloat(document.getElementById("valor1").value);
    const valor2 = parseFloat(document.getElementById("valor2").value);
    
    if (isNaN(valor1) || isNaN(valor2)) {
        alert("Por favor, digite valores válidos!");
        return;
    }
    
    const soma = valor1 + valor2;
    alert(`${valor1} + ${valor2} = ${soma}`);
});
