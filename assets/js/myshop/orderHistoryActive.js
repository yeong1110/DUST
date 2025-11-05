const historyActive = () => {
	const urlParams = new URLSearchParams(window.location.search);
	const term = urlParams.get('term');
	const termMapping = {
			now: '00',
			search: '07',
			month: '30',
			three: '90',
			six: '180',
	};

	if (!termMapping.hasOwnProperty(term)) return;

	document.querySelectorAll('a[days]').forEach(link => {
			if (link.getAttribute('days') === termMapping[term]) {
					link.parentNode.classList.add('active');
			}
	});
};