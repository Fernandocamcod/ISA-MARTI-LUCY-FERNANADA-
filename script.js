/**
 * MAHANAYM - Academia de Sabiduría
 * Lógica del Juego del Ahorcado Educativo
 */

const mahanaymDB = {
    lengua: [
        {w:"SUSTANTIVO", h:"Palabra que nombra personas, animales o cosas"}, {w:"ADJETIVO", h:"Palabra que dice cómo es el sustantivo"}, {w:"VERBO", h:"Palabra que indica una acción"},
        {w:"SÍLABA", h:"Cada una de las divisiones fonológicas de una palabra"}, {w:"POESÍA", h:"Género literario que usa rimas"}, {w:"SINÓNIMO", h:"Palabra con significado parecido"},
        {w:"ANTÓNIMO", h:"Palabra con significado opuesto"}, {w:"SÍMBOLO", h:"Representación de una idea"}, {w:"PRONOMBRE", h:"Sustituye al nombre"},
        {w:"PÁRRAFO", h:"Fragmento de un texto"}, {w:"LECTURA", h:"Acción de leer"}, {w:"ACENTO", h:"Mayor fuerza de voz"},
        {w:"DIPTONGO", h:"Unión de dos vocales"}, {w:"ORTOGRAFÍA", h:"Escribir correctamente"}, {w:"CUENTO", h:"Narración breve"},
        {w:"FÁBULA", h:"Relato con moraleja"}, {w:"LEYENDA", h:"Historia de tradición popular"}, {w:"SUJETO", h:"Quién realiza la acción"},
        {w:"PREDICADO", h:"Lo que se dice del sujeto"}, {w:"MÉTRICA", h:"Medida de los versos"}, {w:"NARRADOR", h:"El que cuenta la historia"},
        {w:"METÁFORA", h:"Comparación indirecta"}, {w:"COMA", h:"Pausa breve en el texto"}, {w:"PUNTO", h:"Final de una oración"}, {w:"ESTROFA", h:"Conjunto de versos"}
    ],
    matematica: [
        {w:"SUMA", h:"Operación de añadir"}, {w:"RESTA", h:"Operación de quitar"}, {w:"MULTIPLICAR", h:"Suma abreviada"},
        {w:"DIVIDIR", h:"Repartir en partes iguales"}, {w:"NÚMERO", h:"Signo que representa cantidad"}, {w:"FRACCIÓN", h:"Parte de un todo"},
        {w:"ÁREA", h:"Superficie de una figura"}, {w:"PERÍMETRO", h:"Suma de los lados"}, {w:"ÁNGULO", h:"Abertura entre dos líneas"},
        {w:"TRIÁNGULO", h:"Polígono de tres lados"}, {w:"CUADRADO", h:"Cuatro lados iguales"}, {w:"CÍRCULO", h:"Figura perfectamente redonda"},
        {w:"DECENA", h:"Conjunto de diez"}, {w:"CENTENA", h:"Conjunto de cien"}, {w:"MIL", h:"Diez centenas"},
        {w:"METRO", h:"Unidad de longitud"}, {w:"LITRO", h:"Unidad de volumen"}, {w:"GRAMO", h:"Unidad de masa"},
        {w:"GRÁFICO", h:"Representación de datos"}, {w:"RECTA", h:"Línea infinita sin curvas"}, {w:"REGLA", h:"Instrumento para medir"},
        {w:"CÁLCULO", h:"Resolver operaciones"}, {w:"CONJUNTO", h:"Agrupación de elementos"}, {w:"UNIDAD", h:"Un solo elemento"}, {w:"DIÁMETRO", h:"Línea que cruza el círculo"}
    ],
    valores: [
        {w:"RESPETO", h:"Valorar a los demás"}, {w:"AMOR", h:"Sentimiento de afecto"}, {w:"PAZ", h:"Ausencia de conflicto"},
        {w:"HONESTIDAD", h:"Decir la verdad siempre"}, {w:"JUSTICIA", h:"Dar a cada uno lo suyo"}, {w:"BONDAD", h:"Hacer el bien"},
        {w:"LEALTAD", h:"Ser fiel y confiable"}, {w:"GRATITUD", h:"Saber dar las gracias"}, {w:"ESFUERZO", h:"Dar lo mejor de uno mismo"},
        {w:"VALENTÍA", h:"Actuar con coraje"}, {w:"PERDÓN", h:"No guardar rencor"}, {w:"AMISTAD", h:"Vínculo entre amigos"},
        {w:"PACIENCIA", h:"Saber esperar con calma"}, {w:"SINCERIDAD", h:"Actuar sin mentiras"}, {w:"EMPATÍA", h:"Ponerse en el lugar del otro"},
        {w:"SOLIDARIDAD", h:"Ayudar a quien lo necesita"}, {w:"TOLERANCIA", h:"Respetar ideas distintas"}, {w:"HUMILDAD", h:"No ser presumido"},
        {w:"PRUDENCIA", h:"Actuar con cuidado"}, {w:"LIBERTAD", h:"Derecho a elegir"}, {w:"DIGNIDAD", h:"Valorarse uno mismo"},
        {w:"PUNTUALIDAD", h:"Llegar a la hora acordada"}, {w:"RESPONSABILIDAD", h:"Cumplir con los deberes"}, {w:"OPTIMISMO", h:"Ver el lado positivo"}, {w:"COMPASIÓN", h:"Sentir el dolor ajeno"}
    ],
    sociales: [
        {w:"HISTORIA", h:"Estudio del pasado"}, {w:"GEOGRAFÍA", h:"Estudio de la Tierra"}, {w:"MAPA", h:"Representación de un lugar"},
        {w:"BANDERA", h:"Símbolo de un país"}, {w:"HIMNO", h:"Canto a la patria"}, {w:"DEMOCRACIA", h:"Gobierno del pueblo"},
        {w:"DERECHOS", h:"Lo que todos podemos disfrutar"}, {w:"DEBERES", h:"Nuestras obligaciones"}, {w:"GOBIERNO", h:"Dirige a un país"},
        {w:"CIUDAD", h:"Lugar con muchos edificios"}, {w:"CAMPO", h:"Lugar de agricultura"}, {w:"PAÍS", h:"Nación independiente"},
        {w:"CONTINENTE", h:"Gran masa de tierra"}, {w:"OCÉANO", h:"Gran masa de agua salada"}, {w:"CULTURA", h:"Costumbres de un pueblo"},
        {w:"SOCIEDAD", h:"Grupo de personas"}, {w:"PRESIDENTE", h:"Máximo líder de un país"}, {w:"ESTADO", h:"Organización política"},
        {w:"REVOLUCIÓN", h:"Cambio social profundo"}, {w:"ANTIGÜEDAD", h:"Tiempos muy remotos"}, {w:"POBLACIÓN", h:"Número de personas"},
        {w:"TURISMO", h:"Viajar por placer"}, {w:"CLIMA", h:"Estado del tiempo"}, {w:"RÍO", h:"Corriente de agua dulce"}, {w:"MONTAÑA", h:"Elevación del suelo"}
    ],
    naturales: [
        {w:"CÉLULA", h:"Unidad básica de vida"}, {w:"PLANTA", h:"Ser vivo fotosintético"}, {w:"ANIMAL", h:"Ser vivo que se alimenta de otros"},
        {w:"SOL", h:"Nuestra estrella"}, {w:"LUNA", h:"Satélite de la Tierra"}, {w:"TIERRA", h:"Nuestro planeta"},
        {w:"AGUA", h:"Líquido vital"}, {w:"AIRE", h:"Gas que respiramos"}, {w:"FOTOSÍNTESIS", h:"Proceso de alimento vegetal"},
        {w:"ENERGÍA", h:"Capacidad de producir cambio"}, {w:"SANGRE", h:"Líquido rojo vital"}, {w:"CORAZÓN", h:"Bombea la sangre"},
        {w:"CEREBRO", h:"Controla el cuerpo"}, {w:"HUESO", h:"Parte dura del esqueleto"}, {w:"MÚSCULO", h:"Permite el movimiento"},
        {w:"HÁBITAT", h:"Donde vive un animal"}, {w:"EXTINCIÓN", h:"Desaparición de una especie"}, {w:"PLANETA", h:"Gira alrededor del Sol"},
        {w:"GALAXIA", h:"Conjunto de estrellas"}, {w:"ECOSISTEMA", h:"Comunidad de seres vivos"}, {w:"RECICLAJE", h:"Reutilizar materiales"},
        {w:"VOLCÁN", h:"Montaña que expulsa lava"}, {w:"TERREMOTO", h:"Temblor de la tierra"}, {w:"PULMÓN", h:"Órgano de respiración"}, {w:"SISTEMA", h:"Conjunto de órganos"}
    ],
    ingles: [
        {w:"HELLO", h:"Hola"}, {w:"SCHOOL", h:"Escuela"}, {w:"TEACHER", h:"Profesor"},
        {w:"FRIEND", h:"Amigo"}, {w:"WATER", h:"Agua"}, {w:"GREEN", h:"Verde"},
        {w:"YELLOW", h:"Amarillo"}, {w:"ORANGE", h:"Naranja"}, {w:"FATHER", h:"Padre"},
        {w:"MOTHER", h:"Madre"}, {w:"SISTER", h:"Hermana"}, {w:"BROTHER", h:"Hermano"},
        {w:"HOUSE", h:"Casa"}, {w:"APPLE", h:"Manzana"}, {w:"HAPPY", h:"Feliz"},
        {w:"SAD", h:"Triste"}, {w:"ANIMAL", h:"Animal"}, {w:"NATURE", h:"Naturaleza"},
        {w:"WORLD", h:"Mundo"}, {w:"THANKS", h:"Gracias"}, {w:"PLEASE", h:"Por favor"},
        {w:"COLORS", h:"Colores"}, {w:"NUMBERS", h:"Números"}, {w:"FRUIT", h:"Fruta"}, {w:"DOG", h:"Perro"}
    ]
};

