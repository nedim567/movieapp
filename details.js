const movies = [

  {
    title:"Black Widow",
    type:"Movie",
    rating:"8.5",
    image:"https://image.tmdb.org/t/p/w500/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg",
    description:"Natasha Romanoff confronts dangerous enemies connected to her mysterious past."
  },

  {
    title:"Shang Chi",
    type:"Movie",
    rating:"7.9",
    image:"https://image.tmdb.org/t/p/w500/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg",
    description:"Shang-Chi faces the powerful Ten Rings organization and his hidden past."
  },

  {
    title:"Loki",
    type:"TV Show",
    rating:"8.4",
    image:"https://image.tmdb.org/t/p/w500/voHUmluYmKyleFkTu3lOXQG702u.jpg",
    description:"Loki travels through time and reality after stealing the Tesseract."
  },

  {
    title:"How I Met Your Mother",
    type:"TV Show",
    rating:"8.3",
    image:"https://m.media-amazon.com/images/M/MV5BZGQ4M2Q0YjEtN2E0Ny00NjA2LWFjYzAtY2M0YjVlMjQ4YjY5XkEyXkFqcGdeQXVyNjUxMjc1OTM@._V1_.jpg",
    description:"Ted Mosby tells his children the long story of how he met their mother."
  },

  {
    title:"Money Heist",
    type:"TV Show",
    rating:"8.3",
    image:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    description:"A criminal mastermind organizes the biggest robbery in history."
  },

  {
    title:"Friends",
    type:"TV Show",
    rating:"8.8",
    image:"https://image.tmdb.org/t/p/w500/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg",
    description:"Six friends navigate life, love and comedy in New York City."
  },

  {
    title:"The Big Bang Theory",
    type:"TV Show",
    rating:"8.1",
    image:"https://image.tmdb.org/t/p/w500/ooBGRQBdbGzBxAVfExiO8r7kloA.jpg",
    description:"Two brilliant physicists struggle with social life and relationships."
  },

  {
    title:"Two and a Half Men",
    type:"TV Show",
    rating:"7.0",
    image:"https://m.media-amazon.com/images/M/MV5BMjExMzY4Nzk4NF5BMl5BanBnXkFtZTcwMjA5OTQwNw@@._V1_.jpg",
    description:"A carefree bachelor’s life changes when his brother moves in."
  }
];

const params = new URLSearchParams(window.location.search);

const title = params.get("title");

const movie = movies.find(
  m => m.title === title
);

document.getElementById("movieTitle").innerText =
  movie.title;

document.getElementById("movieType").innerText =
  movie.type;

document.getElementById("movieRating").innerText =
  `⭐ ${movie.rating}`;

document.getElementById("movieDescription").innerText =
  movie.description;

document.getElementById("movieImage").src =
  movie.image;