import { supabase } from './client';

const TMDB_CONFIG = {
  BASE_URL: `https://api.themoviedb.org/3`,
  // Use your 'API Read Access Token' (the long one) for Bearer auth
  TOKEN: process.env.EXPO_PUBLIC_MOVIE_API_KEY, 
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
  }
};

export async function getMovies(query) {  
  const endpoint = !query 
    ? `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`
    : `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`;
  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: TMDB_CONFIG.headers
    });
    if (!response.ok) {
      // This helps you catch 401 (Auth errors) or 404s
      const errorData = await response.json();
      console.error("TMDB Error:", errorData);
      throw new Error(`TMDB API Error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.results; 
  } catch (error) {
    console.error("Fetch failed:", error);
    throw new Error('An error occurred while fetching movies');
  }
}

export async function getMovie(id){
  console.log('called adfhodafuhdafhuiodahufio')
  console.log(id)
  const endpoint=`${TMDB_CONFIG.BASE_URL}/movie/${id}`
  try {
    const res =await fetch(endpoint,{
      method:"GET",
      headers:TMDB_CONFIG.headers
    })
    // if(!res.ok){
      //   const errorData = await res.json();
      //   console.error("TMDB Error:", errorData);
      //   throw new Error(`TMDB API Error: ${res.status}`);
      // }
      const data=await res.json()

    // console.log(data)
    return data
  } catch (error) {
    console.error(error.message)
    throw new Error('an error occured while fetching movie')
  }
}


export const handleSearch = async (movie,term) => {
  console.log(movie)
  const { error } = await supabase.rpc('increment_search', { 
    m_term: term, // Using ID as the unique term is safer than title
    m_title: movie.title,
    m_id:movie.id,
    m_poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
  });

  if (error) console.error("Error:", error.message);
};

export const getTrendingMovies = async () => {
  const { data, error } = await supabase.rpc('get_top_six_movies');

  if (error) {
    console.error("Error fetching top movies:", error.message);
    return [];
  }
  
  return data; // Returns an array of 6 objects with term, title, posterUrl, and count
};