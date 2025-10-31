

const Fetch = async () => {
    const response = await fetch('http://localhost:8080/v1/news');
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const result = await response.json();
    return Array.isArray(result) ? result : [result];
};

export default Fetch;