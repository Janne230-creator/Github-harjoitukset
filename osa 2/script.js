let etunimi, ika, kaupunki;
etunimi = "Aino";
ika = 21;
kaupunki = "Oulu";
 
console.log("Olen " + etunimi + ", " + ika + " vuotta, " + kaupunki + "sta.");
 
// Tuotteiden hinnat
let tuote1 = 10.00;
let tuote2 = 1.20;
let tuote3 = 1.20;
console.log((tuote1 + tuote2 + tuote3).toFixed(2));
 
// typeof
console.log(typeof "Hei");
console.log(typeof 42);
console.log(typeof true);
 
// Laskutoimitukset
let a = 10;
let b = 3;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);
 
console.log(Number("42") + 1);
console.log("5" + 3);
console.log("5" - 3);
document.body.innerHTML += `<p>Olen ${etunimi}, ${ika} vuotta, ${kaupunki}sta.</p>`;
document.body.innerHTML += `<p>Tuotteiden summa: ${(tuote1 + tuote2 + tuote3).toFixed(2)} €</p>`;