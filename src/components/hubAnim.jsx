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
    })
}, [astreContainer])


    return(
        <div className='astreContainer' ref={astreContainer}>
            <img className='asteroid' ref={asteroid} src="./asteroide.png" alt="Image d'astéroide" />
            <img className='planet' ref={planet} src="./planet.png" alt="Image de planète bleue" />



        </div>
    )
    






}