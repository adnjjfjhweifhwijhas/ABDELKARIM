// Small, safe parallax effect — only runs if elements exist
document.addEventListener('DOMContentLoaded', () => {
	const stars = document.getElementById('stars');
	const moon = document.getElementById('moon');
	const boat = document.getElementById('boat');

	// Guard: if no elements, exit quietly
	if (!stars && !moon && !boat) return;

	window.addEventListener('mousemove', (e) => {
		const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
		const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

		if (stars) stars.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
		if (moon) moon.style.transform = `translate(${x * 6}px, ${y * 6}px)`;
		if (boat) boat.style.transform = `translate(${x * 3}px, ${y * 3}px)`;
	});
});