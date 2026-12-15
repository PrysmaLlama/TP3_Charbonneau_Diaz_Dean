import { useEffect, useState, useRef, use } from 'react'
import './App.css'

import { Link } from 'react-router';
import World from './components/world';
import Asteroid from './components/asteroid';
import InfoBox from './components/infoBox';
import CanvasComp from './components/canvas';
import Mort from './components/death';
import Star from './components/star';
import Blackhole from "./components/blackhole";
export default function App() {

 


  return (
    <>  
      
      <div className='container'>
        <CanvasComp/>

        {/* // David Diaz */}

       {/* Icone pour lien vers page d'acceuil */}
      <Link to='/Acceuil'><img className='home' src="./home.png" alt="Maison avec planète" /></Link>

        <InfoBox image="./nebula.png" title= "Nébuleuse" description="Vaste nuage de gaz, de plasma et de poussières interstellaires dans l'espace. " />
        <InfoBox image="./asteroide.png" title= "Astéroïde" description="Petit corps céleste solide, composé de roches, de métaux et parfois de glaces, qui gravite autour du Soleil. " />
        <InfoBox image="./moon.png" title= "Lune" description="Astre rocheux qui sert de satellite naturel en orbite autour d'une planète, d'une planète naine ou d'un astéroïde" />
        <InfoBox image="./planet" title= "Planète" description="Corps céleste qui orbite autour d'une étoile, possède une masse suffisante pour adopter une forme quasi sphérique par équilibre hydrostatique et a nettoyé le voisinage de son orbite." />
        <InfoBox image="./etoile.png" title= "Étoile" description="Astre lumineux composé de plasma chaud qui produit sa propre énergie, sa chaleur et sa lumière par fusion nucléaire en son cœur." />
        <InfoBox image="./pulsar.png" title= "Pulsar" description="Étoile à neutrons très dense qui tourne rapidement sur elle-même et balaie l'espace d'un faisceau de rayonnement électromagnétique, à la manière d'un phare." />
        <InfoBox image="./galaxy.png" title= "Galaxie" description="Une galaxie est une immense structure cosmique regroupant des étoiles, des systèmes planétaires, du gaz, de la poussière interstellaire et de la matière noire, maintenus ensemble par la gravitation." />
        <InfoBox image ="./blackhole.png" title= "Trou noir" description="Région de l'espace dont le champ gravitationnel est si intense que rien ne peut s'en échapper, pas même la lumière." />
        <InfoBox image="./quasar.png" title= "Quasar" description="Noyau actif de galaxie extrêmement lumineux, alimenté par un trou noir supermassif entouré d'un disque de matière en rotation." />
        {/* <Asteroid/>
        <World/>
        <Star/> */}
        
         <Blackhole/>
        </div>
    </>
  )

}