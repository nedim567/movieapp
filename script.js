const movies = [
  {
    id:1,
    title:"Black Widow",
    type:"movie",
    rating:"8.5",
    image:"https://image.tmdb.org/t/p/w500/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg"
  },

  {
    id:2,
    title:"Shang Chi",
    type:"movie",
    rating:"7.9",
    image:"https://image.tmdb.org/t/p/w500/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg"
  },

  {
    id:3,
    title:"Loki",
    type:"tv",
    rating:"8.4",
    image:"https://image.tmdb.org/t/p/w500/voHUmluYmKyleFkTu3lOXQG702u.jpg"
  },

  {
    id:4,
    title:"How I Met Your Mother",
    type:"tv",
    rating:"8.3",
    image:"https://m.media-amazon.com/images/M/MV5BZGQ4M2Q0YjEtN2E0Ny00NjA2LWFjYzAtY2M0YjVlMjQ4YjY5XkEyXkFqcGdeQXVyNjUxMjc1OTM@._V1_.jpg"
  },

  {
    id:5,
    title:"Money Heist",
    type:"tv",
    rating:"8.3",
    image:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg"
  },

  {
    id:6,
    title:"Friends",
    type:"tv",
    rating:"8.8",
    image:"https://image.tmdb.org/t/p/w500/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg"
  },

  {
    id:7,
    title:"The Big Bang Theory",
    type:"tv",
    rating:"8.1",
    image:"https://image.tmdb.org/t/p/w500/ooBGRQBdbGzBxAVfExiO8r7kloA.jpg"
  },

  {
    id:8,
    title:"Two and a Half Men",
    type:"tv",
    rating:"7.0",
    image:"https://m.media-amazon.com/images/M/MV5BMjExMzY4Nzk4NF5BMl5BanBnXkFtZTcwMjA5OTQwNw@@._V1_.jpg"
  }
];

const grid = document.getElementById("moviesGrid");
const searchInput = document.getElementById("searchInput");
const buttons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

function renderMovies(){

  grid.innerHTML = "";

  const value = searchInput.value.toLowerCase();

  const filtered = movies.filter(movie => {

    const matchesSearch =
      movie.title.toLowerCase().includes(value);

    const matchesFilter =
      currentFilter === "all" ||
      movie.type === currentFilter;

    return matchesSearch && matchesFilter;
  });

  filtered.forEach(movie => {

    const card = document.createElement("a");

    card.classList.add("movie-card");

    card.href =
      `details.html?title=${encodeURIComponent(movie.title)}`;

    card.innerHTML = `
      <div class="poster-wrapper">

        <div class="rating">
          ⭐ ${movie.rating}
        </div>

        <img src="${movie.image}" alt="${movie.title}">

      </div>

      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>${movie.type === "movie" ? "Movie" : "TV Show"}</p>
      </div>
    `;

    grid.appendChild(card);
  });
}

buttons.forEach(btn => {

  btn.addEventListener("click", () => {

    buttons.forEach(b =>
      b.classList.remove("active")
    );

    btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    renderMovies();
  });
});

searchInput.addEventListener("input", renderMovies);

renderMovies();