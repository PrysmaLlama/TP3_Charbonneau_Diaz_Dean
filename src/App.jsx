import { useEffect, useState, useRef } from 'react'
import './App.css'

import p5 from 'p5'

function App() {

  const p5Ref = useRef();
  const p5InstanceRef = useRef();
  
  const sketch = (p) => {
    p.setup = () => {
      p.createCanvas(100, 100);
    }

    p.draw = () => {
      p.background(200);
      p.rect(p.mouseX, p.mouseY, 100, 100);
    };
  }

  useEffect(() => {
    p5InstanceRef.current = new p5(sketch, p5Ref.current);
    console.log("spawned");

    return () => {
      console.log(p5InstanceRef.current)
      p5InstanceRef.current.remove();
      console.log("olg");
    }
  }, []);


  return (
    <>
      <div ref={p5Ref}></div>;
    </>
  )
}

export default App