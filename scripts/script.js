let kilometers = prompt("Quanti kilometri vuoi percorrere? ");
let eta = prompt("Quanti anni hai? ");



// Tariffa base
let prezzoTotale = kilometers * 0.21;

//Tariffa scontata per minorenni

if (eta < 18) {
 costoMinorenni = prezzoTotale - (prezzoTotale / 100 * 20);
 costoMinorenni2Dec = costoMinorenni.toFixed(2);
 console.log(costoMinorenni2Dec)
}

//Tariffa scontata per anziani

else if (eta > 65) {
    costoAnziani = prezzoTotale - (prezzoTotale / 100 * 40);
    costoAnziani2Dec = costoAnziani.toFixed(2);
    console.log(costoAnziani2Dec)
}

//Tariffa base

else {
    costoTotale2Dec = costoMinorenni.toFixed(2);
    console.log(costoTotale2Dec)
}
