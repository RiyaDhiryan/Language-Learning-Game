// Sample questions for the Language Learning Game
// In a real app, this would be expanded with more questions and possibly fetched from a backend

const questions = {
  English: {
    Beginner: [
      { question: "What is the color of the sky?", options: ["Blue", "Green", "Red", "Yellow"], answer: 0 },
      { question: "How many legs does a cat have?", options: ["2", "4", "6", "8"], answer: 1 },
      { question: "What do we use to eat soup?", options: ["Fork", "Knife", "Spoon", "Plate"], answer: 2 },
      { question: "What is the opposite of hot?", options: ["Cold", "Warm", "Wet", "Dry"], answer: 0 },
      { question: "What animal says 'meow'?", options: ["Dog", "Cat", "Cow", "Duck"], answer: 1 },
      { question: "What is 2 + 2?", options: ["3", "4", "5", "6"], answer: 1 },
      { question: "What do we wear on our feet?", options: ["Hat", "Shirt", "Shoes", "Pants"], answer: 2 },
      { question: "What is the color of grass?", options: ["Blue", "Green", "Red", "Yellow"], answer: 1 },
      { question: "How many fingers do you have on one hand?", options: ["3", "4", "5", "6"], answer: 2 },
      { question: "What do bees make?", options: ["Milk", "Honey", "Bread", "Cheese"], answer: 1 }
    ],
    Intermediate: [
      { question: "What is the past tense of 'go'?", options: ["Went", "Gone", "Going", "Goes"], answer: 0 },
      { question: "Which word is a synonym for 'happy'?", options: ["Sad", "Joyful", "Angry", "Tired"], answer: 1 },
      { question: "What is the plural of 'child'?", options: ["Childs", "Children", "Childes", "Childrens"], answer: 1 },
      { question: "Which sentence is correct?", options: ["I goed to school.", "I went to school.", "I go to school.", "I going to school."], answer: 1 },
      { question: "What does 'beneath' mean?", options: ["Above", "Below", "Beside", "Between"], answer: 1 },
      { question: "Choose the correct spelling.", options: ["Recieve", "Receive", "Receeve", "Recive"], answer: 1 },
      { question: "What is an antonym for 'brave'?", options: ["Cowardly", "Bold", "Fearless", "Daring"], answer: 0 },
      { question: "Which word is a noun?", options: ["Run", "Quickly", "House", "Beautiful"], answer: 2 },
      { question: "What is the comparative form of 'good'?", options: ["Gooder", "Better", "Best", "Goodest"], answer: 1 },
      { question: "Which preposition fits: 'The book is ___ the table.'?", options: ["In", "On", "At", "With"], answer: 1 }
    ],
    Hard: [
      { question: "What is the meaning of 'ubiquitous'?", options: ["Rare", "Present everywhere", "Hidden", "Unique"], answer: 1 },
      { question: "Which word is a palindrome?", options: ["Radar", "Table", "House", "Car"], answer: 0 },
      { question: "What is the superlative of 'bad'?", options: ["Badder", "Worse", "Worst", "Badest"], answer: 2 },
      { question: "Identify the oxymoron.", options: ["Jumbo shrimp", "Honest thief", "Both", "Neither"], answer: 0 },
      { question: "What does 'ephemeral' mean?", options: ["Eternal", "Short-lived", "Bright", "Dark"], answer: 1 },
      { question: "Which is a metaphor?", options: ["Time is money.", "He ran like the wind.", "Both", "Neither"], answer: 0 },
      { question: "What is 'onomatopoeia'?", options: ["Rhyme", "Repetition", "Sound words", "Alliteration"], answer: 2 },
      { question: "Choose the correct idiom.", options: ["Break a leg", "Break a arm", "Break a foot", "Break a hand"], answer: 0 },
      { question: "What is the passive voice of 'They built the house'?", options: ["The house was built by them.", "The house built them.", "They were built the house.", "The house builds them."], answer: 0 },
      { question: "Which word means 'fear of heights'?", options: ["Acrophobia", "Agoraphobia", "Claustrophobia", "Hydrophobia"], answer: 0 }
    ]
  },
  Hindi: {
    Beginner: [
      { question: "What is 'sky' in Hindi?", options: ["आकाश", "पृथ्वी", "पानी", "आग"], answer: 0 },
      { question: "How do you say 'cat' in Hindi?", options: ["कुत्ता", "बिल्ली", "गाय", "बकरी"], answer: 1 },
      { question: "What is 'water' in Hindi?", options: ["दूध", "पानी", "चाय", "कॉफ़ी"], answer: 1 },
      { question: "How many legs does a dog have?", options: ["2", "4", "6", "8"], answer: 1 },
      { question: "What is 'red' in Hindi?", options: ["नीला", "लाल", "हरा", "पीला"], answer: 1 },
      { question: "What do we use to drink?", options: ["कटोरी", "गिलास", "प्लेट", "काँटा"], answer: 1 },
      { question: "What is 'sun' in Hindi?", options: ["चाँद", "सूरज", "तारा", "बादल"], answer: 1 },
      { question: "How do you say 'hello' in Hindi?", options: ["नमस्ते", "धन्यवाद", "क्षमा करें", "अलविदा"], answer: 0 },
      { question: "What is 'one' in Hindi?", options: ["दो", "तीन", "एक", "चार"], answer: 2 },
      { question: "What is 'food' in Hindi?", options: ["पानी", "खाना", "कपड़ा", "घर"], answer: 1 }
    ],
    Intermediate: [
      { question: "What is the Hindi word for 'school'?", options: ["स्कूल", "घर", "बाजार", "पार्क"], answer: 0 },
      { question: "How do you say 'I am going' in Hindi?", options: ["मैं जा रहा हूँ", "मैं गया", "मैं जाऊँगा", "मैं जाता हूँ"], answer: 0 },
      { question: "What is 'brother' in Hindi?", options: ["बहन", "भाई", "माँ", "पिता"], answer: 1 },
      { question: "Which is correct: 'मैं खाना खाता हूँ' or 'मैं खाना खाती हूँ' for a boy?", options: ["First", "Second", "Both", "Neither"], answer: 0 },
      { question: "What does 'नमस्ते' mean?", options: ["Thank you", "Hello", "Sorry", "Goodbye"], answer: 1 },
      { question: "How to say 'What is your name?' in Hindi?", options: ["आपका नाम क्या है?", "आप कहाँ से हैं?", "आप क्या करते हैं?", "आप कैसे हैं?"], answer: 0 },
      { question: "What is 'book' in Hindi?", options: ["किताब", "पेन", "कॉपी", "बैग"], answer: 0 },
      { question: "Choose the correct sentence.", options: ["मैं स्कूल जाता हूँ।", "मैं स्कूल जाती हूँ।", "मैं स्कूल जाएँगे।", "मैं स्कूल जाएगी।"], answer: 0 },
      { question: "What is 'teacher' in Hindi?", options: ["छात्र", "अध्यापक", "डॉक्टर", "इंजीनियर"], answer: 1 },
      { question: "How do you say 'Thank you' in Hindi?", options: ["नमस्ते", "धन्यवाद", "क्षमा करें", "अलविदा"], answer: 1 }
    ],
    Hard: [
      { question: "What is the Hindi word for 'philosophy'?", options: ["दर्शन", "विज्ञान", "इतिहास", "साहित्य"], answer: 0 },
      { question: "Which is a correct Hindi proverb?", options: ["जैसे को तैसा", "जैसे की तैसी", "जैसे को वैसा", "जैसे की वैसी"], answer: 0 },
      { question: "What does 'सत्यमेव जयते' mean?", options: ["Truth alone triumphs", "Knowledge is power", "Unity in diversity", "Live and let live"], answer: 0 },
      { question: "Identify the correct Devanagari script order.", options: ["क ख ग घ ङ", "क ख ग ङ घ", "क ग ख घ ङ", "क घ ग ख ङ"], answer: 0 },
      { question: "What is 'काल' meaning in context?", options: ["Time", "Black", "Death", "All of the above"], answer: 3 },
      { question: "Which is a Sanskrit loanword in Hindi?", options: ["कंप्यूटर", "दर्शन", "फोन", "टीवी"], answer: 1 },
      { question: "What is the Hindi for 'democracy'?", options: ["लोकतंत्र", "राजतंत्र", "तानाशाही", "गणतंत्र"], answer: 0 },
      { question: "Choose the correct gender: 'लड़का' is ___ and 'लड़की' is ___.", options: ["Masculine, Feminine", "Feminine, Masculine", "Both Masculine", "Both Feminine"], answer: 0 },
      { question: "What does 'अहिंसा' mean?", options: ["Non-violence", "Peace", "Love", "Truth"], answer: 0 },
      { question: "Which is a correct Hindi idiom?", options: ["आँख मूँदना", "कान खोलना", "मुँह बंद करना", "हाथ उठाना"], answer: 2 }
    ]
  },
  French: {
    Beginner: [
      { question: "What is 'hello' in French?", options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"], answer: 0 },
      { question: "How do you say 'thank you' in French?", options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"], answer: 2 },
      { question: "What is 'water' in French?", options: ["Eau", "Lait", "Thé", "Café"], answer: 0 },
      { question: "How many legs does a cat have?", options: ["2", "4", "6", "8"], answer: 1 },
      { question: "What is 'red' in French?", options: ["Bleu", "Rouge", "Vert", "Jaune"], answer: 1 },
      { question: "What do we use to eat soup?", options: ["Fourchette", "Couteau", "Cuillère", "Assiette"], answer: 2 },
      { question: "What is 'sun' in French?", options: ["Lune", "Soleil", "Étoile", "Nuage"], answer: 1 },
      { question: "How do you say 'goodbye' in French?", options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"], answer: 1 },
      { question: "What is 'one' in French?", options: ["Deux", "Trois", "Un", "Quatre"], answer: 2 },
      { question: "What is 'food' in French?", options: ["Eau", "Nourriture", "Vêtement", "Maison"], answer: 1 }
    ],
    Intermediate: [
      { question: "What is 'school' in French?", options: ["École", "Maison", "Marché", "Parc"], answer: 0 },
      { question: "How do you say 'I am going' in French?", options: ["Je vais", "Je suis allé", "J'irai", "Je vais"], answer: 0 },
      { question: "What is 'brother' in French?", options: ["Sœur", "Frère", "Mère", "Père"], answer: 1 },
      { question: "Which is correct for 'I eat'?", options: ["Je mange", "Je manges", "Je mangent", "Je manger"], answer: 0 },
      { question: "What does 'Bonjour' mean?", options: ["Thank you", "Hello", "Sorry", "Goodbye"], answer: 1 },
      { question: "How to say 'What is your name?' in French?", options: ["Comment vous appelez-vous?", "D'où venez-vous?", "Que faites-vous?", "Comment allez-vous?"], answer: 0 },
      { question: "What is 'book' in French?", options: ["Livre", "Stylo", "Cahier", "Sac"], answer: 0 },
      { question: "Choose the correct sentence.", options: ["Je vais à l'école.", "Je vais à l'écoles.", "Je vais aux écoles.", "Je vais à l'écoles."], answer: 0 },
      { question: "What is 'teacher' in French?", options: ["Élève", "Professeur", "Docteur", "Ingénieur"], answer: 1 },
      { question: "How do you say 'Please' in French?", options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"], answer: 3 }
    ],
    Hard: [
      { question: "What is 'philosophy' in French?", options: ["Philosophie", "Science", "Histoire", "Littérature"], answer: 0 },
      { question: "Which is a French proverb?", options: ["Qui tôt se lève, loin va.", "Mieux vaut tard que jamais.", "Both", "Neither"], answer: 2 },
      { question: "What does 'Liberté, Égalité, Fraternité' mean?", options: ["Liberty, Equality, Fraternity", "Peace, Love, Unity", "Justice, Freedom, Brotherhood", "All of the above"], answer: 0 },
      { question: "Identify the correct French accent.", options: ["École", "Ecole", "Ècole", "Êcole"], answer: 0 },
      { question: "What is 'temps' meaning in context?", options: ["Time", "Weather", "Temple", "All of the above"], answer: 3 },
      { question: "Which is a loanword from French in English?", options: ["Bonjour", "Restaurant", "Merci", "All"], answer: 1 },
      { question: "What is 'démocratie' in French?", options: ["Démocratie", "Monarchie", "Dictature", "République"], answer: 0 },
      { question: "Choose the correct gender: 'Le garçon' is ___ and 'La fille' is ___.", options: ["Masculine, Feminine", "Feminine, Masculine", "Both Masculine", "Both Feminine"], answer: 0 },
      { question: "What does 'paix' mean?", options: ["Peace", "War", "Love", "Truth"], answer: 0 },
      { question: "Which is a correct French idiom?", options: ["Avoir le cafard", "Avoir le chat", "Avoir le chien", "Avoir le poisson"], answer: 0 }
    ]
  },
  Spanish: {
    Beginner: [
      { question: "What is 'hello' in Spanish?", options: ["Hola", "Adiós", "Gracias", "Por favor"], answer: 0 },
      { question: "How do you say 'thank you' in Spanish?", options: ["Hola", "Adiós", "Gracias", "Por favor"], answer: 2 },
      { question: "What is 'water' in Spanish?", options: ["Agua", "Leche", "Té", "Café"], answer: 0 },
      { question: "How many legs does a cat have?", options: ["2", "4", "6", "8"], answer: 1 },
      { question: "What is 'red' in Spanish?", options: ["Azul", "Rojo", "Verde", "Amarillo"], answer: 1 },
      { question: "What do we use to eat soup?", options: ["Tenedor", "Cuchillo", "Cuchara", "Plato"], answer: 2 },
      { question: "What is 'sun' in Spanish?", options: ["Luna", "Sol", "Estrella", "Nube"], answer: 1 },
      { question: "How do you say 'goodbye' in Spanish?", options: ["Hola", "Adiós", "Gracias", "Por favor"], answer: 1 },
      { question: "What is 'one' in Spanish?", options: ["Dos", "Tres", "Uno", "Cuatro"], answer: 2 },
      { question: "What is 'food' in Spanish?", options: ["Agua", "Comida", "Ropa", "Casa"], answer: 1 }
    ],
    Intermediate: [
      { question: "What is 'school' in Spanish?", options: ["Escuela", "Casa", "Mercado", "Parque"], answer: 0 },
      { question: "How do you say 'I am going' in Spanish?", options: ["Voy", "Fui", "Iré", "Voy"], answer: 0 },
      { question: "What is 'brother' in Spanish?", options: ["Hermana", "Hermano", "Madre", "Padre"], answer: 1 },
      { question: "Which is correct for 'I eat'?", options: ["Como", "Comes", "Come", "Comemos"], answer: 0 },
      { question: "What does 'Hola' mean?", options: ["Thank you", "Hello", "Sorry", "Goodbye"], answer: 1 },
      { question: "How to say 'What is your name?' in Spanish?", options: ["¿Cómo te llamas?", "¿De dónde eres?", "¿Qué haces?", "¿Cómo estás?"], answer: 0 },
      { question: "What is 'book' in Spanish?", options: ["Libro", "Bolígrafo", "Cuaderno", "Bolsa"], answer: 0 },
      { question: "Choose the correct sentence.", options: ["Voy a la escuela.", "Voy a las escuelas.", "Voy a la escuelas.", "Voy a las escuela."], answer: 0 },
      { question: "What is 'teacher' in Spanish?", options: ["Estudiante", "Profesor", "Doctor", "Ingeniero"], answer: 1 },
      { question: "How do you say 'Please' in Spanish?", options: ["Hola", "Adiós", "Gracias", "Por favor"], answer: 3 }
    ],
    Hard: [
      { question: "What is 'philosophy' in Spanish?", options: ["Filosofía", "Ciencia", "Historia", "Literatura"], answer: 0 },
      { question: "Which is a Spanish proverb?", options: ["Más vale tarde que nunca.", "Ojos que no ven, corazón que no siente.", "Both", "Neither"], answer: 2 },
      { question: "What does 'Libertad, Igualdad, Fraternidad' mean in Spanish context?", options: ["Liberty, Equality, Fraternity", "Peace, Love, Unity", "Justice, Freedom, Brotherhood", "All of the above"], answer: 0 },
      { question: "Identify the correct Spanish accent.", options: ["Escuela", "Escuela", "Èscuela", "Êscuela"], answer: 0 },
      { question: "What is 'tiempo' meaning in context?", options: ["Time", "Weather", "Temple", "All of the above"], answer: 3 },
      { question: "Which is a loanword from Spanish in English?", options: ["Hola", "Taco", "Gracias", "All"], answer: 1 },
      { question: "What is 'democracia' in Spanish?", options: ["Democracia", "Monarquía", "Dictadura", "República"], answer: 0 },
      { question: "Choose the correct gender: 'El niño' is ___ and 'La niña' is ___.", options: ["Masculine, Feminine", "Feminine, Masculine", "Both Masculine", "Both Feminine"], answer: 0 },
      { question: "What does 'paz' mean?", options: ["Peace", "War", "Love", "Truth"], answer: 0 },
      { question: "Which is a correct Spanish idiom?", options: ["Estar en las nubes", "Estar en las estrellas", "Estar en las lunas", "Estar en las soles"], answer: 0 }
    ]
  }
};

export default questions;
