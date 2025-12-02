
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



    const input = document.getElementById("numero").value;
    const resultado = document.getElementById("resultado");

    if (chutes>=numTentativas)
    {

        resultado.innerText = `Suas tentativas acabaram! O número era ${numeroaleatorio}.`;
        return;

        
    }



    if (input==numeroaleatorio){
        resultado.innerText= "Dica : voce acertou";
    } else if (input > numeroaleatorio) {
        resultado.innerText = "Dica : Seu palpite é muito alto!";
    } else {
        resultado.innerText = "Dica : Seu palpite é muito baixo!";
    }
    

}