// David Diaz

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { use, useRef } from 'react';
gsap.registerPlugin(useGSAP);


export default function CosmosHub() {


// Animation des astres avec GSAP
const astreContainer = useRef();

const asteroid = useRef();
const planet = useRef();
const galaxy = useRef();

useGSAP(() => {

    // Animation de l'astéroide
    gsap.to(asteroid.current, {
        x: -500,
        y: 250,
        rotateZ: 250,
        duration: 3,

        repeat: -1,
        repeatDelay: 2,
        ease: 'power1.inOut',
    });

    // Animation de la planète
    gsap.to(planet.current, {
        rotateZ: 10,
        duration: 10,

        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
    });
  
    // Animation de la galaxy
    gsap.to(galaxy.current, {
/* J'ai eu de la difficulté sur comment faire tourner la rotationZ avec GSAP, j'ai donc demandé à l'IA comment régler le problème */
        '--angle': '360deg',

        duration: 8,
        repeat: -1,
        repeatDelay: -1,
        ease: 'sine.inOut',
    })
}, [astreContainer])


    return(
        <div className='astreContainer' ref={astreContainer}>
            <img className='asteroid' ref={asteroid} src="./asteroide.png" alt="Image d'astéroide" />
            <img className='planet' ref={planet} src="./planet.png" alt="Image de planète bleue" />
            <img className='galaxy' ref={galaxy} src="./galaxy.png" alt="Image d'une galaxie" />



        </div>
    )
    






}