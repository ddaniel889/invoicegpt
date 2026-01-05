// Builds a Google Maps search URL from partial address data and opens it in a new tab
// Usage: openGoogleMaps({ address, population, province, zipCode, country })
export function openGoogleMaps(partialAddress = {}) {
	const {
		address,
		population,
		province,
		zipCode,
		country,
	} = partialAddress || {};

	const parts = [address, population, province, zipCode, country]
		.filter(Boolean)
		.map((value) => String(value).trim())
		.filter((value) => value.length > 0);

	if (parts.length === 0) return;

	const query = parts.join(", ");
	const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

	if (typeof window !== "undefined" && window.open) {
		window.open(url, "_blank", "noopener,noreferrer");
	}
}

export default openGoogleMaps;


