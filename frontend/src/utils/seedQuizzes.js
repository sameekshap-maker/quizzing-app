import { db } from '../config/firebase';
import { collection, addDoc } from 'firebase/firestore';

const sampleQuizzes = [
  {
    title: "JavaScript Fundamentals",
    description: "Test your basic JavaScript knowledge",
    category: "Programming",
    difficulty: "easy",
    timeLimit: 5, // minutes
    totalQuestions: 5,
    questions: [
      {
        questionText: "What does 'let' keyword do in JavaScript?",
        options: [
          "Declares a constant",
          "Declares a variable",
          "Declares a function",
          "Declares a class"
        ],
        correctAnswer: 1
      },
      {
        questionText: "Which symbol is used for single-line comments?",
        options: ["//", "/*", "#", "--"],
        correctAnswer: 0
      },
      {
        questionText: "What is the result of: typeof null?",
        options: ["'null'", "'undefined'", "'object'", "'number'"],
        correctAnswer: 2
      },
      {
        questionText: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: 0
      },
      {
        questionText: "What is the correct way to write an arrow function?",
        options: [
          "function => {}",
          "() => {}",
          "=> () {}",
          "{}() =>"
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    title: "React Basics",
    description: "Fundamentals of React framework",
    category: "Web Development",
    difficulty: "medium",
    timeLimit: 10,
    totalQuestions: 5,
    questions: [
      {
        questionText: "What is JSX?",
        options: [
          "JavaScript Extension",
          "JavaScript XML",
          "Java Syntax Extension",
          "JavaScript XHTML"
        ],
        correctAnswer: 1
      },
      {
        questionText: "Which hook is used for side effects?",
        options: ["useState", "useEffect", "useContext", "useReducer"],
        correctAnswer: 1
      },
      {
        questionText: "What does 'props' stand for?",
        options: ["Properties", "Proposals", "Protocols", "Procedures"],
        correctAnswer: 0
      },
      {
        questionText: "How do you create a component in React?",
        options: [
          "function MyComponent() {}",
          "class MyComponent extends React.Component {}",
          "const MyComponent = () => {}",
          "All of the above"
        ],
        correctAnswer: 3
      },
      {
        questionText: "What is the virtual DOM?",
        options: [
          "A copy of the real DOM",
          "A programming concept",
          "A lightweight representation of the real DOM",
          "A database"
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    title: "HTML & CSS Basics",
    description: "Test your web fundamentals",
    category: "Web Development",
    difficulty: "easy",
    timeLimit: 8,
    totalQuestions: 5,
    questions: [
      {
        questionText: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Home Tool Markup Language",
          "Hyperlinks and Text Markup Language"
        ],
        correctAnswer: 0
      },
      {
        questionText: "Which CSS property controls text size?",
        options: ["font-size", "text-size", "font-style", "text-style"],
        correctAnswer: 0
      },
      {
        questionText: "What is the correct HTML for creating a hyperlink?",
        options: [
          "<a url='http://example.com'>",
          "<a href='http://example.com'>",
          "<link href='http://example.com'>",
          "<hyperlink>http://example.com</hyperlink>"
        ],
        correctAnswer: 1
      },
      {
        questionText: "Which property is used to change background color?",
        options: ["bgcolor", "background-color", "color", "bg-color"],
        correctAnswer: 1
      },
      {
        questionText: "What does CSS stand for?",
        options: [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style Sheets",
          "Colorful Style Sheets"
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    title: "JavaScript Fundamentals",
    description: "Test your basic JavaScript knowledge",
    category: "Programming",
    difficulty: "easy",
    timeLimit: 5, // minutes
    totalQuestions: 5,
    questions: [
      {
        questionText: "What does 'let' keyword do in JavaScript?",
        options: [
          "Declares a constant",
          "Declares a variable",
          "Declares a function",
          "Declares a class"
        ],
        correctAnswer: 1
      },
      {
        questionText: "Which symbol is used for single-line comments?",
        options: ["//", "/*", "#", "--"],
        correctAnswer: 0
      },
      {
        questionText: "What is the result of: typeof null?",
        options: ["'null'", "'undefined'", "'object'", "'number'"],
        correctAnswer: 2
      },
      {
        questionText: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: 0
      },
      {
        questionText: "What is the correct way to write an arrow function?",
        options: [
          "function => {}",
          "() => {}",
          "=> () {}",
          "{}() =>"
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    title: "JavaScript Fundamentals",
    description: "Test your basic JavaScript knowledge",
    category: "Programming",
    difficulty: "easy",
    timeLimit: 5, // minutes
    totalQuestions: 5,
    questions: [
      {
        questionText: "What does 'let' keyword do in JavaScript?",
        options: [
          "Declares a constant",
          "Declares a variable",
          "Declares a function",
          "Declares a class"
        ],
        correctAnswer: 1
      },
      {
        questionText: "Which symbol is used for single-line comments?",
        options: ["//", "/*", "#", "--"],
        correctAnswer: 0
      },
      {
        questionText: "What is the result of: typeof null?",
        options: ["'null'", "'undefined'", "'object'", "'number'"],
        correctAnswer: 2
      },
      {
        questionText: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: 0
      },
      {
        questionText: "What is the correct way to write an arrow function?",
        options: [
          "function => {}",
          "() => {}",
          "=> () {}",
          "{}() =>"
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    title: "JavaScript Fundamentals",
    description: "Test your basic JavaScript knowledge",
    category: "Programming",
    difficulty: "easy",
    timeLimit: 5, // minutes
    totalQuestions: 5,
    questions: [
      {
        questionText: "What does 'let' keyword do in JavaScript?",
        options: [
          "Declares a constant",
          "Declares a variable",
          "Declares a function",
          "Declares a class"
        ],
        correctAnswer: 1
      },
      {
        questionText: "Which symbol is used for single-line comments?",
        options: ["//", "/*", "#", "--"],
        correctAnswer: 0
      },
      {
        questionText: "What is the result of: typeof null?",
        options: ["'null'", "'undefined'", "'object'", "'number'"],
        correctAnswer: 2
      },
      {
        questionText: "Which method adds an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: 0
      },
      {
        questionText: "What is the correct way to write an arrow function?",
        options: [
          "function => {}",
          "() => {}",
          "=> () {}",
          "{}() =>"
        ],
        correctAnswer: 1
      }
    ]
  }
];

const seedQuizzes = async () => {
  try {
    console.log('Starting to seed quizzes...');
    
    for (const quiz of sampleQuizzes) {
      const docRef = await addDoc(collection(db, 'quizzes'), quiz);
      console.log(`Added quiz: "${quiz.title}" with ID: ${docRef.id}`);
    }
    
    console.log('🎉 All quizzes added successfully!');
    alert('Quizzes added to Firebase! Check your Firestore console.');
    return { success: true };
  } catch (error) {
    console.error(' Error seeding quizzes:', error);
    alert('Error: ' + error.message);
    return { success: false, error: error.message };
  }
};

export default seedQuizzes;