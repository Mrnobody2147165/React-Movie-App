
import './App.css';
import Home from './Pages/Home.jsx';
import {Routes,Route} from 'react-router-dom'
import Favourite from './Pages/Favourites.jsx'
import { MovieProvider } from './contexts/Movie_contexts.jsx';


function App() {

  return(
    <MovieProvider>
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/favourites' element={<Favourite/>}></Route>
    </Routes>
    </MovieProvider>
  );

}

export default App
