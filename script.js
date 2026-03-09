const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");

btnSim.addEventListener("click", aceitar);
btnNao.addEventListener("mouseover", desviar);
btnNao.addEventListener("click", desviar);

function aceitar(){
    alert("voce aceitou namorar comigo! :)")
    location.href = "https://youtu.be/Fp_Yk19aE-g?si=luIwcWYpVVWmdH1f";
}

function desviar(){
    btnNao.style.position = "absolute";
    btnNao.style.bottom = geraposicao (10, 90);
    btnNao.style.left = geraposicao(10, 90);

}
console.log("opa, desviar...");

function geraposicao(min, max){
    return (Math.random() * (max-min) + min) +"%";
}
