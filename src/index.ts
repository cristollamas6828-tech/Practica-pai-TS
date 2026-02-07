import { Tamagochi } from './Tamagochi.js';

const tamagochi = new Tamagochi("Firulais");

tamagochi.jugar();
tamagochi.comer("manzana");
tamagochi.dormir();
tamagochi.mostrarEstado();

//probar veneno
console.log("--- PROBANDO VENENO ---");
tamagochi.comer("veneno");
tamagochi.jugar();
tamagochi.dormir();
tamagochi.mostrarEstado();