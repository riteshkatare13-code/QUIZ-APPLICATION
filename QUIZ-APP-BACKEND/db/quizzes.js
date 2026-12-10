const { v4: uuid } = require("uuid");

const quizzes = [
  {
    id: uuid(),
    category: "Marvel",
    image: "/images/marvel.png",
    video: "/videos/marvel.mp4",
    type: "Marvel STACK",
    description: "Marvel quiz competition",
    quiz: [
      {
        id: uuid(),
        question: "What is the name of assistant of Tony Stark ? ",
        options: [
          { id: uuid(), option: "Natasha Romanoff", isCorrect: false },
          { id: uuid(), option: "Charlie Vegan", isCorrect: false },
          { id: uuid(), option: "Pepper", isCorrect: true },
          { id: uuid(), option: "Steve Rogers", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which Marvel Character Died in Avengers Endgame ?",
        options: [
          { id: uuid(), option: "Captain America", isCorrect: false },
          { id: uuid(), option: "Hulk", isCorrect: false },
          { id: uuid(), option: "Black Panther", isCorrect: false },
          { id: uuid(), option: "Iron Man", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Which Marvel Character knowingly named as Black Widow ?",
        options: [
          { id: uuid(), option: "Steve Rogers", isCorrect: false },
          { id: uuid(), option: "Natasha Romanoff", isCorrect: true },
          { id: uuid(), option: "Dr. Banner", isCorrect: false },
          { id: uuid(), option: "Peter Parker", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Black Panther is set in which fictional country ?",
        options: [
          { id: uuid(), option: "Wakanda", isCorrect: true },
          { id: uuid(), option: "Jakanda", isCorrect: false },
          { id: uuid(), option: "Takanda", isCorrect: false },
          { id: uuid(), option: "Kikanda", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Geography",
    image: "https://images.pexels.com/photos/33415524/pexels-photo-33415524.jpeg",
    video: "/videos/geography.mp4",
    type: "Geography STACK",
    description: "Geography quiz competition",
    quiz: [
      {
        id: uuid(),
        question: "India is located in which continent ? ",
        options: [
          { id: uuid(), option: "Asia", isCorrect: true },
          { id: uuid(), option: "Europe", isCorrect: false },
          { id: uuid(), option: "Africa", isCorrect: false },
          { id: uuid(), option: "South America", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which is longest river in the world?",
        options: [
          { id: uuid(), option: "Amazon River", isCorrect: false },
          { id: uuid(), option: "Black Sea", isCorrect: false },
          { id: uuid(), option: "Nile River", isCorrect: true },
          { id: uuid(), option: "Red Sea", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which of following country is land locked?",
        options: [
          { id: uuid(), option: "India", isCorrect: false },
          { id: uuid(), option: "Switzerland", isCorrect: true },
          { id: uuid(), option: "Sri lanka", isCorrect: false },
          { id: uuid(), option: "Brazil", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which country capital is Tehran ?",
        options: [
          { id: uuid(), option: "Saudi Arab", isCorrect: false },
          { id: uuid(), option: "Iran", isCorrect: true },
          { id: uuid(), option: "Kuwait", isCorrect: false },
          { id: uuid(), option: "Qatar", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "History",
    image: "https://www.ivyscholars.com/wp-content/uploads/2025/09/Where-to-Publish-History-Research-1024x683.jpg",
    video: "/videos/history.mp4",
    type: "History STACK",
    description: "Travel through time.",
    quiz: [
      {
        id: uuid(),
        question: "Who was the first emperor of the Roman Empire?",
        options: [
          { id: uuid(), option: "Julius Caesar", isCorrect: false },
          { id: uuid(), option: "Nero", isCorrect: false },
          { id: uuid(), option: "Augustus", isCorrect: true },
          { id: uuid(), option: "Marcus Aurelius", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "In which year did World War II officially end?",
        options: [
          { id: uuid(), option: "1918", isCorrect: false },
          { id: uuid(), option: "1945", isCorrect: true },
          { id: uuid(), option: "1939", isCorrect: false },
          { id: uuid(), option: "1963", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which ancient civilization built the Great Pyramid of Giza?",
        options: [
          { id: uuid(), option: "The Romans", isCorrect: false },
          { id: uuid(), option: "The Greeks", isCorrect: false },
          { id: uuid(), option: "The Egyptians", isCorrect: true },
          { id: uuid(), option: "The Mayans", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Who was the legendary queen of ancient Egypt famous for her relationship with Mark Antony?",
        options: [
          { id: uuid(), option: "Nefertiti", isCorrect: false },
          { id: uuid(), option: "Cleopatra", isCorrect: true },
          { id: uuid(), option: "Hatshepsut", isCorrect: false },
          { id: uuid(), option: "Isis", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Space",
    image: "https://plus.unsplash.com/premium_vector-1721580275786-984c59271435?q=80&w=1083&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    video: "/videos/space.mp4",
    type: "Space STACK",
    description: "Journey across the cosmos .",
    quiz: [
      {
        id: uuid(),
        question: "Which planet in our solar system is famously nicknamed the Red Planet?",
        options: [
          { id: uuid(), option: "Venus", isCorrect: false },
          { id: uuid(), option: "Jupiter", isCorrect: false },
          { id: uuid(), option: "Mars", isCorrect: true },
          { id: uuid(), option: "Saturn", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the largest planet in our solar system?",
        options: [
          { id: uuid(), option: "Earth", isCorrect: false },
          { id: uuid(), option: "Saturn", isCorrect: false },
          { id: uuid(), option: "Jupiter", isCorrect: true },
          { id: uuid(), option: "Neptune", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What type of celestial object possesses a gravitational pull so strong that light cannot escape?",
        options: [
          { id: uuid(), option: "Supernova", isCorrect: false },
          { id: uuid(), option: "Black Hole", isCorrect: true },
          { id: uuid(), option: "White Dwarf", isCorrect: false },
          { id: uuid(), option: "Asteroid", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the name of our home spiral galaxy?",
        options: [
          { id: uuid(), option: "Andromeda", isCorrect: false },
          { id: uuid(), option: "The Milky Way", isCorrect: true },
          { id: uuid(), option: "Sombrero Galaxy", isCorrect: false },
          { id: uuid(), option: "Triangulum", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Sports",
    image: "https://images.unsplash.com/vector-1780710771731-c275b7c5b8be?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    video: "/videos/sports.mp4",
    type: "Sports STACK",
    description: "Test your Sports memory .",
    quiz: [
      {
        id: uuid(),
        question: "How many standard players from one team are on the pitch during a soccer match?",
        options: [
          { id: uuid(), option: "9", isCorrect: false },
          { id: uuid(), option: "10", isCorrect: false },
          { id: uuid(), option: "11", isCorrect: true },
          { id: uuid(), option: "12", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "How often are the Olympic Games celebrated globally?",
        options: [
          { id: uuid(), option: "Every 2 years", isCorrect: false },
          { id: uuid(), option: "Every 4 years", isCorrect: true },
          { id: uuid(), option: "Every 5 years", isCorrect: false },
          { id: uuid(), option: "Annually", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which country won the historic 2022 FIFA Men's World Cup trophy?",
        options: [
          { id: uuid(), option: "France", isCorrect: false },
          { id: uuid(), option: "Brazil", isCorrect: false },
          { id: uuid(), option: "Argentina", isCorrect: true },
          { id: uuid(), option: "Croatia", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which sport uses the terms 'birdie', 'eagle', and 'bogey'?",
        options: [
          { id: uuid(), option: "Tennis", isCorrect: false },
          { id: uuid(), option: "Golf", isCorrect: true },
          { id: uuid(), option: "Cricket", isCorrect: false },
          { id: uuid(), option: "Baseball", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Science",
    image: "/images/science.png",
    video: "/videos/science.mp4",
    type: "Science STACK",
    description: "Explore how the world works.",
    quiz: [
      {
        id: uuid(),
        question: "What is the chemical formula of water?",
        options: [
          { id: uuid(), option: "O2", isCorrect: false },
          { id: uuid(), option: "NaCl", isCorrect: false },
          { id: uuid(), option: "CO2", isCorrect: false },
          { id: uuid(), option: "H2O", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Which gas do plants absorb from the air for photosynthesis?",
        options: [
          { id: uuid(), option: "Carbon dioxide", isCorrect: true },
          { id: uuid(), option: "Hydrogen", isCorrect: false },
          { id: uuid(), option: "Nitrogen", isCorrect: false },
          { id: uuid(), option: "Oxygen", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the hardest natural substance on Earth?",
        options: [
          { id: uuid(), option: "Diamond", isCorrect: true },
          { id: uuid(), option: "Gold", isCorrect: false },
          { id: uuid(), option: "Iron", isCorrect: false },
          { id: uuid(), option: "Quartz", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the central part of an atom called?",
        options: [
          { id: uuid(), option: "Membrane", isCorrect: false },
          { id: uuid(), option: "Orbit", isCorrect: false },
          { id: uuid(), option: "Nucleus", isCorrect: true },
          { id: uuid(), option: "Electron", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Technology",
    image: "/images/tech.jpg",
    video: "/videos/technology.mp4",
    type: "Technology STACK",
    description: "Bits, bytes and beyond.",
    quiz: [
      {
        id: uuid(),
        question: "What does CPU stand for?",
        options: [
          { id: uuid(), option: "Central Program Utility", isCorrect: false },
          { id: uuid(), option: "Core Processing Update", isCorrect: false },
          { id: uuid(), option: "Computer Personal Unit", isCorrect: false },
          { id: uuid(), option: "Central Processing Unit", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Which company develops the Android operating system?",
        options: [
          { id: uuid(), option: "Microsoft", isCorrect: false },
          { id: uuid(), option: "Apple", isCorrect: false },
          { id: uuid(), option: "Google", isCorrect: true },
          { id: uuid(), option: "Nokia", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What does HTML stand for?",
        options: [
          { id: uuid(), option: "HyperTool Markup Logic", isCorrect: false },
          { id: uuid(), option: "HighText Machine Language", isCorrect: false },
          { id: uuid(), option: "HyperText Markup Language", isCorrect: true },
          { id: uuid(), option: "Hyperlink Text Mode Language", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which of these is a JavaScript library for building user interfaces?",
        options: [
          { id: uuid(), option: "React", isCorrect: true },
          { id: uuid(), option: "Flask", isCorrect: false },
          { id: uuid(), option: "Django", isCorrect: false },
          { id: uuid(), option: "Laravel", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Animals",
    image: "/images/animals.png",
    video: "/videos/animals.mp4",
    type: "Animals STACK",
    description: "Wild facts from the animal kingdom.",
    quiz: [
      {
        id: uuid(),
        question: "What is the largest mammal in the world?",
        options: [
          { id: uuid(), option: "African elephant", isCorrect: false },
          { id: uuid(), option: "Blue whale", isCorrect: true },
          { id: uuid(), option: "Giraffe", isCorrect: false },
          { id: uuid(), option: "Hippopotamus", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which is the fastest land animal?",
        options: [
          { id: uuid(), option: "Leopard", isCorrect: false },
          { id: uuid(), option: "Lion", isCorrect: false },
          { id: uuid(), option: "Cheetah", isCorrect: true },
          { id: uuid(), option: "Horse", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "How many legs does a spider have?",
        options: [
          { id: uuid(), option: "12", isCorrect: false },
          { id: uuid(), option: "8", isCorrect: true },
          { id: uuid(), option: "6", isCorrect: false },
          { id: uuid(), option: "10", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which animal is known as the Ship of the Desert?",
        options: [
          { id: uuid(), option: "Donkey", isCorrect: false },
          { id: uuid(), option: "Horse", isCorrect: false },
          { id: uuid(), option: "Camel", isCorrect: true },
          { id: uuid(), option: "Elephant", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Literature",
    image: "/images/literature.jpg",
    video: "/videos/literature.mp4",
    type: "Literature STACK",
    description: "Test your reading list.",
    quiz: [
      {
        id: uuid(),
        question: "Who wrote the play Romeo and Juliet?",
        options: [
          { id: uuid(), option: "William Shakespeare", isCorrect: true },
          { id: uuid(), option: "Leo Tolstoy", isCorrect: false },
          { id: uuid(), option: "Charles Dickens", isCorrect: false },
          { id: uuid(), option: "Mark Twain", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Who wrote the Harry Potter book series?",
        options: [
          { id: uuid(), option: "Suzanne Collins", isCorrect: false },
          { id: uuid(), option: "C.S. Lewis", isCorrect: false },
          { id: uuid(), option: "Roald Dahl", isCorrect: false },
          { id: uuid(), option: "J.K. Rowling", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Who wrote India's national anthem, Jana Gana Mana?",
        options: [
          { id: uuid(), option: "Mahatma Gandhi", isCorrect: false },
          { id: uuid(), option: "Sarojini Naidu", isCorrect: false },
          { id: uuid(), option: "Premchand", isCorrect: false },
          { id: uuid(), option: "Rabindranath Tagore", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Who is the author of the novel Pride and Prejudice?",
        options: [
          { id: uuid(), option: "Jane Austen", isCorrect: true },
          { id: uuid(), option: "Emily Bronte", isCorrect: false },
          { id: uuid(), option: "Virginia Woolf", isCorrect: false },
          { id: uuid(), option: "George Eliot", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Mathematics",
    image: "/images/mathematics.jpg",
    video: "/videos/maths.mp4",
    type: "Mathematics STACK",
    description: "Numbers, shapes and logic.",
    quiz: [
      {
        id: uuid(),
        question: "What is the value of pi to two decimal places?",
        options: [
          { id: uuid(), option: "3.14", isCorrect: true },
          { id: uuid(), option: "3.41", isCorrect: false },
          { id: uuid(), option: "3.12", isCorrect: false },
          { id: uuid(), option: "3.18", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the square root of 144?",
        options: [
          { id: uuid(), option: "14", isCorrect: false },
          { id: uuid(), option: "13", isCorrect: false },
          { id: uuid(), option: "11", isCorrect: false },
          { id: uuid(), option: "12", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "What is the sum of the interior angles of a triangle?",
        options: [
          { id: uuid(), option: "360 degrees", isCorrect: false },
          { id: uuid(), option: "270 degrees", isCorrect: false },
          { id: uuid(), option: "180 degrees", isCorrect: true },
          { id: uuid(), option: "90 degrees", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is 15% of 200?",
        options: [
          { id: uuid(), option: "20", isCorrect: false },
          { id: uuid(), option: "30", isCorrect: true },
          { id: uuid(), option: "15", isCorrect: false },
          { id: uuid(), option: "25", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Movies",
    image: "/images/movies.jpg",
    video: "/videos/movies.mp4",
    type: "Movies STACK",
    description: "Lights, camera, quiz!",
    quiz: [
      {
        id: uuid(),
        question: "Who directed the 1997 film Titanic?",
        options: [
          { id: uuid(), option: "Steven Spielberg", isCorrect: false },
          { id: uuid(), option: "Christopher Nolan", isCorrect: false },
          { id: uuid(), option: "James Cameron", isCorrect: true },
          { id: uuid(), option: "Ridley Scott", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "In which animated film does a lion cub named Simba appear?",
        options: [
          { id: uuid(), option: "The Lion King", isCorrect: true },
          { id: uuid(), option: "Madagascar", isCorrect: false },
          { id: uuid(), option: "Jungle Book", isCorrect: false },
          { id: uuid(), option: "Tarzan", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which song from the film RRR won the Oscar for Best Original Song in 2023?",
        options: [
          { id: uuid(), option: "Naatu Naatu", isCorrect: true },
          { id: uuid(), option: "Chaiyya Chaiyya", isCorrect: false },
          { id: uuid(), option: "Kesariya", isCorrect: false },
          { id: uuid(), option: "Jai Ho", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Who directed the 2010 film Inception?",
        options: [
          { id: uuid(), option: "Christopher Nolan", isCorrect: true },
          { id: uuid(), option: "Quentin Tarantino", isCorrect: false },
          { id: uuid(), option: "David Fincher", isCorrect: false },
          { id: uuid(), option: "Martin Scorsese", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "India GK",
    image: "/images/INDIAN_GK.jpg",
    video: "/videos/INDIAN_GK.mp4",
    type: "India GK STACK",
    description: "How well do you know India?",
    quiz: [
      {
        id: uuid(),
        question: "What is the capital of India?",
        options: [
          { id: uuid(), option: "Kolkata", isCorrect: false },
          { id: uuid(), option: "New Delhi", isCorrect: true },
          { id: uuid(), option: "Mumbai", isCorrect: false },
          { id: uuid(), option: "Chennai", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which is the national animal of India?",
        options: [
          { id: uuid(), option: "Leopard", isCorrect: false },
          { id: uuid(), option: "Bengal tiger", isCorrect: true },
          { id: uuid(), option: "Lion", isCorrect: false },
          { id: uuid(), option: "Elephant", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which river is considered the holiest in India?",
        options: [
          { id: uuid(), option: "Narmada", isCorrect: false },
          { id: uuid(), option: "Godavari", isCorrect: false },
          { id: uuid(), option: "Krishna", isCorrect: false },
          { id: uuid(), option: "Ganga", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "In which year did India gain independence?",
        options: [
          { id: uuid(), option: "1942", isCorrect: false },
          { id: uuid(), option: "1947", isCorrect: true },
          { id: uuid(), option: "1950", isCorrect: false },
          { id: uuid(), option: "1935", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Food",
    image: "/images/food.jpg",
    video: "/videos/food.mp4",
    type: "Food STACK",
    description: "A tasty trivia round.",
    quiz: [
      {
        id: uuid(),
        question: "Which country is the birthplace of pizza?",
        options: [
          { id: uuid(), option: "Italy", isCorrect: true },
          { id: uuid(), option: "France", isCorrect: false },
          { id: uuid(), option: "Spain", isCorrect: false },
          { id: uuid(), option: "Greece", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the main ingredient of guacamole?",
        options: [
          { id: uuid(), option: "Avocado", isCorrect: true },
          { id: uuid(), option: "Tomato", isCorrect: false },
          { id: uuid(), option: "Cucumber", isCorrect: false },
          { id: uuid(), option: "Peas", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which grain is traditionally used in sushi?",
        options: [
          { id: uuid(), option: "Wheat", isCorrect: false },
          { id: uuid(), option: "Rice", isCorrect: true },
          { id: uuid(), option: "Barley", isCorrect: false },
          { id: uuid(), option: "Oats", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which spice is the most expensive by weight?",
        options: [
          { id: uuid(), option: "Saffron", isCorrect: true },
          { id: uuid(), option: "Black pepper", isCorrect: false },
          { id: uuid(), option: "Cinnamon", isCorrect: false },
          { id: uuid(), option: "Turmeric", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Music",
    image: "/images/music.jpg",
    video: "/videos/music.mp4",
    type: "Music STACK",
    description: "Hit the right note.",
    quiz: [
      {
        id: uuid(),
        question: "How many strings does a standard guitar have?",
        options: [
          { id: uuid(), option: "8", isCorrect: false },
          { id: uuid(), option: "5", isCorrect: false },
          { id: uuid(), option: "4", isCorrect: false },
          { id: uuid(), option: "6", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Who is famously known as the King of Pop?",
        options: [
          { id: uuid(), option: "Prince", isCorrect: false },
          { id: uuid(), option: "Elvis Presley", isCorrect: false },
          { id: uuid(), option: "Michael Jackson", isCorrect: true },
          { id: uuid(), option: "Justin Bieber", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which instrument has black and white keys?",
        options: [
          { id: uuid(), option: "Flute", isCorrect: false },
          { id: uuid(), option: "Violin", isCorrect: false },
          { id: uuid(), option: "Piano", isCorrect: true },
          { id: uuid(), option: "Drums", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Who composed the Fifth Symphony with its famous four-note opening?",
        options: [
          { id: uuid(), option: "Bach", isCorrect: false },
          { id: uuid(), option: "Beethoven", isCorrect: true },
          { id: uuid(), option: "Mozart", isCorrect: false },
          { id: uuid(), option: "Chopin", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Mythology",
    image: "/images/mythology.jpg",
    video: "/videos/mythology.mp4",
    type: "Mythology STACK",
    description: "Gods, heroes and legends.",
    quiz: [
      {
        id: uuid(),
        question: "Who is the king of the gods in Greek mythology?",
        options: [
          { id: uuid(), option: "Hades", isCorrect: false },
          { id: uuid(), option: "Zeus", isCorrect: true },
          { id: uuid(), option: "Ares", isCorrect: false },
          { id: uuid(), option: "Apollo", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which Greek goddess is associated with wisdom?",
        options: [
          { id: uuid(), option: "Artemis", isCorrect: false },
          { id: uuid(), option: "Hera", isCorrect: false },
          { id: uuid(), option: "Athena", isCorrect: true },
          { id: uuid(), option: "Aphrodite", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Who is the Greek god of the sea?",
        options: [
          { id: uuid(), option: "Dionysus", isCorrect: false },
          { id: uuid(), option: "Hephaestus", isCorrect: false },
          { id: uuid(), option: "Poseidon", isCorrect: true },
          { id: uuid(), option: "Hermes", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the name of the winged horse in Greek mythology?",
        options: [
          { id: uuid(), option: "Griffin", isCorrect: false },
          { id: uuid(), option: "Pegasus", isCorrect: true },
          { id: uuid(), option: "Centaur", isCorrect: false },
          { id: uuid(), option: "Minotaur", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Human Body",
    image: "/images/human_body.jpg",
    video: "/videos/human_body.mp4",
    type: "Human Body STACK",
    description: "Know your own anatomy.",
    quiz: [
      {
        id: uuid(),
        question: "How many bones does an adult human body have?",
        options: [
          { id: uuid(), option: "250", isCorrect: false },
          { id: uuid(), option: "206", isCorrect: true },
          { id: uuid(), option: "300", isCorrect: false },
          { id: uuid(), option: "180", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the largest organ of the human body?",
        options: [
          { id: uuid(), option: "Heart", isCorrect: false },
          { id: uuid(), option: "Lungs", isCorrect: false },
          { id: uuid(), option: "Liver", isCorrect: false },
          { id: uuid(), option: "Skin", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Which organ pumps blood around the body?",
        options: [
          { id: uuid(), option: "Brain", isCorrect: false },
          { id: uuid(), option: "Stomach", isCorrect: false },
          { id: uuid(), option: "Kidney", isCorrect: false },
          { id: uuid(), option: "Heart", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Which blood cells carry oxygen?",
        options: [
          { id: uuid(), option: "Platelets", isCorrect: false },
          { id: uuid(), option: "White blood cells", isCorrect: false },
          { id: uuid(), option: "Plasma", isCorrect: false },
          { id: uuid(), option: "Red blood cells", isCorrect: true },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Cars",
    image: "/images/car.jpg",
    video: "/videos/car.mp4",
    type: "Cars STACK",
    description: "Start your engines.",
    quiz: [
      {
        id: uuid(),
        question: "Which company makes the Mustang?",
        options: [
          { id: uuid(), option: "BMW", isCorrect: false },
          { id: uuid(), option: "Toyota", isCorrect: false },
          { id: uuid(), option: "Ford", isCorrect: true },
          { id: uuid(), option: "Chevrolet", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "In which country is Toyota headquartered?",
        options: [
          { id: uuid(), option: "Japan", isCorrect: true },
          { id: uuid(), option: "South Korea", isCorrect: false },
          { id: uuid(), option: "Germany", isCorrect: false },
          { id: uuid(), option: "United States", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What does EV stand for in the car industry?",
        options: [
          { id: uuid(), option: "Express Vehicle", isCorrect: false },
          { id: uuid(), option: "Engine Valve", isCorrect: false },
          { id: uuid(), option: "Electric Vehicle", isCorrect: true },
          { id: uuid(), option: "Energy Volt", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which company produces the Model S?",
        options: [
          { id: uuid(), option: "Audi", isCorrect: false },
          { id: uuid(), option: "Honda", isCorrect: false },
          { id: uuid(), option: "Tesla", isCorrect: true },
          { id: uuid(), option: "Volvo", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Art",
    image: "/images/art.png",
    video: "/videos/art.mp4",
    type: "Art STACK",
    description: "A gallery of questions.",
    quiz: [
      {
        id: uuid(),
        question: "Who painted the Mona Lisa?",
        options: [
          { id: uuid(), option: "Leonardo da Vinci", isCorrect: true },
          { id: uuid(), option: "Raphael", isCorrect: false },
          { id: uuid(), option: "Picasso", isCorrect: false },
          { id: uuid(), option: "Michelangelo", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Who painted The Starry Night?",
        options: [
          { id: uuid(), option: "Vincent van Gogh", isCorrect: true },
          { id: uuid(), option: "Salvador Dali", isCorrect: false },
          { id: uuid(), option: "Claude Monet", isCorrect: false },
          { id: uuid(), option: "Rembrandt", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Mixing blue and yellow paint gives which colour?",
        options: [
          { id: uuid(), option: "Orange", isCorrect: false },
          { id: uuid(), option: "Purple", isCorrect: false },
          { id: uuid(), option: "Green", isCorrect: true },
          { id: uuid(), option: "Brown", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "In which city is the Louvre museum located?",
        options: [
          { id: uuid(), option: "London", isCorrect: false },
          { id: uuid(), option: "Paris", isCorrect: true },
          { id: uuid(), option: "Rome", isCorrect: false },
          { id: uuid(), option: "Madrid", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Dinosaurs",
    image: "/images/dianasour.jpg",
    video: "/videos/dianasour.mp4",
    type: "Dinosaurs STACK",
    description: "Back to the Mesozoic.",
    quiz: [
      {
        id: uuid(),
        question: "Which dinosaur's name means tyrant lizard king?",
        options: [
          { id: uuid(), option: "Tyrannosaurus rex", isCorrect: true },
          { id: uuid(), option: "Allosaurus", isCorrect: false },
          { id: uuid(), option: "Velociraptor", isCorrect: false },
          { id: uuid(), option: "Stegosaurus", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "Which dinosaur had three horns on its face?",
        options: [
          { id: uuid(), option: "Diplodocus", isCorrect: false },
          { id: uuid(), option: "Spinosaurus", isCorrect: false },
          { id: uuid(), option: "Ankylosaurus", isCorrect: false },
          { id: uuid(), option: "Triceratops", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "About how many million years ago did the non-avian dinosaurs go extinct?",
        options: [
          { id: uuid(), option: "66", isCorrect: true },
          { id: uuid(), option: "500", isCorrect: false },
          { id: uuid(), option: "250", isCorrect: false },
          { id: uuid(), option: "6", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What are scientists who study fossils called?",
        options: [
          { id: uuid(), option: "Geologists", isCorrect: false },
          { id: uuid(), option: "Paleontologists", isCorrect: true },
          { id: uuid(), option: "Archaeologists", isCorrect: false },
          { id: uuid(), option: "Biologists", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: uuid(),
    category: "Currencies",
    image: "/images/currencies.jpg",
    video: "/videos/currencies.mp4",
    type: "Currencies STACK",
    description: "Money around the world.",
    quiz: [
      {
        id: uuid(),
        question: "What is the currency of Japan?",
        options: [
          { id: uuid(), option: "Yen", isCorrect: true },
          { id: uuid(), option: "Won", isCorrect: false },
          { id: uuid(), option: "Baht", isCorrect: false },
          { id: uuid(), option: "Yuan", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the currency of the United Kingdom?",
        options: [
          { id: uuid(), option: "Pound sterling", isCorrect: true },
          { id: uuid(), option: "Dollar", isCorrect: false },
          { id: uuid(), option: "Euro", isCorrect: false },
          { id: uuid(), option: "Franc", isCorrect: false },
        ],
      },
      {
        id: uuid(),
        question: "What is the currency of India?",
        options: [
          { id: uuid(), option: "Dinar", isCorrect: false },
          { id: uuid(), option: "Rupiah", isCorrect: false },
          { id: uuid(), option: "Taka", isCorrect: false },
          { id: uuid(), option: "Rupee", isCorrect: true },
        ],
      },
      {
        id: uuid(),
        question: "Which currency is used in Germany?",
        options: [
          { id: uuid(), option: "Zloty", isCorrect: false },
          { id: uuid(), option: "Krone", isCorrect: false },
          { id: uuid(), option: "Mark", isCorrect: false },
          { id: uuid(), option: "Euro", isCorrect: true },
        ],
      },
    ],
  },
];

module.exports = quizzes;