// Variables de estado global
let user = { name: "", age: 0 };
let currentWord = "";
let guessedLetters = [];
let mistakes = 0;
let score = 0;
let currentSubject = "";

/**
 * Registra al usuario y cambia a la pantalla de menú
 */
function registerUser() {
    const nameInput = document.getElementById("user-name").value.trim();
    const ageInput = document.getElementById("user-age").value.trim();

    if (!nameInput || !ageInput) {
        return alert("Por favor, completa todos los campos para continuar.");
    }

    user.name = nameInput;
    user.age = ageInput;

    document.getElementById("display-name").innerText = user.name;
    document.getElementById("auth-screen").classList.add("hidden");
    document.getElementById("menu-screen").classList.remove("hidden");
}

/**
 * Inicia el juego con la materia seleccionada
 */
function startSubject(subject) {
    currentSubject = subject;
    document.getElementById("menu-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    document.getElementById("current-subject").innerText = subject.toUpperCase();
    newRound();
}

/**
 * Prepara una nueva palabra para jugar
 */
function newRound() {
    mistakes = 0;
    guessedLetters = [];
    
    // Resetear UI
    document.getElementById("status-msg").innerHTML = "";
    document.querySelectorAll(".body-part").forEach(p => p.style.display = "none");
    
    // Seleccionar palabra aleatoria
    const words = mahanaymDB[currentSubject];
    const item = words[Math.floor(Math.random() * words.length)];
    currentWord = item.w.toUpperCase();
    
    // Mostrar pista
    document.getElementById("hint-text").innerText = item.h;
    
    updateDisplay();
    createKeyboard();
}

/**
 * Actualiza la visualización de la palabra (guiones o letras)
 */
function updateDisplay() {
    const display = currentWord.split("")
        .map(letter => guessedLetters.includes(letter) ? letter : "_")
        .join(" ");
    
    document.getElementById("word-display").innerText = display;
    
    // Condición de victoria
    if (!display.includes("_")) {
        score += 10;
        document.getElementById("score").innerText = score;
        document.getElementById("status-msg").innerHTML = "<span style='color: #007bff'>¡EXCELENTE! SIGUIENTE NIVEL...</span>";
        
        // Bloquear teclado para evitar clics extra
        disableKeyboard();
        setTimeout(newRound, 2000);
    }
}

/**
 * Crea las teclas del abecedario dinámicamente
 */
function createKeyboard() {
    const kb = document.getElementById("keyboard");
    kb.innerHTML = "";
    const alphabet = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
    
    alphabet.forEach(letter => {
        const btn = document.createElement("button");
        btn.innerText = letter;
        btn.className = "key";
        btn.onclick = () => handleGuess(btn, letter);
        kb.appendChild(btn);
    });
}

/**
 * Gestiona el intento de adivinar una letra
 */
function handleGuess(btn, letter) {
    btn.disabled = true;
    
    if (currentWord.includes(letter)) {
        guessedLetters.push(letter);
        updateDisplay();
    } else {
        mistakes++;
        // Mostrar parte del cuerpo correspondiente
        if (mistakes <= 6) {
            document.getElementById("p" + mistakes).style.display = "block";
        }
        
        // Condición de derrota
        if (mistakes === 6) {
            document.getElementById("status-msg").innerHTML = 
                `<span style='color: #ff4444'>¡INTÉNTALO DE NUEVO! LA PALABRA ERA: ${currentWord}</span>`;
            
            disableKeyboard();
            setTimeout(newRound, 3000);
        }
    }
}

/**
 * Deshabilita todos los botones del teclado
 */
function disableKeyboard() {
    const keys = document.querySelectorAll(".key");
    keys.forEach(k => k.disabled = true);
}

/**
 * Regresa al menú de selección de materias
 */
function goToMenu() {
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("menu-screen").classList.remove("hidden");
}

// Permitir el uso de la tecla "Enter" en el login
document.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const isAuthVisible = !document.getElementById("auth-screen").classList.contains("hidden");
        if (isAuthVisible) registerUser();
    }
});