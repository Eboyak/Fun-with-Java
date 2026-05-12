function makeBigger() {
	let textBox = document.getElementById("textInput");
	textBox.style.fontSize = "24pt";
}

function makeFancy() {
	let textBox = document.getElementById("textInput");

	textBox.style.fontWeight = "bold";
	textBox.style.color = "blue";
	textBox.style.textDecoration = "underline";
}

function makeBoring() {
	let textBox = document.getElementById("textInput");

	textBox.style.fontWeight = "normal";
	textBox.style.color = "black";
	textBox.style.textDecoration = "none";
}

function mooText() {
	let textBox = document.getElementById("textInput");
	let text = textBox.value;

	text = text.toUpperCase();

	let sentences = text.split(".");
	for (let i = 0; i < sentences.length - 1; i++) {
		sentences[i] = sentences[i] + "-Moo";
	}

	textBox.value = sentences.join(".");
}