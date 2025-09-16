function takeValue(x) {
    document.getElementById('input').value += x;
}

function vymazani(y) {
    document.getElementById('input').value = y;
}

function vypocitani() {
    var vypocet = eval(document.getElementById('input').value);
    document.getElementById('input').value = vypocet;
}
