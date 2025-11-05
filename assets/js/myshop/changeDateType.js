const changeDateTypeAll = () => {
	const sh12DateAll = document.querySelectorAll(".sh12-date");

	if(!sh12DateAll) return;

	sh12DateAll.forEach(el => {
		const text = el.textContent;
		const changeText = text.split(' ');
		el.innerHTML = `${changeText[0]}<span>${changeText[1]}</span>`;
	})
}

document.addEventListener("DOMContentLoaded", () => {
	changeDateTypeAll();
})