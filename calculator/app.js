let display = document.getElementById("src-box")
let add = document.getElementById("addition")
let sub = document.getElementById("subtraction")
let mul = document.getElementById("multiplication")
let divd = document.getElementById("divide")
let seven = document.getElementById("seven")
let eight = document.getElementById("eight")
let nine = document.getElementById("nine")
let four = document.getElementById("four")
let five = document.getElementById("five")
let six = document.getElementById("six")
let one = document.getElementById("one")
let two = document.getElementById("two")
let three = document.getElementById("three")
let zero = document.getElementById("zero")
let dot = document.getElementById("dot")
let cut = document.getElementById("cut")
let equals = document.getElementById("equalsto")

let val1;
let val2;
let operationToPerform = '';

let updateDisplay = (num) => {
    let a = display.value;
    a = a + num;
    display.value = a;
}

one.onclick = () => {
    updateDisplay('1');
}
two.onclick = () => {
    updateDisplay('2');
}
three.onclick = () => {
    updateDisplay('3');
}
four.onclick = () => {
    updateDisplay('4');
}
five.onclick = () => {
    updateDisplay('5');
}
six.onclick = () => {
    updateDisplay('6');
}
seven.onclick = () => {
    updateDisplay('7');
}
eight.onclick = () => {
    updateDisplay('8');
}
nine.onclick = () => {
    updateDisplay('9');
}
zero.onclick = () => {
    updateDisplay('0');
}
dot.onclick = () => {
    updateDisplay('.');
}

equals.onclick = () =>{
    val2 = display.value;
    switch(operationToPerform){
        case('+'):
        display.value = parseInt(val1) + parseInt(val2);
        case('-'):
        display.value = parseInt(val1)-parseInt(val2);
        case('x'):
        display.value = parseInt(val1)*parseInt(val2);
        case('/'):
        display.value = parseInt(val1)/parseInt(val2);
    }
}

add.addEventListener("click", function () {
    val1 = display.value;
    display.value = '';
    operationToPerform = '+';
})

sub.addEventListener("click", function(){
    val1 = display.value;
    display.value = '';
    operationToPerform = '-';
})

mul.addEventListener("click", function(){
    val1 = display.value;
    display.value = '';
    operationToPerform = 'x';
})

divd.addEventListener("click", function(){
    val1 = display.value;
    display.value = '';
    operationToPerform = '/';
})
