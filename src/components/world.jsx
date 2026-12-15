//samy

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);

export default function world(props) {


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