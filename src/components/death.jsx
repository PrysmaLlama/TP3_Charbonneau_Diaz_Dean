// David Diaz
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { use, useRef } from 'react';
gsap.registerPlugin(useGSAP);

export default function Mort () {

const deathContainer = useRef();
const deathScreen = useRef();

useGSAP(() => {
    gsap.from(deathScreen.current, {
        scale: 10,
        opacity: 0,
        duration: 3,
    
    });
}, [deathContainer]);


   return(
    <div ref={deathContainer}>
        <div className="deathScreen" ref={deathScreen}>
            <h1 className="textMort">Mort</h1>
        </div>
    </div>
   )








}