// David Diaz

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { use, useRef } from 'react';
gsap.registerPlugin(useGSAP);


export default function CosmosHub() {

    return(
        <div className='astreContainer'>
            <img className='asteroid' src="./asteroide.png" alt="Image d'astéroide" />
            <img className='planet' src="./planet.png" alt="Image de planète bleue" />



        </div>
    )
    






}