import React, { useRef, useState, useEffect } from "react"

import p5 from 'p5'

export default function CanvasComp() {
  const p5Ref = useRef();
  const p5InstanceRef = useRef();
  
  const sketch = (p) => {
    let mapSize = 2000;
    let backgroundColor = 200;

    let camX;
    let camY;

    //joueur
    let player;
    let velocity;
    let playerDirection = -1;
    let playerMass = 1;
    let playerSize = () => {
        return playerMass * 20;
    }
    let playerColor = 150;

    let testTimer = 0;

    p.setup = () => {
        p.createCanvas(screen.width, screen.height);

        // player = { x: p.width/2, y: p.height/2, size: 20, speed: 5 };
        // playerSprite = playerImage;

        player = p.createVector(p.width / 2, p.height / 2);
        velocity = p.createVector(0, 0);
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
        p.fill(playerColor);
        p.circle(player.x, player.y, playerSize());

        p.push();
        p.scale(playerDirection, 1);
        
        p.pop();
    }

    //Gérer le mouvement de la caméra
    function handleCamera() {
        camX = p.width/2 - player.x;
        camY = p.height/2 - player.y;

        // camX = p.width/2 - p.mouseX;
        // camY = p.height/2 - p.mouseY;

        p.translate(camX, camY);
    }
    //mouvement du joueur
    function handleInput() {
        // convert screen mouse coordinates to world coordinates
        let worldMouseX = p.mouseX - p.width / 2 + player.x;
        let worldMouseY = p.mouseY - p.height / 2 + player.y;

        // worldMouseX/Y everywhere instead of p.mouseX/Y
        p.fill(255);
        p.circle(worldMouseX, worldMouseY, 20);
        p.fill(0);
        p.circle(p.mouseX, p.mouseY, 20);

        let target = p.createVector(worldMouseX, worldMouseY);
        let dir = p5.Vector.sub(target, player);
        let distance = dir.mag();

        // springy pull
        let strength = p.pow(distance / 8, 2) * 0.0005;
        strength = p.constrain(strength, 0, 2);
        strength = p.constrain(strength, 0, 15);

        dir.setMag(strength);
        velocity.add(dir);
        velocity.mult(0.92); // damping

        let dt = p.deltaTime / 16.67;
        player.add(p5.Vector.mult(velocity, dt));

        // manual
        if (p.keyIsDown('a')) {
            player.x -= player.speed;
            playerDirection = 1;
        }
        if (p.keyIsDown('d')) {
            player.x += player.speed;
            playerDirection = -1;
        }
        if (p.keyIsDown('w')) player.y -= player.speed;
        if (p.keyIsDown('s')) player.y += player.speed;

        // growing test
        if (p.keyIsDown('f') && testTimer <= 0) {
            playerMass += 1;
            playerColor += 10;
            testTimer = 0.5;
        }

        testTimer -= p.deltaTime / 1000;
    
        //limiter le joueur au bord de la carte
        // player.x = p.constrain(player.x, 0, mapSize);
        // player.y = p.constrain(player.y, 0, mapSize);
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
