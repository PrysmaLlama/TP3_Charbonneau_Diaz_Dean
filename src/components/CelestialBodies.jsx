import React, { useRef, useState, useEffect } from "react"

import p5 from 'p5'

// Earth == standard
let planetMass = 100;
// mass -> 1 == 1x Earth
let sunBlueprint = {mass : 333.0, size : 5 * planetMass}
let planetBlueprint = {mass : 1.0, size : planetMass}
// mass -> 1 == 0.012x Earth
let moonBlueprint = {mass : 0.012, size : planetMass / 3}

let moonArr = [];
let spawnTimer = 0;
let spawnTimerInt = 1;

// physics formula
let gravConst = 100000; // normally -> 6.67430e-11

// grid elems
let gridSize = 250;
let gridElems = {};

function GetGravForce(m1, m2, distSqr) {
    return gravConst * (m1 * m2) / distSqr;
}
function GetGridId(posX, posY) {
    const hX = (Math.floor(posX / gridSize) + 32768) & 0xFFFF;
    const hY = (Math.floor(posY / gridSize) + 32768) & 0xFFFF;

    return (hX << 16) | hY;
}
function RegisterGridElem(id, elem) {
    if (!Object.hasOwn(gridElems, id)) {
        gridElems[id] = [];
    }
    gridElems[id].push(elem);
}

// physics calculations
// spawn celestial bodies?
export default function CelestialBodies(p, player, dt) {
    spawnTimer -= p.deltaTime / 1000;

    if (spawnTimer <= 0) {
        spawnTimer = spawnTimerInt;

        let spawnX = player.pos.x + p.random(-gridSize, gridSize);
        let spawnY = player.pos.y + p.random(-gridSize, gridSize);
        
        let moonRand = p.random(1, 2);
        let newMoonMass = moonRand * moonBlueprint.mass;
        let newMoonSize = moonRand * moonBlueprint.size;

        let newMoon = {
            pos : p.createVector(spawnX, spawnY), 
            vel : p.createVector(0, 0), 
            mass : newMoonMass, 
            size : newMoonSize, 
            gridId : 0
        };
        moonArr.push(newMoon);
    }

    if (moonArr.length > 0) {
        // clear grid elem
        gridElems = {};

        moonArr.forEach(moon => {
            moon.gridId = GetGridId(moon.pos.x, moon.pos.y);
            RegisterGridElem(moon.gridId, moon);
        });

        moonArr.forEach(moon => {
            let elems = gridElems[moon.gridId];

            if (elems.length > 0) {
                elems.forEach(elem => {
                    let distSqr = p5.Vector.sub(elem.pos, moon.pos); 

                    let dir = distSqr;
                    distSqr = distSqr.magSq();
                    dir = dir.normalize();
                    
                    // for some reason gravConst works
                    if (distSqr < gravConst) distSqr = gravConst;
                    console.log(`dist : ${distSqr}`);

                    let force = GetGravForce(moon.mass, elem.mass, distSqr);
                    let dirForce = p5.Vector.mult(dir, force);
                    
                    let a = p.createVector(dirForce.x * moon.mass, dirForce.y * moon.mass);

                    moon.vel.add(p5.Vector.mult(a, dt));
                    moon.pos.add(p5.Vector.mult(moon.vel, dt));
                });
            }

            // player

            // let distSqr = p5.Vector.sub(player.pos, moon.pos); 
            // let dir = distSqr;

            // distSqr = distSqr.magSq();
            // dir = dir.normalize();

            // if (distSqr < gravConst) distSqr = gravConst;
            // console.log(`dist : ${distSqr}`);

            // let force = GetGravForce(moon.mass, player.mass, distSqr);
            // let dirForce = p5.Vector.mult(dir, force);
                    
            // let a = p.createVector(dirForce.x * moon.mass, dirForce.y * moon.mass);

            // moon.vel.add(p5.Vector.mult(a, dt));
            // moon.pos.add(p5.Vector.mult(moon.vel, dt));

            p.fill(100);
            p.circle(moon.pos.x, moon.pos.y, 20);

            console.log(`Velocity : ${moon.vel}`);
        });
    }
}