let qrcode = new QRCode(document.querySelector(".qrcode"));

let code = qrcode.makeCode("why did you scan me?");

// console.log(code); //test code 
// function generateQr(){
//   const value = document.querySelector("input").value;
//     if(value.trim() === ""){
//          alert("Input field cannot be blank!");
//     }
// else  {
//      qrcode.makeCode(value);
// }

// }

 function generateQr(){
     if(document.querySelector("input").value === "" || document.querySelector("input").value === " "){
         alert("Input field cannot be blank!");
}
else {
    qrcode.makeCode(document.querySelector("input").value);
}
}



//both the above js codes  are valid