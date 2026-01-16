

function funfact() {
	var confirmPopup = confirm("Want a fun fact?");
	if (confirmPopup) {
		let facts = [
		"time signatures can be any combinations of numbers. You can divide time any way you want!",
		"quarter notes usually are worth one count, but certain time signatures can change this!",
		"you can add any amount of f's and p's to piano and forte! usually this is just done to get the general point of super duper quiet or super duper loud across.",
		"music is in everything!",
		"theres many other types of keys than just minor or major!",
		"piano reads both clefs at the same exact time!",
		"if you want, you can write anything as a page marker!",
		"no fact this time. sorryyyy :3",
		"the creator of this website plays trombone!"
		];
		let randomIndex = Math.floor(Math.random() * facts.length);
		let randomFact = facts[randomIndex];
		window.alert(randomFact);
    } else {
}
}