import React, { useRef, useState, useEffect } from "react"

import p5 from 'p5'

export default function CanvasComp() {
  const p5Ref = useRef();
  const p5InstanceRef = useRef();
  
  const sketch = (p) => {
    // p.setup = () => {
    //   p.createCanvas(screen.width, screen.height);
    // }

    // p.draw = () => {
    //   p.background(200);
    //   p.rect(p.mouseX, p.mouseY, 100, 100);
    // };

    //Ce script rassemble tout et gère la logique du joueur

    let mapSize = 2000;
    let backgroundColor = 200;

    let camX;
    let camY;

    //joueur
    let playerImage;
    let player;
    let playerDirection = -1;

    p.setup = () => {
        p.createCanvas(screen.width, screen.height);

        player = { x: p.width/2, y: p.height/2, size: 20, speed: 5 };
        // playerSprite = playerImage;
    }

    p.draw = () => {
        p.background(backgroundColor);

        p.push();
        //caméra du joueur
        handleCamera();

        //Carte
        drawMap();
        
        //dessiner le joueur
        drawPlayer();

        p.pop();
        
        handleInput();
    }

    //Dessine la carte, garde-la ici pour l'instant
    function drawMap() {
        p.fill(200);
        p.rect(0, 0, mapSize, mapSize);

        p.fill(125, 255, 10);
        p.rect(p.width/2 + 20, p.height/2 + 20, 50, 50);
    }

    //Choses de joueur
    //Dessiner le joueur
    function drawPlayer() {
        p.fill(255, 100, 255);
        p.circle(player.x, player.y, player.size);

        p.push();
        p.scale(playerDirection, 1);
        
        p.pop();
    }

    //Gérer le mouvement de la caméra
    function handleCamera() {
        camX = p.width/2 - player.x;
        camY = p.height/2 - player.y;

        p.translate(camX, camY);
    }
    //mouvement du joueur
    function handleInput() {
        if (p.keyIsDown('a')) {
            console.log("djsak");
            player.x -= player.speed;
            playerDirection = 1;
        }
        if (p.keyIsDown('d')) {
            player.x += player.speed;
            playerDirection = -1;
        }
        if (p.keyIsDown('w')) player.y -= player.speed;
        if (p.keyIsDown('s')) player.y += player.speed;
    
        //limiter le joueur au bord de la carte
        player.x = p.constrain(player.x, 0, mapSize);
        player.y = p.constrain(player.y, 0, mapSize);
    }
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
    <div ref={p5Ref}></div>
  )
}
