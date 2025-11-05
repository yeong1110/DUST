document.addEventListener("DOMContentLoaded", () => {
	const chkInfo =
		document.querySelector(".fr-view-mall-info").childElementCount;
	if (chkInfo >= 3 || chkInfo === 0) {
		document.querySelector(".sh12-brand-noinfo").remove();
	}
});