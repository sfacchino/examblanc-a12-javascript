function doublons(tab) {
	let result = [];

	for (let i = 0; i < tab.length; i++) {
		result.push(tab[i] * 2);
	}
	{
		return result;
	}
}

console.log(doublons([1, 2, 3]));
