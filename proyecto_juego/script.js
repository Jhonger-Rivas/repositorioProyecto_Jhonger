// version 1.0.0

// No borrar ni modificar las constantes y variables que ya están declaradas, ya que son necesarias para el funcionamiento del juego.
// Simplemente comenta las líneas indicadas más abajo una vez hagas las pruebas del funcionamiento del código inicial.

let username = "";

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ------------------- Ejemplo para pedir datos al usuario ----------------------

// Llama a la función getUserInput para obtener la entrada del usuario.
// De esta manera debes pedir datos al usuario durante el juego.
// Simplemente guardarás la respuesta en otra variable para el fin que corresponda.


// ------------------- Función para pedir datos al usuario ----------------------
// Esta función se encarga de obtener la entrada del usuario a través de la consola. 
// Toma una pregunta como argumento, la muestra al usuario y espera su respuesta. 
// Una vez que el usuario ingresa su respuesta, la función devuelve esa respuesta como una cadena de texto.

function getUserInput(question) {
    return new Promise((resolve) => {
        rl.question(question + " ", (answer) => {
            resolve(answer);
        });
    });
}

//-------------------- Fin del código Espacio Educa ----------------------

// Recuerda que debes seguir las instrucciones del proyecto para completar el juego.
// Y no borres el código que ya está escrito, ya que es necesario para el funcionamiento del juego.
// Solo comenta las líneas indicadas más arriba.

// Get ur coffee and Empieza a codear!!

// Declara las variables que necesitas para el juego antes de llamar a la función startGame.

// Luego llama a la función startGame para iniciar el juego.

// version 1.0.0

// No borrar ni modificar las constantes y variables que ya están declaradas, ya que son necesarias para el funcionamiento del juego.
// Simplemente comenta las líneas indicadas más abajo una vez hagas las pruebas del funcionamiento del código inicial.


// ------------------- Variables y Constantes del Juego ----------------------

const CEDULA_PROGRAMADOR = "33068294";
let wins = 0;
let losses = 0;

// Array con 100 palabras en español, mayores de 6 caracteres y sin la letra 'ñ'.
// Las palabras no contienen tildes para evitar conflictos con la validación estricta de [A-Z].
const palabras = ["absoluto", "abanicos", "aburrido", "acampar", "acertar",
    "actividad", "acuario", "adelanto", "adjetivo", "adivinar",
    "bacteria", "balanza", "ballenas", "banderas", "banquero",
    "barreras", "bastante", "batallas", "baterias", "bebedero",
    "caballos", "calabaza", "calcular", "calentar", "camelias",
    "campanas", "cangrejo", "cantando", "caramelos", "cartelera",
    "decimales", "decorado", "dedicado", "delfines", "deportes",
    "descanso", "despegar", "diamantes", "director", "disculpas",
    "elefante", "elegante", "elevados", "embalaje", "embajador",
    "empujando", "encantar", "enchufe", "enemigo", "ensalada",
    "fabricar", "facciones", "factores", "fantasia", "farmacia",
    "favorito", "felinos", "ferreteria", "festival", "ficciones",
    "galletas", "ganadores", "garantias", "garganta", "gelatina",
    "generoso", "gigante", "glaciares", "gobierno", "granjero",
    "habitante", "hablador", "heladero", "herencia", "hermanos",
    "hardware", "historia", "horizontes", "hormigas", "huracanes",
    "identidad", "idiomas", "ignorar", "ilusiones", "imaginar",
    "imperio", "imprenta", "incendio", "incognito", "insectos",
    "jardines", "jilguero", "jornada", "juventud", "laberinto",
    "lamparas", "langosta", "lecciones", "libertad", "limpieza"];


async function pauseExecution() {
    let input = await getUserInput("\nPresiona Enter para continuar...");
    if (input.trim() === CEDULA_PROGRAMADOR) {
        console.log("\nCédula detectada. Cerrando el sistema...");
        process.exit(0);
    }
    console.log("\n--------------------------------------------------\n");
}

startGame();

async function startGame() {
    username = await getUserInput("Inserta tu nombre para comenzar:");
    
    if (username.trim() === CEDULA_PROGRAMADOR) {
        console.log("\nCédula del programador detectada. Terminando el juego...");
        return rl.close();
    }

    console.log(`\n¡Bienvenido al juego del Ahorcado, ${username}!`);
    await pauseExecution();

    let availableWords = [...palabras];


    while (availableWords.length > 0) {
        console.log(`Palabras restantes por adivinar en el repertorio: ${availableWords.length}`);
        await pauseExecution();

        const randomIndex = Math.floor(Math.random() * availableWords.length);

        const currentWord = availableWords[randomIndex].toUpperCase();
        availableWords.splice(randomIndex, 1); 

        let lives = 3;
        let usedLetters = [];
        let guessedLetters = new Array(currentWord.length).fill("_");
        let roundActive = true;


        while (roundActive && lives > 0) {
            console.log(`\nPalabra: ${guessedLetters.join(" ")}`);
            console.log(`Vidas restantes: ${lives}`);
            console.log(`Victorias: ${wins} | Derrotas: ${losses}`);
            console.log(`Letras utilizadas: ${usedLetters.join(", ") || "Ninguna"}`);

            let input_rej = await getUserInput("\nIngresa una letra:");
            input_rej = input_rej.trim().toUpperCase();


            if (input_rej === CEDULA_PROGRAMADOR) {
                console.log("\nCédula detectada. Terminando el juego...");
                return rl.close();
            }

            if (input_rej.length !== 1 || !/^[A-Z]$/.test(input_rej)) {
                console.log("\nError: Solo se permite 1 letra (A-Z).");
                continue;
            }

            if (usedLetters.includes(input_rej)) {
                console.log(`\nYa usaste la '${input_rej}'.`);
                continue;
            }

            usedLetters.push(input_rej);

            if (currentWord.includes(input_rej)) {
                console.log(`\n¡Correcto! La letra '${input_rej}' está en la palabra.`);
                for (let i = 0; i < currentWord.length; i++) {
                    if (currentWord[i] === input_rej) guessedLetters[i] = input_rej;
                }
            } else {
                console.log(`\nIncorrecto. La letra '${input_rej}' NO está.`);
                lives--;
            }

            if (!guessedLetters.includes("_")) {
                console.log(`\n¡Ganaste la ronda! La palabra era: ${currentWord}`);
                wins++;
                roundActive = false;
            }
        }


        if (lives === 0) {
            console.log(`\nTe quedaste sin vidas. La palabra era: ${currentWord}`);
            losses++;
        }


        let decision_rej = await getUserInput("\n¿Deseas CONTINUAR? (Para salir ingresa la cédula 33068294):");
        
        if (decision_rej.trim() === CEDULA_PROGRAMADOR) {
            console.log("\nSaliendo del sistema...");
            return rl.close();
        }

        console.log("\nPerfecto, vamos a la siguiente ronda...");
        console.log("--------------------------------------------------");
    }

    console.log("\n¡Felicidades! Completaste todas las palabras.");
    console.log(`Estadísticas finales -> Victorias: ${wins} | Derrotas: ${losses}`);
    return rl.close();
}