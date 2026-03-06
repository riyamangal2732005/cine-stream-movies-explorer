import MovieCard from "./MovieCard";

const MovieGrid = ({ movies }) => {
    if (!movies) return null;
    return (
        <div className="movie-grid">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie}/>
            ))}
        </div>
    );
};

export default MovieGrid;