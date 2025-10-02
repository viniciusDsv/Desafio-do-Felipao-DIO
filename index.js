let nome = ["Destruidor", "Justiceiro", "Pacificador", "Caçador", "Curandeiro", "Esmagador", "Experte", "Intocavel"];
let quantidadeDeExperiencia = [1050, 700, 12000, 4100, 6300, 9300, 8700, 3500];
let XPHeroi;

for(let i = 0; i < quantidadeDeExperiencia[i]; i++){
    if(quantidadeDeExperiencia[i] <= 1000){
    XPHeroi = "Ferro";
}else if(quantidadeDeExperiencia[i] >= 1001 && quantidadeDeExperiencia[i] <= 2000){
    XPHeroi = "Bronze";
}else if(quantidadeDeExperiencia[i] >= 2001 && quantidadeDeExperiencia[i] <= 5000){
    XPHeroi = "Prata";
}else if(quantidadeDeExperiencia[i] >= 5001 && quantidadeDeExperiencia[i] <= 7000){
    XPHeroi = "Ouro";
}else if(quantidadeDeExperiencia[i] >= 7001 && quantidadeDeExperiencia[i] <= 8000){
    XPHeroi = "Platina";
}else if(quantidadeDeExperiencia[i] >= 8001 && quantidadeDeExperiencia[i] <= 9000){
    XPHeroi = "Ascendente";
}else if(quantidadeDeExperiencia[i] >= 9001 && quantidadeDeExperiencia[i] <= 10000){
    XPHeroi = "Imortal";
}else if(quantidadeDeExperiencia[i] >= 10001){
    XPHeroi = "Radiante";
}

console.log("O heroí de nome " + nome[i] + " está no nivel de " + XPHeroi);
}
