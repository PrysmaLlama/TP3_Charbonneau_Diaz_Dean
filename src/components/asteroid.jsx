
//samy
//animation de l'Ateroid
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);


export default function Asteroid(props) {

    const comet = useRef();
    const containerasteroid = useRef();

    useGSAP(() => {
        gsap.to(comet.current, {
            rotation: -360,
            duration: 2,
            repeat: -1,
            
            y: 10,
            yoyo: true,
            ease: "none",

        });
    }, [containerasteroid])
//composant de l'Ateroid
    return (
        <div ref={containerasteroid}>
            <div className="comet" ref={comet}></div>
        </div>
    )
}