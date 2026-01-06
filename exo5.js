function compterVoyelles(chaine) {
	let count = 0;
  let voyelles = "aeiouy";

  for (let i = 0; i < chaine.length; i++) {
    if (voyelles.includes(chaine[i])) {
      count++;
    }
  }

  return count;
}

console.log(compterVoyelles("bonjour")); 