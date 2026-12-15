//samy

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);

export default function Star( props ) {
      const styles = {
        position: "absolute",
        left: "50%",
        top: "50%",
        translate: "-50% -50%",
        scale: props.size * 0.125
    }

    
const Étoile = useRef();
const containerétoile = useRef();
    
    
    
            
       useGSAP(() => {
        gsap.to(Étoile, {
    scale: 1.2,
    boxShadow: "0px 0px 65px #ffae00",
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}, [containerétoile])






return (


          <div ref={containerétoile}>
       <div className="Étoile" style={styles} ref={Étoile}>
    <div className="couche1"></div>
    <div className="couche2"></div>
    <div className="couche"></div>
    <div className="noyau"></div>
     </div>
    </div>
    )
}
