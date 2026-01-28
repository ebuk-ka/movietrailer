import { Route, Routes, useParams } from 'react-router-dom';
import './index.css';
import Favourite from './pages/Favourite';
import Home from './pages/Home';
import NavBar from './components/NavBar';
import MovieDetails from "./pages/MovieDetails";

// Wrapper to pass movieId from URL
function MovieDetailsWrapper() {
  const { id } = useParams();
  return <MovieDetails movieId={id} />;
}

function App() {
  return (
    <div className='bg-black min-h-screen'>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/favourites" element={<Favourite/>}/>
        <Route path="/movie/:id" element={<MovieDetailsWrapper />} />
      </Routes>
    </div>
  )
}

export default App;
