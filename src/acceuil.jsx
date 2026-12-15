// David Diaz
import { Link } from 'react-router';
import './App.css'
import CosmosHub from './components/hubAnim';

export default function Acceuil() {



// Page d'acceuil
   return(
    <body id='bodyHub'>
        <CosmosHub />
        <div className='backgroubdContainer'>
            <img className='backgroundAcceuil' src="./space.jpg" alt="Fond de l'espace" />
        </div>
        <main>
        <div className='flexAcceuil'>
            <h1 className='mainTitle'>Cosmos <br /> Gourmand</h1>
            <Link to='/'><button className='jouer'>Jouer</button></Link>
            <h4 className='slogan'>Dévore. Grandis. Évolue.</h4>
        </div>
    </main>
    </body>
    
   )
} 