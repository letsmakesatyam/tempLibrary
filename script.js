const API_BASE = 'https://library-backend-3ka8.onrender.com/';

// --- Add Movie ---
document.getElementById('addMovieBtn').onclick = async () => {
  const directorId = document.getElementById('directorId').value;
  const movieName = document.getElementById('movieName').value;
  const leadActor = document.getElementById('leadActor').value;

  if (!directorId || !movieName || !leadActor) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/movies/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ directorId, movieName, leadActor })
    });

    const msg = await res.text();
    document.getElementById('addMovieMsg').textContent = msg;

    // Refresh movies list
    fetchMovies();
  } catch (err) {
    console.error(err);
    document.getElementById('addMovieMsg').textContent = 'Error adding movie';
  }
};

// --- Fetch All Movies ---
const fetchMovies = async () => {
  try {
    const res = await fetch(`${API_BASE}/movies/`);
    const movies = await res.json();

    const moviesList = document.getElementById('moviesList');
    moviesList.innerHTML = '';

    movies.forEach(movie => {
      const li = document.createElement('li');
      li.textContent = `${movie.movieName} (ID: ${movie.movieId})`;
      moviesList.appendChild(li);
    });
  } catch (err) {
    console.error(err);
  }
};

// --- Fetch All Directors ---
const fetchDirectors = async () => {
  try {
    const res = await fetch(`${API_BASE}/directors/`);
    const directors = await res.json();

    const directorsList = document.getElementById('directorsList');
    directorsList.innerHTML = '';

    directors.forEach(director => {
      const li = document.createElement('li');
      li.textContent = `${director.directorName} (ID: ${director.directorId})`;
      directorsList.appendChild(li);
    });
  } catch (err) {
    console.error(err);
  }
};

// Initial fetch
fetchMovies();
fetchDirectors();
