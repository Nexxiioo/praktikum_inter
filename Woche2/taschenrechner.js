document.getElementById("rechnerForm");
  const zahl1 = parseFloat(document.getElementById("zahl_1").value);
  const zahl2 = parseFloat(document.getElementById("zahl_2").value);
  const operatorInput = document.querySelector('input[name="operator"]:checked');
  
  if (!operatorInput) {
    alert("Bitte einen Operator auswählen.");
    return;
  }

  const operator = operatorInput.value;
  let ergebnis;

  switch(operator) {
    case "+":
      ergebnis = zahl1 + zahl2;
      break;
    case "-":
      ergebnis = zahl1 - zahl2;
      break;
    case "x":
      ergebnis = zahl1 * zahl2;
      break;
    case ":":
      if (zahl2 === 0) {
        alert("Division durch 0 nicht erlaubt!");
        return;
      }
      ergebnis = zahl1 / zahl2;
      break;
    default:
      alert("Ungültiger Operator.");
      return;
  }

  const ausgabe = document.getElementById("ausgabe");
  ausgabe.innerHTML = `<h3>Ergebnis: ${ergebnis}</h3>`;
});
