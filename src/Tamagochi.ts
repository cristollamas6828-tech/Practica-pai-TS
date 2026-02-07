//-----------------Definimos los tipos de comida--------------------
type Comida = "zanahoria" | "manzana" | "pizza" | "veneno";

class Tamagochi {
    //--------------------Propiedades-------------------
    nombre: string;
    hambre: number;
    energia: number;
    estadoAnimo: string;
    vivo: boolean;

    //--------------Constructor - Inicializamos las variables de la clase--------------
    constructor(nombre: string) {
        this.nombre = nombre;
        this.hambre = 60;
        this.energia = 60;
        this.estadoAnimo = "normal";
        this.vivo = true;
    }

    //------------------------------Métodos principales------------------------------//

    //Método para comer
    //Método para comer
    comer(comida: Comida): void {
        if (!this.vivo) {
            console.log(`${this.nombre} está muerto y no puede realizar acciones.`);
            return;
        }

        //Come el veneno
        if (comida === "veneno") {
            this.vivo = false;
            this.estadoAnimo = "muerto";
            this.hambre = 0; // O dejarlo como está
            this.energia= 0;
            console.log(`${this.nombre} ha comido veneno y ha muerto.`);
            return;
        }

        //Procesar otros tipos de comida
        if (comida === "zanahoria") {
            this.hambre -= 10;
        } else if (comida === "manzana") {
            this.hambre -= 25;
        } else if (comida === "pizza") {
            this.hambre -= 5;
            this.energia += 12;
        }

        this.validarLimites(); // ← ESTO FALTABA
        this.actualizarEstado(); // ← ESTO FALTABA
        console.log(`${this.nombre} comió ${comida}.`);
    }

    //Método para dormir
    dormir(): void {
        if (!this.vivo) {
            console.log(`${this.nombre} está muerto y no puede dormir.`);
            return;
        }

        this.energia += 10;
        this.hambre += 10;
        this.validarLimites();
        this.actualizarEstado();
        console.log(`${this.nombre} está durmiendo zzzzz`);
    }

    //Método para jugar
    jugar(): void {
        if (!this.vivo) {
            console.log(`${this.nombre} está muerto y no puede jugar.`);
            return;
        }

        this.energia -= 20;
        this.hambre += 15;
        this.validarLimites();
        this.actualizarEstado();
        console.log(`${this.nombre} está jugando.`);
    }

    //Método para mostrar el estado
    mostrarEstado(): void {
        console.log("---------------------------------");
        console.log(`Tamagochi: ${this.nombre}`);
        console.log(`Estado: ${this.estadoAnimo}`);
        console.log(`Hambre: ${this.hambre}`);
        console.log(`Energía: ${this.energia}`);
        console.log(`Vivo: ${this.vivo}`);
        console.log("---------------------------------\n");
    }

    //------------------------------Métodos auxiliares------------------------------//

    //Método para actualizar el estado de ánimo
    actualizarEstado(): void {
        //Verifica si la mascota está muerta
        if (!this.vivo) return;

        if (this.hambre >= 100 || this.energia <= 0) {
            this.vivo = false;
            this.estadoAnimo = "muerto";
            console.log(`${this.nombre} ha muerto.`);
            return;
        }

        if (this.energia < 30) {
            this.estadoAnimo = "cansado";
        } else if (this.hambre > 70) {
            this.estadoAnimo = "triste";
        } else if (this.energia > 80) {
            this.estadoAnimo = "feliz";
        } else {
            this.estadoAnimo = "normal";
        }
    }

    //Método para validar límites de hambre y energía
    validarLimites(): void {
        if (this.hambre < 0) this.hambre = 0;
        if (this.hambre > 100) this.hambre = 100;
        if (this.energia < 0) this.energia = 0;
        if (this.energia > 100) this.energia = 100;
    }
}

export { Tamagochi };