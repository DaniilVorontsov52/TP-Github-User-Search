const moon = document.getElementById("moon");
const sun = document.getElementById("sun");
const dark = document.getElementById("dark");
const light = document.getElementById("light");
const back = document.getElementById("back");
const btn = document.getElementById("btn");
const white = document.querySelectorAll("white");
const back1 = document.querySelectorAll("back1");
const back2 = document.getElementById("back2");
const theme = document.getElementById("theme");
const inp = document.getElementById("inp");

theme.addEventListener("click", () => {});

async function Get() {
	const response = await fetch("https://api.github.com");
	return await response.json();
}

btn.addEventListener("click", () => {
	let allGit = [];

	async function loadAllGit() {
		const response = await fetch("https://api.github.com");
		allGit = await response.json();
		displayAllGit(allGit);
	}

	inp.addEventListener("input", (id) => {
		const query = inp.value.toLowerCase().trim();

		const filteredGit = allGit.filter((git) => {
			return git.name.toLowerCase().includes(query);
		});

		displayAllGit(filteredGit);
	});

	loadAllGit();
});
