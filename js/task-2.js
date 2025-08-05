function gformatMessage(message, maxLength) {
	if (message.length <= maxLength) {
		return message;
	}
	return message.slice(0, maxLength) + '...';
}

console.log(gformatMessage("Curabitur ligula sapien", 16)); // "Curabitur ligula..."
console.log(gformatMessage("Curabitur ligula sapien", 23)); // "Curabitur ligula sapien"
console.log(gformatMessage("Vestibulum facilisis purus nec", 20)); // "Vestibulum facilisis..."
console.log(gformatMessage("Vestibulum facilisis purus nec", 30)); // "Vestibulum facilisis purus nec"
console.log(gformatMessage("Nunc sed turpis a felis in nunc fringilla", 15)); // "Nunc sed turpis..."
console.log(gformatMessage("Nunc sed turpis a felis in nunc fringilla", 41)); // "Nunc sed turpis a felis in nunc fringilla"
