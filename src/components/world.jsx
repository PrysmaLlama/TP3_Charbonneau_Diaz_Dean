//samy

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);

export default function World(props) {
      const styles = {
        position: "absolute",
        left: "45.75%",
        top: "42.5%",
        translate: "-0% -0%",
        scale: props.size * 0.125,
        zIndex: 200
    }


  const Planet = useRef();
  const containerworld = useRef();




  useGSAP(() => {
    gsap.fromTo(Planet.current, { x: -350, rotation: 0 }, {
     rotation: 360,
      duration: 3,
      repeat: -1,

      x: 350,
      yoyo: true,
    ease: "none",
    });
  }, [containerworld])


    return (
         <div ref={containerworld}>
           <div className="Planet" ref={Planet} style={styles}></div>
           </div>
    )
}