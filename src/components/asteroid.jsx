
//samy
//animation de l'Ateroid
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);


export default function Asteroid(props) {
      const styles = {
        position: "absolute",
        left: "50%",
        top: "50%",
        translate: "0% 0%",
        scale: props.size * 0.125,
        zIndex: 1000
    }

    const comet = useRef();
    const containerasteroid = useRef();

    useGSAP(() => {
        gsap.fromTo(comet.current, { x: -200, rotation: 0 }, {
            rotation: -360,
            duration: 2,
            repeat: -1,
            
            x: 200,
            yoyo: true,
            ease: "none",

        });
    }, [containerasteroid])
//composant de l'Ateroid

    return (
        <div ref={containerasteroid}>
            <div className="comet" ref={comet} style={styles}></div>
        </div>
    )
}