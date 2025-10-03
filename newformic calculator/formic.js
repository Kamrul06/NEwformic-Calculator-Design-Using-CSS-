const display = document.getElementById('result');
 
const buttons = document.querySelectorAll('.buttons-grid .btn');
let currentExpression = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent.trim();

        if (button.classList.contains('clear-btn')) {
           
            currentExpression = '';
            display.value = '';
        } else if (button.classList.contains('equal-btn')) {
           
            try {
                 
                let expressionToEvaluate = currentExpression.replace(/%/g, '/100');
                const result = eval(expressionToEvaluate);

                if (result === Infinity || isNaN(result)) {
                    throw new Error("Invalid calculation");
                }

                display.value = result;
                currentExpression = result.toString();
            } catch (e) {
                display.value = 'Error';
                currentExpression = '';
            }
        } else if (button.classList.contains('operator-btn')) {
             
            if (buttonText === '+/-') {
                
                let lastNumberMatch = currentExpression.match(/(-?\d+\.?\d*)$/);
                if (lastNumberMatch) {
                    let lastNumber = lastNumberMatch[0];
                    let toggledNumber = (parseFloat(lastNumber) * -1).toString();
                    currentExpression = currentExpression.replace(/(-?\d+\.?\d*)$/, toggledNumber);
                    display.value = currentExpression;
                }
            } else {
                 
                if (/[\+\-\*\/]$/.test(currentExpression)) {
                    currentExpression = currentExpression.slice(0, -1);
                }
                currentExpression += buttonText;
                display.value = currentExpression;
            }
        } else {
            
            currentExpression += buttonText;
            display.value = currentExpression;
        }
    });
});

 