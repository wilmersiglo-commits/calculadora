let num1=document.getElementById("num1")
let num2=document.getElementById("num2")
let suma=document.getElementById("sumar")
let resta=document.getElementById("resta")
let multiplicacion=document.getElementById("multiplicar")
let division1=document.getElementById("division")
let mensaje=document.getElementById("mensaje")
let resultado

suma.addEventListener("click",sumar)
resta.addEventListener("click",restar)
multiplicacion.addEventListener("click",multiplicar)
division1.addEventListener("click",division)



function sumar (){
let n1=Number(num1.value)
let n2=Number(num2.value)
resultado=n1+n2

mensaje.textContent=resultado

}
function restar (){
    let n1=Number(num1.value)
    let n2=Number(num2.value)

    resultado=n1-n2

    mensaje.textContent=resultado

}
function multiplicar (){
    let n1=Number(num1.value)
    let n2=Number(num2.value)

    resultado=n1*n2

    mensaje.textContent=resultado
}
function division (){
    let n1=Number(num1.value)
    let n2=Number(num2.value)

    resultado=n1/n2

    mensaje.textContent=resultado
}