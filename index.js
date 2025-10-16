let counterEl = document.querySelector("#counter-el");
let showEl = document.querySelector("#show-el");
let counter = 0;

function increment(){
    counter += 1;
    counterEl.innerText = counter; 
}

function save() {
    showEl.innerHTML += ` ${counter} -`;
    counter = 0;
    counterEl.innerText = counter; 
    // Previous entries: 4-
    // Previous entries: 4-2-
    //previous entries: 4-2-6-
}