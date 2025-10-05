async function fetchAllData(urls) {
  try {
    // Send all requests in parallel
    const fetchPromises = urls.map(url => fetch(url));
    const responses = await Promise.all(fetchPromises);

    // Handle errors for each response
    responses.forEach((response, i) => {
      if (!response.ok) {
        throw new Error(`Failed on ${urls[i]}: ${response.statusText}`);
      }
    });

    // Convert all responses to JSON
    const dataPromises = responses.map(resp => resp.json());
    const results = await Promise.all(dataPromises);

    // Combine results however you'd like
    console.log('Results from all APIs:', results);
    return results;
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

// Example usage:
const urlArray = [
  'https://api.example.com/data1',
  'https://api.example.com/data2',
  'https://api.example.com/data3'
];
fetchAllData(urlArray);
