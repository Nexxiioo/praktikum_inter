function absenden() {
    const eingabe = document.getElementById("numberInput").value; // Integer Variabel
    const ausgabe = document.getElementById("Zahlen");

    // Prüfen, ob die Eingabe eine gültige Zahl ist
    if (eingabe < 1) {
        ausgabe.textContent = "Bitte eine gültige positive Zahl eingeben.";
    }

    let counter = 1;
    while (counter <= eingabe) {
        let p = document.createElement('p');
        p.textContent = counter;
        ausgabe.appendChild(p);
        counter++;
    }
}

function myFunktion() {
            const age = document.getElementById("ageInput").value; // Integer Variabel
            const output = document.getElementById("greeting");
            if (age > 0 && age < 116) {
                if (age < 18) {
                    output.textContent = "Sie sind minderjährig.";
                } else {
                    output.textContent = "Sie sind volljährig.";
                }
            } else
                output.textContent = "Bitte geben sie ein Legitimes Alter ein";
            }
        

function forschleife() {
    const eingabe = document.getElementById("numberInput").value
    const ausgabe = document.getElementById("Zahlen")

    if (eingabe < 1) {
        ausgabe.textContent = "Bitte eine gültige positive Zahl eingeben.";
    }

    for (let counter = 1; counter <= eingabe; counter++) {
        let p = document.createElement('p');
          p.textContent = counter;
           ausgabe.appendChild(p);
        
      }
}