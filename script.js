const btnSim = document.getElementById("btnSim")
const btnNao = document.getElementById("btnNao")

function aceitar(){
    alert("voce aceitou namorar comigo! :)")
    location.href = "https://youtu.be/Fp_Yk19aE-g?si=luIwcWYpVVWmdH1f"
}

function desviar(){
    btnNao.style.position = "absolute";
}
function geraposicao(min, max){
    return (Math.random() * (max-min) + min) +"%";
}