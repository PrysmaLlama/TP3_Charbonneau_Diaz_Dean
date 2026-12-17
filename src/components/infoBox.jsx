// David Diaz
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { use, useRef } from 'react';
gsap.registerPlugin(useGSAP);


export default function InfoBox( props ) {


// Animation GSAP    
const infoContainer = useRef();
const infoBox = useRef();

useGSAP(() => {
    gsap.to(infoBox.current, {
        x: 0,
        opacity: 100,
        duration: 2,
    });
}, [infoContainer])



// Code HTML avec props pour la boite d'information de chaque astres
    return (
        <div ref={infoContainer}>
        <div className="boxInfo" ref={infoBox}>
            <img className='infoImage' src={props.image} alt="Astres" />
            <div className="spaceInfo">
                 <h2>{props.title}</h2>
                 <p>{props.description}</p>
            </div>
           
        </div>
        </div>
    )
}