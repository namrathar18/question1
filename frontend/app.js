const API_URL = "http://localhost:5000/movies";

async function fetchMovies() {
  const res = await fetch(API_URL);
  const movies = await res.json();
  const container = document.getElementById("movies");
  container.innerHTML = "";
  movies.forEach(m => {
    const card = document.createElement('div');
    card.className = "bg-gradient-to-br from-gray-50 via-white to-gray-200/80 shadow-2xl rounded-2xl p-6 flex flex-col gap-2 border border-gray-200 hover:scale-105 transition-transform duration-200 backdrop-blur-md";
    card.innerHTML = `
      <h2 class="text-2xl font-bold text-gray-800 mb-1">${m.title}</h2>
      <div class="flex flex-wrap gap-2 mb-2">
        <span class="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-semibold">Director: ${m.director}</span>
        <span class="bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-semibold">Genre: ${m.genre}</span>
        <span class="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs font-semibold">Year: ${m.release_year}</span>
        <span class="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-semibold">⭐ ${m.rating}</span>
      </div>
      <button class="bg-gradient-to-r from-purple-400 via-indigo-400 to-gray-700 text-white px-4 py-2 rounded-xl font-bold shadow hover:scale-105 transition-transform delete-btn mt-2" data-id="${m.id}">Delete</button>
    `;
    container.appendChild(card);
    card.querySelector('.delete-btn').onclick = () => deleteMovie(m.id);
  });
}

async function addMovie(e) {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const director = document.getElementById('director').value;
  const genre = document.getElementById('genre').value;
  const release_year = document.getElementById('release_year').value;
  const rating = document.getElementById('rating').value;
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, director, genre, release_year, rating })
  });
  e.target.reset();
  fetchMovies();
}

async function deleteMovie(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchMovies();
}

document.getElementById('add-movie-form').addEventListener('submit', addMovie);

fetchMovies();
