import { useEffect, useState, useRef } from 'react'
import './App.css'

import p5 from 'p5'

function App() {

  const p5Ref = useRef();
  const p5InstanceRef = useRef();
  
  const sketch = (p) => {
    p.setup = () => {
      p.createCanvas(screen.width, screen.height);
    }

    p.draw = () => {
      p.background(200);
      p.rect(p.mouseX, p.mouseY, 100, 100);
    };
  }

  useEffect(() => {
    p5Ref.innerHTML = "";
    console.log("test test" + p5Ref.current.innerHTML);
    
    p5InstanceRef.current = new p5(sketch, p5Ref.current);

    return () => {
      console.log(p5InstanceRef.current)
      p5InstanceRef.current.remove();

      //p5Ref.innerHTML = "";
    }
  }, []);


  return (
    //<>
      <div ref={p5Ref}></div>
    //</>
  )
}

export default App