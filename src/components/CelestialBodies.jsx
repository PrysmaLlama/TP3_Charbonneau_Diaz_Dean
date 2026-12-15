import React, { useRef, useState, useEffect } from "react"

import p5 from 'p5'

import Mort from "./death";

// Earth == standard
let planetMass = 2;
// mass -> 1 == 1x Earth
let sunBlueprint = {mass : 333.0, size : 5 * planetMass}
let planetBlueprint = {mass : 1.0, size : planetMass}
// mass -> 1 == 0.012x Earth
let moonBlueprint = {mass : 0.012, size : planetMass / 3}

let moonArr = [];
let spawnTimer = 0;
let spawnTimerInt = 1;

// physics formula
let gravConst = 10000; // normally -> 6.67430e-11
let massMult = 25;

// grid elems
let gridSize = 500;
let gridElems = {};

// stats : speed, health, defense, damange
let moonStatsBlueprint = {
    speed : 0.333,
    health : 33, // health
    defense : .9, // percentage to take
    damage : 1
}

function GetGravForce(m1, m2, distSqr) {
    return gravConst * (m1 * m2 * massMult) / distSqr;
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

function ApplyDamage(ent1, ent2) {
    console.log("attacking");

    let attacker;
    if (ent1.vel.magSq > ent2.vel.magSq) {
        attacker = 0;
    } else { 
        attacker = 1;
    }

    // ent1 is greater
    if (attacker == 0) {
        // to attacker
        ent2.stats.health -= ent1.stats.damage;
        // to receiver
        ent1.stats.health -= (ent2.stats.damage * ent1.stats.defense);
    } else {
        // to attacker
        ent1.stats.health -= ent2.stats.damage;
        // to receiver
        ent2.stats.health -= (ent1.stats.damage * ent2.stats.defense);
    }

    // entity 2 died, make entity 1 bigger
    if (ent2.stats.health <= 0 && ent1.stats.health > 0) {
        HandleDeath(ent1, ent2);
    } // entity 1 died, make entity 2 bigger
    else if (ent1.stats.health <= 0 && ent2.stats.health > 0) {
        HandleDeath(ent2, ent1);
    }

    ent1.timer = 0.5;
    ent2.timer = 0.5;
}
function HandleDeath(winner, loser) {
    // make winner bigger
    winner.size += loser.size / 3;
    winner.stats.health = winner.stats.baseHealth;

    let index = -1;
    if (moonArr.includes(loser)) {
        index = moonArr.indexOf(loser);
    }

    if (index > -1) {
        moonArr.splice(index, 1);
        console.log(`removed ${index}`);
    }

    console.log(`Moon array length : ${moonArr.length}`);
}

// physics calculations
// spawn celestial bodies?
export default function CelestialBodies(p, player, dt, baseSize, setStart) {
    spawnTimer -= p.deltaTime / 1000;

    // decrease players timer for taking damage
    player.timer -= p.deltaTime / 1000;

    // Create moons
    if (spawnTimer <= 0 && moonArr.length < 25) {
        spawnTimer = spawnTimerInt;

        let spawnX = player.pos.x + p.random(-gridSize, gridSize);
        let spawnY = player.pos.y + p.random(-gridSize, gridSize);
        
        let moonRand = p.random(1.0, 2.0);
        let newMoonMass = moonRand * moonBlueprint.mass;
        let newMoonSize = moonRand * moonBlueprint.size;

        let playerRandMult = p.random(-3.0, 3.0);
        let massMult = player.mass - playerRandMult;
        let sizeMult = player.size - playerRandMult;

        let newMoon = {
            pos : p.createVector(spawnX, spawnY), 
            vel : p.createVector(0, 0), 
            mass : newMoonMass * (massMult <= 0 ? 1 : massMult), 
            size : newMoonSize * (sizeMult <= 0 ? 1 : sizeMult), 
            gridId : 0,
            timer : 0,
            stats : {
                speed : 1 * moonStatsBlueprint.speed,
                health : 1 * moonStatsBlueprint.health,
                baseHealth : 1 * moonStatsBlueprint.health,
                defense : 1 * moonStatsBlueprint.defense,
                damage : 1 * moonStatsBlueprint.damage
            },
        };
        moonArr.push(newMoon);
    }

    if (moonArr.length > 0) {
        // clear grid elem
        gridElems = {};

        moonArr.forEach(moon => {
            moon.gridId = GetGridId(moon.pos.x, moon.pos.y);
            RegisterGridElem(moon.gridId, moon);

            // reset timer for taking damage
            moon.timer -= p.deltaTime / 1000;
        });

        // replace with just each chunk calc total force once per frame instead of per moon
        moonArr.forEach(moon => {
            let elems = gridElems[moon.gridId];

            if (elems.length > 0) {
                elems.forEach(elem => {
                    let distSqr = p5.Vector.sub(elem.pos, moon.pos); 

                    let dir = distSqr;
                    distSqr = distSqr.magSq();
                    dir = dir.normalize();
                    
                    // for some reason gravConst works
                    if (distSqr < gravConst * 2) distSqr = gravConst * 2;
                    

                    let force = GetGravForce(moon.mass, elem.mass, distSqr);
                    let dirForce = p5.Vector.mult(dir, force);
                    
                    let a = p.createVector(dirForce.x * moon.mass, dirForce.y * moon.mass);

                    moon.vel.add(p5.Vector.mult(a, dt));
                    moon.pos.add(p5.Vector.mult(moon.vel, dt));
                });
            }

            // player

            let distSqr = p5.Vector.sub(player.pos, moon.pos); 
            let dir = distSqr;

            distSqr = distSqr.magSq();
            dir = dir.normalize();

            if (distSqr <= (gravConst * player.size / 2) / 7) {
                // console.log(`PLAYER IS CLOSE - dist to player : ${distSqr}`);

                // apply damage when both can take damage
                if (player.timer <= 0 && moon.timer <= 0) {
                    ApplyDamage(player, moon);

                    console.log(`Player health : ${player.stats.health}`);

                    if (player.stats.health <= 0) {
                        setStart(true);
                    }
                }
                
            }

            if (distSqr < gravConst * 2) distSqr = gravConst * 2;

            let force = GetGravForce(moon.mass, player.mass, distSqr);
            let dirForce = p5.Vector.mult(dir, force);
                    
            let a = p.createVector(dirForce.x * moon.mass, dirForce.y * moon.mass);

            moon.vel.add(p5.Vector.mult(a, dt));
            moon.pos.add(p5.Vector.mult(moon.vel, dt));

            p.fill(100);
            p.circle(moon.pos.x, moon.pos.y, moon.size * baseSize);

            // console.log(`Velocity : ${moon.vel}`);
        });
    }
}