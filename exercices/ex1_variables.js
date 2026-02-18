// Exercice 1 — Variables & fonctions
function infosEtudiant(nom, note) {
	if (note >= 10) {
		return nom + ' : ' + note + '/20 → Admis';
	} else {
		return nom + ' : ' + note + '/20 → Ajourné';
	}
}

// Exemple d'utilisation
console.log(infosEtudiant("Hiba", 14)); // Hiba : 14/20 → Admis
