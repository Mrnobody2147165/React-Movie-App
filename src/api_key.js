const API_Key = '16e30fe9384fd2ad701cc0cb7e44d63e';
const Base_url = 'https://api.themoviedb.org/3';

export const getPopularMovies = async (error) => {
    const response = await fetch(`${Base_url}/movie/popular?api_key=${API_Key}`);
    const data = await response.json();
    return data.results;
}

export const searchMovies = async (query) => {
    const response = await fetch(`${Base_url}/search/movie?api_key=${API_Key}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
}