const display = document.getElementById('display');
const button = document.querySelector(".button");
const btn = document.querySelectorAll(".btn")

let firstvalue = "";
let secondvalue = "";
let operator = "";

btn.forEach(btn =>{
    btn.addEventListener("click", ()=>{
        handleClick(btn.textContent);
    });
});

function handleClick(value){
    
    if(value === "C"){
        firstvalue = "";
        secondvalue = "";
        operator = "";
        display.value = "";
        return;
    }
    if(!isNaN(value)){
        if(operator === ""){
            firstvalue += value;
            display.value = firstvalue;
        }else{
            secondvalue += value;
            display.value = secondvalue;
        }
    }
    if(value === "/" || value === "-" || value
        === "*" || value === "+"){
            operator = value;
        }
    if(value === "="){
        let result;
        if(operator === "+"){
            result = Number(firstvalue) + Number(secondvalue);
        }else if(operator === "*"){
            result = Number(firstvalue) * Number(secondvalue);
        }else if(operator === "/"){
            result = Number(firstvalue)/ Number(secondvalue);
        }else if(operator === "-"){
            result = Number(firstvalue) - Number(secondvalue);
        
    }
    display.value = result;

    firstvalue = result.toString()

    secondvalue = "";

    operator = "";

}

}

