function isPalindrome(str){
    const texto = Array(str);
    console.log(texto);
     for(let i = 0; i < texto.length; i++){
        if(texto[i].split("").reverse().join("").toLowerCase().replace(/[\W_]/g, '') != texto[i].toLowerCase().replace(/[\W_]/g, '')){
            return false;
        }
     }
     return true;
}

function arrayMaxMin(arr){
    let maiorNumero = 0;
    let menorNUmero = arr[0];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] > maiorNumero){
            maiorNumero = arr[i];
        }
        if(arr[i] < menorNUmero){
            menorNUmero = arr[i];
        }
    }
    return [menorNUmero, maiorNumero];
}
console.log(arrayMaxMin([1,52,59,16,13,9]));