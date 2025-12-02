
window.onload = function()
{};

   const numeroaleatorio = Math.floor(Math.random()*100)+1;

   const urlParams = new URLSearchParams(window.location.search);
   const numTentativas = urlParams.get('tentativas');
   document.getElementById("contagem-tentativas").innerText = "Você tem " + numTentativas + " tentativas";
   
   let chutes = 0;
   

   

  

 
function chutar()
{
    chutes++;

    const tentativasrestantes= numTentativas-chutes
    const valorbase = 100/ numTentativas;
    const bb = tentativasrestantes * valorbase;



    const input = document.getElementById("numero").value;
    const resultado = document.getElementById("resultado");

    if (chutes>=numTentativas)
    {

        resultado.innerText = `Suas tentativas acabaram! O número era ${numeroaleatorio}.`;
        resultado.style.color = "red";
        document.getElementById("placar").innerText = "Sua pontuação foi " + bb; 
        return;

        
    }



    if (input==numeroaleatorio){
        resultado.innerText= "Dica : voce acertou";
        resultado.style.color = "green";
        document.getElementById("placar").innerText = "Sua pontuação foi " + bb; 
        
    } else if (input > numeroaleatorio) {
        resultado.innerText = "Dica : Seu palpite é muito alto!";
    } else {
        resultado.innerText = "Dica : Seu palpite é muito baixo!";
    }
    
    
    

    document.getElementById("contagem-tentativas").innerText = "Restam " + tentativasrestantes + " tentativas";

   

    



    


}