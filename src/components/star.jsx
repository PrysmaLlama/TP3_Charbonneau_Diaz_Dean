//samy
//animation de l'étoile
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);

export default function Star(props) {
      const styles = {
        position: "absolute",
        left: "45.75%",
        top: "42.5%",
        translate: "-0% -0%",
        scale: props.size * 0.125,
        zIndex: 100
    }


  const Étoile = useRef();
  const containerétoile = useRef();




  useGSAP(() => {
    gsap.to(Étoile.current, {
      scale: 1.2,
      boxShadow: "0px 0px 65px #ffae00",
      duration: 2,
      repeat: -1,
      yoyo: true,

    });
  }, [containerétoile])






  return (

//composant qui forme l'étoile
    <div ref={containerétoile}>
      <div className="Etoile" style={styles} ref={Étoile}>
        <div className="couche1"></div>
        <div className="couche2"></div>
        <div className="couche"></div>
        <div className="noyau"></div>
      </div>
    </div>
  )
}
