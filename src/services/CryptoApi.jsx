const url = 'https://coinranking1.p.rapidapi.com/stats?referenceCurrencyUuid=yhjMzLPhuIDl';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '591913b05fmsh69bd793a0ba6d91p17553ejsn895a36bb8fcf',
		'x-rapidapi-host': 'coinranking1.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}