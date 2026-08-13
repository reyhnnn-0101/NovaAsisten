const button = document.getElementById("togglebutton");
const status = document.getElementById("LAMPU");

let isOn = false;

button.addEventListener("click", function() {
if (isOn === false) {
    // lampu nyala
    status.textContent = "LAMPU: NYALA";
    button.textContent = "MATIIN";
    
    button.classList.remove("mati");
    button.classList.add("nyala");
    
    isOn = true ;
    
    } else {
    // lampu off
    status.textContent = "LAMPU : MATI";
    button.textContent = "NYALAIN" ;
    button.classList.remove("nyala");
    button.classList.add("mati");
    
    isOn = false;
    }
});