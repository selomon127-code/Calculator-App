const display = document.querySelector(".display h1");
const buttons = document.querySelectorAll(".btn");
let expression = "";
let openParentheses = 0;


function factorial(n){
    if(n<0) return NaN;
    if(n===0 || n===1) return 1;
    let res=1;
    for(let i=2;i<=n;i++) res*=i;
    return res;
}


function updateDisplay(){
    display.textContent = expression || "0";
    if(expression.length > 12){
        display.style.fontSize = "1.5rem";
    } else if(expression.length > 20){
        display.style.fontSize = "1.2rem";
    } else{
        display.style.fontSize = "2rem";
    }
}


function isOperator(char){
    return ["+", "-", "*", "/", "%", "^", "mod"].includes(char);
}


function autoCloseParentheses(expr){
    return expr + ")".repeat(openParentheses);
}


buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent.trim();

    
        if(value === "AC"){
            expression="";
            openParentheses=0;
            updateDisplay();
            return;
        }

        if(value === "⌫"){
            const lastChar = expression.slice(-1);
            if(lastChar==="(") openParentheses--;
            if(lastChar===")") openParentheses++;
            expression = expression.slice(0,-1);
            updateDisplay();
            return;
        }

        if(btn.classList.contains("paren")){
            if(openParentheses===0 || expression.slice(-1)==="(" || isOperator(expression.slice(-1))){
                expression+="(";
                openParentheses++;
            } else {
                expression+=")";
                openParentheses--;
            }
            updateDisplay();
            return;
        }

        if(value==="="){
            try{
                let calc = autoCloseParentheses(expression);

                calc = calc.replace(/π/g,"Math.PI").replace(/e/g,"Math.E");

                calc = calc.replace(/sin/g,"Math.sin").replace(/cos/g,"Math.cos")
                           .replace(/tan/g,"Math.tan").replace(/asin/g,"Math.asin")
                           .replace(/acos/g,"Math.acos").replace(/atan/g,"Math.atan")
                           .replace(/log/g,"Math.log10").replace(/ln/g,"Math.log");

                calc = calc.replace(/√(\d+(\.\d+)?)/g,"Math.sqrt($1)")
                           .replace(/x²/g,"**2")
                           .replace(/\^/g,"**")
                           .replace(/(\d+)!/g,"factorial($1)")
                           .replace(/mod/g,"%");

                expression = String(eval(calc));
                openParentheses = 0;
                updateDisplay();
            }catch{
                display.textContent = "Error";
            }
            return;
        }

        
        if(isOperator(value) && isOperator(expression.slice(-1))) return;

        expression += value;
        updateDisplay();
    });
});
