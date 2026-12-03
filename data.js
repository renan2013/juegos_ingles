const VOCABULARY = [
  // Animales
  { id: "ani-1", category: "animals", en: "Dog", es: "Perro", emoji: "🐶", exampleEn: "The dog is very friendly.", exampleEs: "El perro es muy amigable." },
  { id: "ani-2", category: "animals", en: "Cat", es: "Gato", emoji: "🐱", exampleEn: "My cat sleeps on the sofa.", exampleEs: "Mi gato duerme en el sofá." },
  { id: "ani-3", category: "animals", en: "Bird", es: "Pájaro", emoji: "🐦", exampleEn: "A blue bird is singing.", exampleEs: "Un pájaro azul está cantando." },
  { id: "ani-4", category: "animals", en: "Fish", es: "Pez", emoji: "🐟", exampleEn: "The fish swims in the water.", exampleEs: "El pez nada en el agua." },
  { id: "ani-5", category: "animals", en: "Horse", es: "Caballo", emoji: "🐴", exampleEn: "The horse runs fast.", exampleEs: "El caballo corre rápido." },
  { id: "ani-6", category: "animals", en: "Rabbit", es: "Conejo", emoji: "🐰", exampleEn: "The rabbit eats a carrot.", exampleEs: "El conejo come una zanahoria." },
  { id: "ani-7", category: "animals", en: "Cow", es: "Vaca", emoji: "🐮", exampleEn: "The cow lives on the farm.", exampleEs: "La vaca vive en la granja." },
  { id: "ani-8", category: "animals", en: "Duck", es: "Pato", emoji: "🦆", exampleEn: "Two ducks are in the lake.", exampleEs: "Dos patos están en el lago." },

  // Comida y Bebida
  { id: "food-1", category: "food", en: "Apple", es: "Manzana", emoji: "🍎", exampleEn: "I eat a red apple every day.", exampleEs: "Como una manzana roja cada día." },
  { id: "food-2", category: "food", en: "Bread", es: "Pan", emoji: "🍞", exampleEn: "We buy fresh bread in the morning.", exampleEs: "Compramos pan fresco en la mañana." },
  { id: "food-3", category: "food", en: "Water", es: "Agua", emoji: "💧", exampleEn: "Please drink more water.", exampleEs: "Por favor toma más agua." },
  { id: "food-4", category: "food", en: "Cheese", es: "Queso", emoji: "🧀", exampleEn: "I like cheese on my sandwich.", exampleEs: "Me gusta el queso en mi sándwich." },
  { id: "food-5", category: "food", en: "Coffee", es: "Café", emoji: "☕", exampleEn: "She drinks hot coffee.", exampleEs: "Ella toma café caliente." },
  { id: "food-6", category: "food", en: "Egg", es: "Huevo", emoji: "🥚", exampleEn: "I cook two eggs for breakfast.", exampleEs: "Cocino dos huevos para el desayuno." },
  { id: "food-7", category: "food", en: "Rice", es: "Arroz", emoji: "🍚", exampleEn: "They eat rice and chicken.", exampleEs: "Ellos comen arroz y pollo." },
  { id: "food-8", category: "food", en: "Orange", es: "Naranja", emoji: "🍊", exampleEn: "This orange is very sweet.", exampleEs: "Esta naranja está muy dulce." },

  // Casa y Objetos
  { id: "home-1", category: "home", en: "House", es: "Casa", emoji: "🏠", exampleEn: "Our house has a small garden.", exampleEs: "Nuestra casa tiene un jardín pequeño." },
  { id: "home-2", category: "home", en: "Table", es: "Mesa", emoji: "🪑", exampleEn: "The book is on the table.", exampleEs: "El libro está sobre la mesa." },
  { id: "home-3", category: "home", en: "Bed", es: "Cama", emoji: "🛏️", exampleEn: "My bed is very comfortable.", exampleEs: "Mi cama es muy cómoda." },
  { id: "home-4", category: "home", en: "Window", es: "Ventana", emoji: "🪟", exampleEn: "Open the window, please.", exampleEs: "Abre la ventana, por favor." },
  { id: "home-5", category: "home", en: "Door", es: "Puerta", emoji: "🚪", exampleEn: "Close the door when you leave.", exampleEs: "Cierra la puerta cuando salgas." },
  { id: "home-6", category: "home", en: "Key", es: "Llave", emoji: "🔑", exampleEn: "Where is my house key?", exampleEs: "¿Dónde está la llave de mi casa?" },
  { id: "home-7", category: "home", en: "Clock", es: "Reloj", emoji: "🕒", exampleEn: "Look at the clock on the wall.", exampleEs: "Mira el reloj en la pared." },
  { id: "home-8", category: "home", en: "Book", es: "Libro", emoji: "📖", exampleEn: "I am reading a good book.", exampleEs: "Estoy leyendo un buen libro." },

  // Verbos Comunes
  { id: "verb-1", category: "verbs", en: "Run", es: "Correr", emoji: "🏃", exampleEn: "I run in the park.", exampleEs: "Corro en el parque." },
  { id: "verb-2", category: "verbs", en: "Eat", es: "Comer", emoji: "🍽️", exampleEn: "We eat dinner at eight.", exampleEs: "Cenamos a las ocho." },
  { id: "verb-3", category: "verbs", en: "Sleep", es: "Dormir", emoji: "😴", exampleEn: "Babies sleep a lot.", exampleEs: "Los bebés duermen mucho." },
  { id: "verb-4", category: "verbs", en: "Read", es: "Leer", emoji: "📚", exampleEn: "Do you like to read?", exampleEs: "¿Te gusta leer?" },
  { id: "verb-5", category: "verbs", en: "Write", es: "Escribir", emoji: "✍️", exampleEn: "Write your name here.", exampleEs: "Escribe tu nombre aquí." },
  { id: "verb-6", category: "verbs", en: "Speak", es: "Hablar", emoji: "🗣️", exampleEn: "I speak Spanish and English.", exampleEs: "Hablo español e inglés." },
  { id: "verb-7", category: "verbs", en: "Walk", es: "Caminar", emoji: "🚶", exampleEn: "They walk to school.", exampleEs: "Ellos caminan a la escuela." },
  { id: "verb-8", category: "verbs", en: "Listen", es: "Escuchar", emoji: "🎧", exampleEn: "Listen to the music.", exampleEs: "Escucha la música." },

  // Viajes y Ciudad
  { id: "trav-1", category: "travel", en: "Train", es: "Tren", emoji: "🚆", exampleEn: "The train arrives at ten.", exampleEs: "El tren llega a las diez." },
  { id: "trav-2", category: "travel", en: "Airport", es: "Aeropuerto", emoji: "✈️", exampleEn: "We are going to the airport.", exampleEs: "Vamos al aeropuerto." },
  { id: "trav-3", category: "travel", en: "Map", es: "Mapa", emoji: "🗺️", exampleEn: "I need a map of the city.", exampleEs: "Necesito un mapa de la ciudad." },
  { id: "trav-4", category: "travel", en: "Hotel", es: "Hotel", emoji: "🏨", exampleEn: "The hotel is near the beach.", exampleEs: "El hotel está cerca de la playa." },
  { id: "trav-5", category: "travel", en: "Ticket", es: "Boleto", emoji: "🎫", exampleEn: "Here is my bus ticket.", exampleEs: "Aquí está mi boleto de autobús." },
  { id: "trav-6", category: "travel", en: "Street", es: "Calle", emoji: "🛣️", exampleEn: "Turn left on the next street.", exampleEs: "Gira a la izquierda en la siguiente calle." },
  { id: "trav-7", category: "travel", en: "Bag", es: "Bolso / Maleta", emoji: "🎒", exampleEn: "My bag is very heavy.", exampleEs: "Mi maleta está muy pesada." },
  { id: "trav-8", category: "travel", en: "Beach", es: "Playa", emoji: "🏖️", exampleEn: "Let's go to the beach!", exampleEs: "¡Vamos a la playa!" }
];

const CATEGORIES = [
  { id: "all", label: "Todas", emoji: "🌈" },
  { id: "animals", label: "Animales", emoji: "🐾" },
  { id: "food", label: "Comida", emoji: "🍎" },
  { id: "home", label: "Casa", emoji: "🏠" },
  { id: "verbs", label: "Verbos", emoji: "⚡" },
  { id: "travel", label: "Viajes", emoji: "✈️" }
];
