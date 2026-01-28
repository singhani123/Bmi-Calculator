window.onload= ()=>{
    const button =document.querySelector('#sub')
    button.addEventListener('click' ,calculatebmi)
        console.log('clicked');
    }
function calculatebmi(event){

     event.preventDefault();
    const height=document.querySelector('#height').value;
    const weight=document.querySelector('#weight').value;
       const result = document.querySelector('#result');
}
if(!height || isNaN(height) || height<0){
    result.innerText="Enter Specified Value!";
    return;
}
else if(!weight || isNaN(weight) ||  weight<0){
    result.innerText="Enter Specified Weight";
    return;
}
const bmi=weight / ((height / 100) ** 2).toFixed(2);

if (bmi<18.5){
    result.innerText =`uderweight: ${bmi}`;
}else{

}
    