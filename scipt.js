const movies = {
    love: [
        { title: "Forever Us", poster: "images/love1.jpg", trailer: "trailers/love1.mp4" },
        { title: "Midnight Hearts", poster: "images/love2.jpg", trailer: "trailers/love2.mp4" }
    ],
    action: [
        { title: "Fast Strike", poster: "images/action1.jpg", trailer: "trailers/action1.mp4" },
        { title: "Last Warrior", poster: "images/action2.jpg", trailer: "trailers/action2.mp4" }
    ],
    heist: [
        { title: "Money Plan", poster: "images/heist1.jpg", trailer: "trailers/heist1.mp4" },
        { title: "Vault Break", poster: "images/heist2.jpg", trailer: "trailers/heist2.mp4" }
    ],
    comedy: [
        { title: "Laugh Riot", poster: "images/comedy1.jpg", trailer: "trailers/comedy1.mp4" },
        { title: "Crazy Roommates", poster: "images/comedy2.jpg", trailer: "trailers/comedy2.mp4" }
    ]
};

function showCategory(category) {
    const movieList = document.getElementById("movieList");
    const title = document.getElementById("categoryTitle");
    movieList.innerHTML = "";

    title.innerText = category.toUpperCase() + " Movies";

    movies[category].forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <button onclick="playTrailer('${movie.trailer}')">▶ Watch Trailer</button>
        `;

        movieList.appendChild(card);
    });
}

function playTrailer(trailer) {
    const video = document.getElementById("trailerVideo");
    video.src = trailer;
    video.play();
}