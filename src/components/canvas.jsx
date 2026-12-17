import React, { useRef, useState, useEffect } from "react"

import CelestialBodies from "./CelestialBodies";
import Asteroid from "./asteroid";
import Star from "./star";
import World from "./world";

import p5 from 'p5'

/* KAITO */

export default function CanvasComp(props) {
  const p5Ref = useRef();
  const p5InstanceRef = useRef();

  const [ply, setPly] = useState({});

  useEffect(() => {
    // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS
    const container = p5Ref.current;
    let removed = false;
    // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS

    const sketch = (p) => {
        let mapSize = 2000;
        let backgroundColor = 25;

        let camX;
        let camY;

        //joueur
        let player = {};
        let velocity;
        let playerDirection = -1;
        let playerColor = 150;

        let testTimer = 0;

        let baseSize = 20;

        p.setup = () => {
            // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS
            if (removed) return;
            container.querySelectorAll('canvas').forEach((c) => c.remove());
            // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS

            p.createCanvas(screen.width, screen.height);

            velocity = p.createVector(0, 0);
            player = {
                pos : p.createVector(p.width / 2, p.height / 2), 
                vel : velocity,
                mass : 1,
                size : 2,
                timer : 0,
                stats : {
                    speed : 1,
                    health : 10,
                    baseHealth : 10,
                    defense : 0.8,
                    damage : 15
                }
            };
        }

        p.draw = () => {
            // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS
            if (removed) return;
            // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS

            p.background(backgroundColor);

            p.push();
            //caméra du joueur
            handleCamera();

            //Carte
            drawMap();
            
            //celestial bodies
            CelestialBodies(p, player, p.deltaTime / 16.67, baseSize, props.setStart);

            //dessiner le joueur
            drawPlayer();

            p.pop();
            
            handleInput();

            setPly({x: player.pos.x, y: player.pos.y, size: player.size});
        }

        //Dessine la carte, garde-la ici pour l'instant
        function drawMap() {
            // p.fill(200);
            // p.rect(0, 0, mapSize, mapSize);

            // p.fill(125, 255, 10);
            // p.rect(p.width/2 + 20, p.height/2 + 20, 50, 50);
        }

        //Choses de joueur
        //Dessiner le joueur
        function drawPlayer() {
            p.fill(playerColor);
            // p.circle(player.pos.x, player.pos.y, player.size * baseSize);

            p.push();
            p.scale(playerDirection, 1);
            
            p.pop();
        }

        //Gérer le mouvement de la caméra
        function handleCamera() {
            camX = p.width/2 - player.pos.x;
            camY = p.height/2 - player.pos.y;

            // camX = p.width/2 - p.mouseX;
            // camY = p.height/2 - p.mouseY;

            p.translate(camX, camY);
        }
        //mouvement du joueur
        function handleInput() {
            // screen mouse coord a world coord
            let worldMouseX = p.mouseX - p.width / 2 + player.pos.x;
            let worldMouseY = p.mouseY - p.height / 2 + player.pos.y;

            // worldMouse au lieu de p.mouse
            p.fill(255);
            p.circle(worldMouseX, worldMouseY, 20);
            p.fill(0);
            p.circle(p.mouseX, p.mouseY, 20);

            let target = p.createVector(worldMouseX, worldMouseY);
            let dir = p5.Vector.sub(target, player.pos);
            let distance = dir.mag();

            // springy pull
            let strength = p.pow(distance / 8, 2) * 0.0005;
            strength = p.constrain(strength, 0, 2);
            strength = p.constrain(strength, 0, 15);

            dir.setMag(strength);
            velocity.add(dir);
            velocity.mult(0.92); // damping

            player.vel = velocity;

            let dt = p.deltaTime / 16.67;
            player.pos.add(p5.Vector.mult(velocity, dt));

            // growing test
            if (p.keyIsDown('f') && testTimer <= 0) {
                playerMass += 1;
                playerColor += 10;
                testTimer = 0.5;
            }

            testTimer -= p.deltaTime / 1000;
        }
    }

    // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS
    const instance = new p5(sketch, container);
    p5InstanceRef.current = instance;
    // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS

    return () => {
      // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS
      removed = true;
      instance.remove();
      container.querySelectorAll('canvas').forEach((c) => c.remove());
      // AJOUTER CE CODE POUR SUPPRIMER LES CANVAS EXISTANTS
    }
  }, []);

  return (
    <div className="game-container" ref={p5Ref}>
        <Asteroid size={ply.size * .8}/>
        <World size={ply.size * 0.4}/>
        <Star size={ply.size}/>
    </div>
  )
}
