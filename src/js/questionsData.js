// Comprehensive Questions Database for Online Examination System
export const EXAMS_DATABASE = [
  {
    id: "web-dev-101",
    title: "Frontend Web Development Fundamentals",
    category: "Web Development",
    subject: "HTML5, CSS3 & Modern Web Standards",
    difficulty: "Easy",
    durationInMinutes: 10,
    totalQuestions: 8,
    passingScore: 70, // percentage
    icon: "code",
    description: "Evaluate core knowledge of HTML5 semantic tags, CSS Flexbox/Grid layouts, box model, and browser rendering.",
    questions: [
      {
        id: 1,
        question: "Which HTML5 semantic element should be used to encapsulate self-contained content such as blog posts or news items?",
        options: ["<section>", "<article>", "<div>", "<aside>"],
        correctAnswer: 1,
        explanation: "The <article> tag specifies independent, self-contained content that can be distributed independently from the rest of the site."
      },
      {
        id: 2,
        question: "In CSS Box Model, which property includes padding and border into the element's total width and height?",
        options: ["box-sizing: content-box", "box-sizing: border-box", "display: inline-block", "margin-collapse: contain"],
        correctAnswer: 1,
        explanation: "With 'box-sizing: border-box', the specified width and height include element padding and borders."
      },
      {
        id: 3,
        question: "What CSS Flexbox property controls alignment along the cross axis?",
        options: ["justify-content", "align-items", "flex-direction", "grid-template-areas"],
        correctAnswer: 1,
        explanation: "'align-items' defines the default behavior for how flex items are laid out along the cross axis."
      },
      {
        id: 4,
        question: "What is the purpose of the 'aria-label' attribute in modern Web Accessibility (a11y)?",
        options: [
          "To specify tooltip CSS animation styles",
          "To provide a string label for screen readers when visible text is absent",
          "To trigger browser native form validation popups",
          "To define meta search engine keywords"
        ],
        correctAnswer: 1,
        explanation: "'aria-label' provides an accessible name for interactive UI elements that lack visible text labels."
      },
      {
        id: 5,
        question: "Which HTTP status code signifies that a requested resource was created successfully on the server?",
        options: ["200 OK", "201 Created", "204 No Content", "302 Found"],
        correctAnswer: 1,
        explanation: "HTTP 201 Created indicates that the request succeeded and led to the creation of a new resource."
      },
      {
        id: 6,
        question: "How do CSS Custom Properties (variables) differ from preprocessor variables like SASS?",
        options: [
          "CSS Custom Properties are static and compiled at build time",
          "CSS Custom Properties exist live in the DOM and can be dynamically updated via JavaScript",
          "CSS Custom Properties cannot be inherited by child selectors",
          "There is no difference between them"
        ],
        correctAnswer: 1,
        explanation: "Native CSS variables are part of the DOM tree, allowing live scoped cascade inheritance and dynamic JS updates via setProperty."
      },
      {
        id: 7,
        question: "What does the 'loading=\"lazy\"' attribute on an <img> element accomplish?",
        options: [
          "Lowers image resolution to reduce file size",
          "Defers image loading until it reaches calculated proximity to the viewport",
          "Disables user right-click save options",
          "Pre-renders images on the server before client request"
        ],
        correctAnswer: 1,
        explanation: "Native lazy loading instructs the browser to defer fetching images until they are near the user's visible viewport."
      },
      {
        id: 8,
        question: "Which responsive CSS layout technique allows defining two-dimensional grid layouts with explicit rows and columns?",
        options: ["CSS Flexbox", "CSS Float layout", "CSS Grid Layout", "CSS Multi-column"],
        correctAnswer: 2,
        explanation: "CSS Grid is a 2D layout system designed for both rows and columns simultaneously, whereas Flexbox is 1D."
      }
    ]
  },
  {
    id: "js-react-201",
    title: "JavaScript ES6+ & React Mastery",
    category: "JavaScript & React",
    subject: "Asynchronous JS, Closures & React Hooks",
    difficulty: "Medium",
    durationInMinutes: 12,
    totalQuestions: 8,
    passingScore: 75,
    icon: "zap",
    description: "Test advanced concepts in JavaScript runtime, Event Loop, Closures, Promises, and React State Management.",
    questions: [
      {
        id: 1,
        question: "What will be printed to the console?\nconsole.log(typeof null, typeof undefined);",
        options: ["'null' 'undefined'", "'object' 'undefined'", "'object' 'null'", "'undefined' 'undefined'"],
        correctAnswer: 1,
        explanation: "In JavaScript, 'typeof null' returns 'object' due to historical implementation quirks, while 'typeof undefined' returns 'undefined'."
      },
      {
        id: 2,
        question: "What is a JavaScript Closure?",
        options: [
          "A method to close browser tabs programmatically",
          "A function bundled together with references to its surrounding lexical environment",
          "An object method that cannot be overridden",
          "A syntax for terminating event listeners"
        ],
        correctAnswer: 1,
        explanation: "A closure gives an inner function access to an outer function's scope even after the outer function has returned."
      },
      {
        id: 3,
        question: "Which microtask queue mechanism handles resolved Promises in the JS Event Loop?",
        options: ["Task Queue / Macrotask Queue", "Microtask Queue", "Render Queue", "Worker Pool Thread"],
        correctAnswer: 1,
        explanation: "Promise callbacks (.then/catch) and queueMicrotask execute inside the Microtask Queue before the next Event Loop render cycle."
      },
      {
        id: 4,
        question: "In React 18+, what is the purpose of the 'useCallback' hook?",
        options: [
          "To fetch remote API data automatically on render",
          "To cache and memoize a callback function instance between re-renders",
          "To trigger side-effects when component unmounts",
          "To create a global mutable reference value"
        ],
        correctAnswer: 1,
        explanation: "useCallback returns a memoized version of the callback function that only changes if dependency values update."
      },
      {
        id: 5,
        question: "What is the output of [1, 2, 3] + [4, 5, 6] in JavaScript?",
        options: ["'1,2,34,5,6'", "[1, 2, 3, 4, 5, 6]", "NaN", "TypeError"],
        correctAnswer: 0,
        explanation: "The binary '+' operator converts both arrays to string primitives ('1,2,3' and '4,5,6') and concatenates them."
      },
      {
        id: 6,
        question: "Which method is used to execute multiple promises in parallel and wait until all settled (fulfilled or rejected)?",
        options: ["Promise.all()", "Promise.race()", "Promise.allSettled()", "Promise.any()"],
        correctAnswer: 2,
        explanation: "Promise.allSettled() returns a promise that resolves after all given promises have either resolved or rejected."
      },
      {
        id: 7,
        question: "Why should keys be provided to lists of elements in React?",
        options: [
          "Keys style elements with unique CSS identifiers",
          "Keys help React identify which items have changed, been added, or removed for efficient DOM diffing",
          "Keys automatically bind event listeners to list items",
          "Keys encrypt component state parameters"
        ],
        correctAnswer: 1,
        explanation: "React uses keys to track list item identity across re-renders to minimize unnecessary DOM updates."
      },
      {
        id: 8,
        question: "What does Array.prototype.reduce() do if no initial value is provided?",
        options: [
          "Defaults initial accumulator value to 0",
          "Uses the first element of the array as initial accumulator and starts iteration from second element",
          "Throws a SyntaxError",
          "Returns undefined immediately"
        ],
        correctAnswer: 1,
        explanation: "Without initialValue, reduce uses index 0 as accumulator and begins invoking the callback at index 1."
      }
    ]
  },
  {
    id: "py-ds-301",
    title: "Python & Data Science Essentials",
    category: "Python & Data Science",
    subject: "Python Syntax, Data Structures & Pandas Analysis",
    difficulty: "Medium",
    durationInMinutes: 10,
    totalQuestions: 7,
    passingScore: 70,
    icon: "database",
    description: "Assess competency in Python OOP, list comprehensions, dictionary operations, and data manipulation.",
    questions: [
      {
        id: 1,
        question: "Which built-in Python data structure is ordered, mutable, and allows duplicate elements?",
        options: ["Tuple", "Set", "List", "Dictionary"],
        correctAnswer: 2,
        explanation: "Lists are mutable, ordered sequences in Python. Tuples are immutable, and sets contain unique elements."
      },
      {
        id: 2,
        question: "What is the time complexity of looking up a key in a standard Python dictionary (on average)?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
        correctAnswer: 0,
        explanation: "Python dictionaries use hash tables under the hood, yielding O(1) average time complexity for key lookups."
      },
      {
        id: 3,
        question: "What will `[x**2 for x in range(5) if x % 2 == 0]` evaluate to?",
        options: ["[0, 4, 16]", "[0, 1, 4, 9, 16]", "[1, 9]", "[0, 2, 4]"],
        correctAnswer: 0,
        explanation: "range(5) produces 0,1,2,3,4. Even numbers are 0, 2, 4. Their squares are 0, 4, 16."
      },
      {
        id: 4,
        question: "In Pandas, which method is used to filter out or drop missing (NaN/Null) values from a DataFrame?",
        options: ["df.fillna()", "df.dropna()", "df.isna()", "df.clean()"],
        correctAnswer: 1,
        explanation: "`df.dropna()` removes missing values from a DataFrame along a specified axis."
      },
      {
        id: 5,
        question: "What is the key difference between `is` and `==` operators in Python?",
        options: [
          "`is` checks value equality while `==` checks identity",
          "`is` checks object memory identity while `==` checks value equality",
          "`is` is for numbers only",
          "There is no difference"
        ],
        correctAnswer: 1,
        explanation: "`==` evaluates whether the contents of two objects are equal, while `is` evaluates whether two variables point to the exact same object in memory."
      },
      {
        id: 6,
        question: "What decorator in Python is commonly used to create class static methods without binding to an instance?",
        options: ["@classmethod", "@staticmethod", "@property", "@abstractmethod"],
        correctAnswer: 1,
        explanation: "@staticmethod defines a method that does not receive an implicit first argument (neither `self` nor `cls`)."
      },
      {
        id: 7,
        question: "Which library is the fundamental package for scientific computing with multi-dimensional N-dimensional arrays in Python?",
        options: ["Requests", "NumPy", "Flask", "BeautifulSoup"],
        correctAnswer: 1,
        explanation: "NumPy provides powerful multi-dimensional array objects and mathematical tools for scientific computation."
      }
    ]
  },
  {
    id: "ui-ux-102",
    title: "UI/UX & Visual Design Architecture",
    category: "UI/UX Design",
    subject: "Design Principles, Accessibility & Color Systems",
    difficulty: "Easy",
    durationInMinutes: 8,
    totalQuestions: 6,
    passingScore: 65,
    icon: "layout",
    description: "Evaluate mastery of user interface principles, visual hierarchy, typography, and contrast ratio standards.",
    questions: [
      {
        id: 1,
        question: "What visual design principle dictates that elements close to one another are perceived as related?",
        options: ["Law of Proximity", "Law of Similarity", "Fitts's Law", "Hick's Law"],
        correctAnswer: 0,
        explanation: "Gestalt Law of Proximity states that objects positioned near each other tend to be perceived as a unified group."
      },
      {
        id: 2,
        question: "What minimum contrast ratio is required by WCAG 2.1 Level AA for normal body text?",
        options: ["3:1", "4.5:1", "7:1", "10:1"],
        correctAnswer: 1,
        explanation: "WCAG 2.1 AA requires a contrast ratio of at least 4.5:1 for normal text (under 18pt) and 3:1 for large text."
      },
      {
        id: 3,
        question: "According to Fitts's Law, what factors determine the time required to rapidly move to a target area?",
        options: [
          "Color contrast and font size",
          "Distance to target and width of target size",
          "Number of options on screen",
          "Animation frame rate"
        ],
        correctAnswer: 1,
        explanation: "Fitts's Law models target acquisition speed as a function of target distance and target size."
      },
      {
        id: 4,
        question: "What is 'White Space' (Negative Space) in UI Layout Design?",
        options: [
          "Unused blank page area that must be filled with ads",
          "Empty space around and between visual layout elements that enhances visual hierarchy and scannability",
          "A color scheme restriction to purely white backgrounds",
          "Marginal error padding for printer margins"
        ],
        correctAnswer: 1,
        explanation: "Negative space gives UI elements breathing room, establishing visual balance, relationships, and focus."
      },
      {
        id: 5,
        question: "What UX design metric describes the time taken for a user to make a decision based on the number of choices available?",
        options: ["Hick's Law", "Miller's Law", "Pareto Principle", "Zeigarnik Effect"],
        correctAnswer: 0,
        explanation: "Hick's Law predicts that decision time increases logarithmically as the number and complexity of choices increase."
      },
      {
        id: 6,
        question: "What typography practice improves text legibility on modern digital displays?",
        options: [
          "Setting line-height (leading) to 1.4 to 1.6 times font size",
          "Using decorative display fonts for long paragraphs",
          "Reducing letter spacing to zero on all headers",
          "Justifying small mobile paragraphs"
        ],
        correctAnswer: 0,
        explanation: "A comfortable line height of 140%-160% of font size prevents text line collisions and dramatically enhances readability."
      }
    ]
  },
  {
    id: "aptitude-401",
    title: "General Aptitude & Logical Reasoning",
    category: "General Aptitude",
    subject: "Analytical Thinking, Problem Solving & Speed Math",
    difficulty: "Medium",
    durationInMinutes: 10,
    totalQuestions: 6,
    passingScore: 70,
    icon: "brain",
    description: "Benchmark problem-solving abilities, numerical patterns, logical sequences, and analytical reasoning.",
    questions: [
      {
        id: 1,
        question: "Complete the numerical sequence: 3, 7, 15, 31, 63, ?",
        options: ["125", "127", "129", "131"],
        correctAnswer: 1,
        explanation: "Pattern: Each number is (Previous × 2) + 1. (63 × 2) + 1 = 127."
      },
      {
        id: 2,
        question: "If a car travels 180 kilometers in 3 hours, what is its average speed in meters per second (m/s)?",
        options: ["15 m/s", "16.67 m/s", "20 m/s", "25 m/s"],
        correctAnswer: 1,
        explanation: "Speed in km/h = 180 / 3 = 60 km/h. To convert to m/s, multiply by 5/18: 60 × (5/18) = 16.67 m/s."
      },
      {
        id: 3,
        question: "A train 150 meters long passes a telegraph pole in 9 seconds. What is the speed of the train in km/h?",
        options: ["50 km/h", "60 km/h", "75 km/h", "80 km/h"],
        correctAnswer: 1,
        explanation: "Speed = Distance / Time = 150m / 9s = 16.67 m/s. Converting to km/h: (16.67 × 18) / 5 = 60 km/h."
      },
      {
        id: 4,
        question: "In a class of 60 students, 35 play Cricket, 25 play Football, and 10 play both sports. How many students play neither?",
        options: ["5", "10", "15", "20"],
        correctAnswer: 1,
        explanation: "Total playing at least one = (35 + 25) - 10 = 50. Students playing neither = 60 - 50 = 10."
      },
      {
        id: 5,
        question: "If 'CODE' is written as 'DPEF', how is 'TEST' written in the same cipher code?",
        options: ["UFTU", "SGTR", "VFUU", "UFTV"],
        correctAnswer: 0,
        explanation: "Each letter is shifted forward by +1 position in the alphabet. T->U, E->F, S->T, T->U = UFTU."
      },
      {
        id: 6,
        question: "What is 15% of 20% of 500?",
        options: ["10", "15", "20", "25"],
        correctAnswer: 1,
        explanation: "20% of 500 = 100. 15% of 100 = 15."
      }
    ]
  },
  {
    id: "aiml-501",
    title: "Artificial Intelligence & Machine Learning Fundamentals",
    category: "AI & Machine Learning",
    subject: "Neural Networks, Supervised Learning & LLM Basics",
    difficulty: "Hard",
    durationInMinutes: 12,
    totalQuestions: 6,
    passingScore: 75,
    icon: "cpu",
    description: "Explore fundamental principles of machine learning algorithms, deep neural nets, and AI concepts.",
    questions: [
      {
        id: 1,
        question: "Which machine learning algorithm category uses labeled dataset pairs (Input X, Target Y) for model training?",
        options: ["Unsupervised Learning", "Supervised Learning", "Reinforcement Learning", "Self-Organizing Maps"],
        correctAnswer: 1,
        explanation: "Supervised learning trains model parameters using known pairs of input data and corresponding ground-truth target labels."
      },
      {
        id: 2,
        question: "What problem occurs when a machine learning model fits training data too closely and fails to generalize to unseen test data?",
        options: ["Underfitting", "Overfitting", "Vanishing Gradient", "Mode Collapse"],
        correctAnswer: 1,
        explanation: "Overfitting happens when a model learns noise and specific details of the training set rather than underlying patterns."
      },
      {
        id: 3,
        question: "What architecture serves as the foundation for modern Large Language Models (LLMs) such as GPT and Gemini?",
        options: ["Convolutional Neural Network (CNN)", "Transformer Architecture with Self-Attention", "Recurrent Neural Network (RNN)", "Markov Decision Process"],
        correctAnswer: 1,
        explanation: "Transformers rely on multi-head self-attention mechanisms to process sequential tokens in parallel with rich contextual embedding."
      },
      {
        id: 4,
        question: "What non-linear activation function maps output values strictly into a range between 0 and 1?",
        options: ["ReLU (Rectified Linear Unit)", "Sigmoid Function", "Leaky ReLU", "Softplus"],
        correctAnswer: 1,
        explanation: "The Sigmoid activation function formula 1 / (1 + e^-x) outputs probability-like values strictly bounded between 0 and 1."
      },
      {
        id: 5,
        question: "In Machine Learning evaluation, what is the harmonic mean of Precision and Recall called?",
        options: ["ROC-AUC Score", "F1 Score", "Mean Squared Error (MSE)", "Cross-Entropy Loss"],
        correctAnswer: 1,
        explanation: "The F1 Score is defined as 2 × (Precision × Recall) / (Precision + Recall), balancing precision and recall."
      },
      {
        id: 6,
        question: "Which optimization technique updates neural network weights by calculating gradients of the loss function with respect to weights starting from the output layer back to input layer?",
        options: ["Forward Propagation", "Backpropagation", "Grid Search Optimization", "Principal Component Analysis"],
        correctAnswer: 1,
        explanation: "Backpropagation applies the calculus chain rule to calculate loss gradients backwards through network layers to adjust weights."
      }
    ]
  }
];
