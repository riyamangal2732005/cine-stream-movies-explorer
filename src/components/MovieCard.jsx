import "../styles/movie.css";

const MovieCard = ({ movie }) => {

        if (!movie) return null;

        const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

        return (
            <div className="movie-card">

                <img src={imageUrl} alt={movie.title} />
                <h3>{movie.title}</h3>
                <p>Release : {movie.release_date}</p>

                <p>⭐ {movie.vote_average}</p>
            </div>
        );
};

export default MovieCard;
