//samy

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);

export default function world(props) {
      const styles = {
        position: "absolute",
        left: "50%",
        top: "50%",
        translate: "-50% -50%",
        scale: props.size * 0.125
    }


  const Planet = useRef();
  const containerworld = useRef();




  useGSAP(() => {
    gsap.to(Planet.current, {
     rotation: 360,
      duration: 2,
      repeat: -1,
    ease: "none",
    });
  }, [containerworld])


    return (
         <div ref={containerworld}>
           <div className="Planet" ref={Planet}></div>
           </div>
    )
}