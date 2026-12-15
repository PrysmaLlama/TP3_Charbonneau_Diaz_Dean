// David Diaz
import { Link } from 'react-router';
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
        x: 200,
        opacity: 100,
        duration: 2,
    });
}, [infoContainer])



// Code HTML avec props
    return (
        <div ref={infoContainer}>
        <div className="boxInfo" ref={infoBox}>
            {props.image && <img className="infoImage" src="public/quasar.png" alt= 'quasar' />}
            <div className="spaceInfo">
                 <h2><Link to="/acceuil">{props.title}</Link></h2>
                 <p>{props.description}</p>
            </div>
           
        </div>
        </div>
    )
}