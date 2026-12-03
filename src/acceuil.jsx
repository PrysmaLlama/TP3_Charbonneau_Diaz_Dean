// David Diaz
import { Link } from 'react-router';
import './App.css'

export default function Acceuil() {




   return(
    <body>
        <div className='backgroubdContainer'>
            <img className='backgroundAcceuil' src="./space.jpg" alt="" />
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