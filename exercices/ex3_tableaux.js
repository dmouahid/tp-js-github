// Exercice 3 — Tableaux
const notes = [12, 8, 15, 10, 7];

// 1. Calcul de la moyenne
let somme = 0;
for (let note of notes) {
	somme += note;
}
const moyenne = somme / notes.length;

// 2. Meilleure note
const meilleureNote = Math.max(...notes);

// 3. Nombre de notes >= 10
let nbAdmis = 0;
for (let note of notes) {
	if (note >= 10) nbAdmis++;
}

// Affichage du résumé
console.log("Résumé des notes :");
console.log("Moyenne :", moyenne);
console.log("Meilleure note :", meilleureNote);
console.log("Nombre de notes >= 10 :", nbAdmis);
