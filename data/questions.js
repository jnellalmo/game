/* ==========================================
   QUIZQUEST - QUESTION BANK
   180 QUESTIONS (6 CATEGORIES x 3 DIFFICULTIES x 10)
========================================== */

const QUESTION_BANK = [
    // ==========================================
    // PROGRAMMING - EASY (10)
    // ==========================================
    {
        category: "Programming",
        difficulty: "Easy",
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Machine Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language",
        explanation: "HTML stands for Hyper Text Markup Language, the standard structure of web pages."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: "CSS",
        explanation: "CSS (Cascading Style Sheets) controls colors, fonts, spacing, and responsive layouts."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "Which symbol is commonly used to end a JavaScript statement?",
        options: ["#", ";", "@", "&"],
        answer: ";",
        explanation: "A semicolon (;) is used to terminate JavaScript statements."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "Which HTML tag creates a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<img>"],
        answer: "<p>",
        explanation: "The <p> tag defines a paragraph of text in an HTML document."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "Which language adds interactivity to web pages?",
        options: ["CSS", "HTML", "JavaScript", "SQL"],
        answer: "JavaScript",
        explanation: "JavaScript handles clicks, timers, animations, and dynamic page updates."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "What does console.log() do in JavaScript?",
        options: [
            "Prints output to the browser console",
            "Deletes a variable",
            "Creates a new HTML file",
            "Styles a button"
        ],
        answer: "Prints output to the browser console",
        explanation: "console.log() outputs values or debug messages to the developer console."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "Which HTML tag creates the largest heading?",
        options: ["<h6>", "<h3>", "<h1>", "<head>"],
        answer: "<h1>",
        explanation: "Headings run from <h1> (largest/highest importance) down to <h6>."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "Which symbol starts a single-line comment in JavaScript?",
        options: ["//", "<!--", "#", "**"],
        answer: "//",
        explanation: "Double slashes (//) mark the rest of the line as a comment in JavaScript."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "What file extension is normally used for CSS files?",
        options: [".html", ".js", ".css", ".txt"],
        answer: ".css",
        explanation: "Stylesheet files are saved with the .css extension."
    },
    {
        category: "Programming",
        difficulty: "Easy",
        question: "Which HTML tag creates a clickable hyperlink?",
        options: ["<link>", "<a>", "<href>", "<nav>"],
        answer: "<a>",
        explanation: "The <a> (anchor) tag creates a hyperlink, typically using the href attribute."
    },

    // ==========================================
    // PROGRAMMING - MEDIUM (10)
    // ==========================================
    {
        category: "Programming",
        difficulty: "Medium",
        question: "Which keyword declares a variable that can be reassigned in JavaScript?",
        options: ["const", "let", "static", "final"],
        answer: "let",
        explanation: "Variables declared with let can be reassigned, unlike const bindings."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "What is the result of 10 % 3 in JavaScript?",
        options: ["0", "1", "3", "3.33"],
        answer: "1",
        explanation: "The % operator returns the remainder of division: 10 divided by 3 leaves a remainder of 1."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "Which loop executes while a condition is true?",
        options: ["if", "while", "switch", "return"],
        answer: "while",
        explanation: "A while loop repeats its block as long as its condition evaluates to true."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "Which HTML attribute specifies an image source?",
        options: ["href", "src", "alt", "link"],
        answer: "src",
        explanation: "The src attribute tells the <img> tag which image path or URL to load."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "What does CSS stand for?",
        options: [
            "Computer Style System",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Sheet Syntax"
        ],
        answer: "Cascading Style Sheets",
        explanation: "CSS stands for Cascading Style Sheets because rules cascade by specificity and order."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "Which data structure follows the FIFO principle?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: "Queue",
        explanation: "A queue follows First In, First Out (FIFO): the first item added is the first removed."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "Which array method adds a new item to the end of an array in JavaScript?",
        options: ["pop()", "shift()", "push()", "slice()"],
        answer: "push()",
        explanation: "push() appends one or more elements to the end of an array and returns the new length."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "Which CSS property controls the space inside an element's border?",
        options: ["margin", "padding", "gap", "float"],
        answer: "padding",
        explanation: "Padding adds space between the content and the element's border; margin is outside."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "What does === check in JavaScript?",
        options: [
            "Equal value only",
            "Equal value and equal type",
            "Assignment of a value",
            "Greater than or equal"
        ],
        answer: "Equal value and equal type",
        explanation: "The strict equality operator (===) compares both value and data type without coercion."
    },
    {
        category: "Programming",
        difficulty: "Medium",
        question: "Which HTML attribute provides alternative text when an image fails to load?",
        options: ["title", "src", "alt", "caption"],
        answer: "alt",
        explanation: "The alt attribute describes an image for screen readers and displays if the image cannot load."
    },

    // ==========================================
    // PROGRAMMING - HARD (10)
    // ==========================================
    {
        category: "Programming",
        difficulty: "Hard",
        question: "Which data structure follows the LIFO principle?",
        options: ["Queue", "Stack", "Tree", "Graph"],
        answer: "Stack",
        explanation: "A stack follows Last In, First Out (LIFO): the most recently added item is removed first."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "What is the time complexity of binary search?",
        options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
        answer: "O(log n)",
        explanation: "Binary search cuts the search interval in half on each step, giving O(log n) time."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "Which JavaScript method converts JSON text into an object?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: "JSON.parse()",
        explanation: "JSON.parse() parses a JSON string into a JavaScript value or object."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "What is recursion in programming?",
        options: [
            "A function calling itself",
            "A variable changing its value",
            "A loop that never ends",
            "A program without functions"
        ],
        answer: "A function calling itself",
        explanation: "Recursion solves a problem by having a function call itself on smaller subproblems."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "Which sorting algorithm repeatedly divides a list into smaller parts?",
        options: [
            "Bubble Sort",
            "Selection Sort",
            "Merge Sort",
            "Linear Search"
        ],
        answer: "Merge Sort",
        explanation: "Merge Sort uses divide-and-conquer to split an array in half, sort, and merge."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "What is a closure in JavaScript?",
        options: [
            "A function that remembers variables from its outer scope",
            "A syntax error at the end of a file",
            "A loop with no condition",
            "A method that deletes DOM nodes"
        ],
        answer: "A function that remembers variables from its outer scope",
        explanation: "A closure retains access to its lexical outer scope even after the outer function returns."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "Which HTTP status code indicates a resource was not found?",
        options: ["200", "301", "404", "500"],
        answer: "404",
        explanation: "HTTP 404 Not Found means the server could not locate the requested resource."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "What is the worst-case time complexity of bubble sort?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n²)",
        explanation: "Bubble sort uses nested passes over the array, leading to O(n²) comparisons in the worst case."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "Which JavaScript keyword pauses an async function until a Promise settles?",
        options: ["defer", "yield", "await", "wait"],
        answer: "await",
        explanation: "Inside an async function, await pauses execution until the Promise resolves or rejects."
    },
    {
        category: "Programming",
        difficulty: "Hard",
        question: "What does DOM stand for in web development?",
        options: [
            "Data Object Manager",
            "Document Object Model",
            "Dynamic Output Method",
            "Design Order Module"
        ],
        answer: "Document Object Model",
        explanation: "The DOM represents an HTML page as a tree of objects that JavaScript can read and modify."
    },

    // ==========================================
    // INFORMATION TECHNOLOGY - EASY (10)
    // ==========================================
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit",
        explanation: "The CPU is the primary processor that executes instructions in a computer."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "Which device is used to type text into a computer?",
        options: ["Monitor", "Keyboard", "Speaker", "Printer"],
        answer: "Keyboard",
        explanation: "A keyboard is an input device used for entering letters, numbers, and commands."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "What is the main function of a monitor?",
        options: [
            "Display information",
            "Store files",
            "Print documents",
            "Connect to Wi-Fi"
        ],
        answer: "Display information",
        explanation: "A monitor is an output device that visually displays text, images, and interfaces."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "Which device produces a hard copy of a document?",
        options: ["Scanner", "Printer", "Mouse", "Router"],
        answer: "Printer",
        explanation: "A printer transfers digital documents or images onto physical paper."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "What does USB stand for?",
        options: [
            "Universal Serial Bus",
            "United System Board",
            "Universal Storage Box",
            "User Service Backup"
        ],
        answer: "Universal Serial Bus",
        explanation: "USB is a standard interface for connecting peripherals and transferring data or power."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "Which device moves the pointer and clicks items on screen?",
        options: ["Mouse", "Speaker", "Webcam", "Modem"],
        answer: "Mouse",
        explanation: "A mouse is a pointing input device used to control the cursor."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "What does Wi-Fi allow devices to do?",
        options: [
            "Connect to a network wirelessly",
            "Print without ink",
            "Cool down the processor",
            "Format a hard drive"
        ],
        answer: "Connect to a network wirelessly",
        explanation: "Wi-Fi uses radio waves to connect devices to a local network and the internet."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "Which component stores files permanently even when power is off?",
        options: ["Hard Drive or SSD", "RAM", "CPU Cache", "Monitor"],
        answer: "Hard Drive or SSD",
        explanation: "Hard drives and SSDs provide non-volatile storage that keeps data without power."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "What does PDF stand for?",
        options: [
            "Portable Document Format",
            "Personal Data File",
            "Printed Digital Form",
            "Public Document Folder"
        ],
        answer: "Portable Document Format",
        explanation: "PDF preserves a document's layout consistently across devices and platforms."
    },
    {
        category: "Information Technology",
        difficulty: "Easy",
        question: "Which key deletes the character to the left of the cursor?",
        options: ["Shift", "Backspace", "Caps Lock", "Tab"],
        answer: "Backspace",
        explanation: "Pressing Backspace erases the character immediately before the text cursor."
    },

    // ==========================================
    // INFORMATION TECHNOLOGY - MEDIUM (10)
    // ==========================================
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "Which device connects multiple devices within a local network?",
        options: ["Switch", "Keyboard", "Scanner", "Projector"],
        answer: "Switch",
        explanation: "A network switch connects wired devices in a LAN and forwards frames to the right port."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "What does RAM do?",
        options: [
            "Provides temporary working memory",
            "Permanently stores all files",
            "Displays images",
            "Connects computers to the internet"
        ],
        answer: "Provides temporary working memory",
        explanation: "RAM holds active programs and data so the CPU can access them quickly."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "Which of these is an operating system?",
        options: ["Google Chrome", "Windows", "Microsoft Word", "HTML"],
        answer: "Windows",
        explanation: "Windows is an operating system that manages computer hardware and applications."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "What is the main purpose of a router?",
        options: [
            "Connect networks and direct traffic",
            "Print files",
            "Edit photographs",
            "Store passwords only"
        ],
        answer: "Connect networks and direct traffic",
        explanation: "A router directs data packets between your local network and external networks like the internet."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "What does URL stand for?",
        options: [
            "Uniform Resource Locator",
            "Universal Record Link",
            "User Reference Location",
            "Unified Routing Language"
        ],
        answer: "Uniform Resource Locator",
        explanation: "A URL is the web address used to locate a resource on the internet."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "What does SSD stand for?",
        options: [
            "Solid State Drive",
            "System Storage Disk",
            "Serial Software Device",
            "Static Speed Drive"
        ],
        answer: "Solid State Drive",
        explanation: "SSDs use flash memory with no moving parts, making them much faster than traditional HDDs."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "Which software protects a computer by detecting and removing malware?",
        options: ["Spreadsheet", "Antivirus", "Compiler", "Media Player"],
        answer: "Antivirus",
        explanation: "Antivirus software scans for, blocks, and removes malicious programs."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "What is cloud storage?",
        options: [
            "Saving data on remote servers accessed via the internet",
            "Saving files only on a USB stick",
            "Printing documents to store in folders",
            "Storing data inside CPU registers"
        ],
        answer: "Saving data on remote servers accessed via the internet",
        explanation: "Cloud storage keeps files on managed remote servers you can reach from multiple devices."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "Which keyboard shortcut commonly copies selected text on Windows?",
        options: ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z"],
        answer: "Ctrl + C",
        explanation: "Ctrl + C copies the selected item to the clipboard; Ctrl + V pastes it."
    },
    {
        category: "Information Technology",
        difficulty: "Medium",
        question: "What is an IP address used for?",
        options: [
            "Identifying a device on a network",
            "Measuring screen brightness",
            "Compressing video files",
            "Increasing battery size"
        ],
        answer: "Identifying a device on a network",
        explanation: "An IP address uniquely identifies a device so network traffic can reach it."
    },

    // ==========================================
    // INFORMATION TECHNOLOGY - HARD (10)
    // ==========================================
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "What does HTTPS provide for web communication?",
        options: [
            "Encrypted communication",
            "Faster typing",
            "Unlimited storage",
            "Automatic printing"
        ],
        answer: "Encrypted communication",
        explanation: "HTTPS uses TLS encryption to protect data sent between browser and server."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "Which protocol is commonly used to send email?",
        options: ["FTP", "SMTP", "HTTP", "DHCP"],
        answer: "SMTP",
        explanation: "SMTP (Simple Mail Transfer Protocol) handles outgoing email transmission."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "What is the main function of DNS?",
        options: [
            "Translate domain names into IP addresses",
            "Encrypt computer files",
            "Manage printer settings",
            "Create web pages"
        ],
        answer: "Translate domain names into IP addresses",
        explanation: "DNS acts like a phonebook, converting human-readable domain names into IP addresses."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "Which type of memory is volatile?",
        options: ["ROM", "RAM", "SSD", "Hard Drive"],
        answer: "RAM",
        explanation: "Volatile memory like RAM loses all stored contents when power is turned off."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "What does a firewall primarily do?",
        options: [
            "Monitor and control network traffic",
            "Increase monitor brightness",
            "Create backup documents",
            "Repair damaged hardware"
        ],
        answer: "Monitor and control network traffic",
        explanation: "A firewall filters incoming and outgoing traffic according to security rules."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "Which protocol automatically assigns IP addresses to devices on a network?",
        options: ["DHCP", "SSH", "IMAP", "FTP"],
        answer: "DHCP",
        explanation: "DHCP (Dynamic Host Configuration Protocol) leases IP addresses automatically."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "How many bits are in one byte?",
        options: ["4", "8", "16", "32"],
        answer: "8",
        explanation: "One byte equals 8 bits, capable of representing 256 distinct values."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "Which attack tricks users into revealing passwords through fake messages?",
        options: ["Phishing", "Defragmenting", "Indexing", "Caching"],
        answer: "Phishing",
        explanation: "Phishing impersonates trusted senders to steal credentials or sensitive info."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "What does VPN stand for?",
        options: [
            "Virtual Private Network",
            "Verified Public Node",
            "Visual Protocol Number",
            "Variable Packet Network"
        ],
        answer: "Virtual Private Network",
        explanation: "A VPN creates an encrypted tunnel over a public network for private communication."
    },
    {
        category: "Information Technology",
        difficulty: "Hard",
        question: "Which OSI layer is responsible for routing packets between networks?",
        options: ["Physical layer", "Data Link layer", "Network layer", "Presentation layer"],
        answer: "Network layer",
        explanation: "Layer 3 (the Network layer) handles IP addressing and packet routing across networks."
    },

    // ==========================================
    // MATHEMATICS - EASY (10)
    // ==========================================
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "What is 12 multiplied by 5?",
        options: ["50", "55", "60", "65"],
        answer: "60",
        explanation: "12 × 5 = 60."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "What is 25 + 17?",
        options: ["40", "42", "44", "45"],
        answer: "42",
        explanation: "25 + 17 = 42."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "What is 100 divided by 4?",
        options: ["20", "25", "30", "40"],
        answer: "25",
        explanation: "100 ÷ 4 = 25."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "How many sides does a triangle have?",
        options: ["2", "3", "4", "5"],
        answer: "3",
        explanation: "A triangle is a polygon with exactly 3 sides and 3 angles."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "What is 9 multiplied by 9?",
        options: ["72", "81", "90", "99"],
        answer: "81",
        explanation: "9 × 9 = 81."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "What is 50 minus 18?",
        options: ["28", "30", "32", "34"],
        answer: "32",
        explanation: "50 − 18 = 32."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "How many minutes are in 1 hour?",
        options: ["30", "45", "60", "90"],
        answer: "60",
        explanation: "Every standard hour consists of 60 minutes."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "What is half of 90?",
        options: ["40", "45", "50", "55"],
        answer: "45",
        explanation: "90 ÷ 2 = 45."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "What is 7 multiplied by 8?",
        options: ["48", "54", "56", "64"],
        answer: "56",
        explanation: "7 × 8 = 56."
    },
    {
        category: "Mathematics",
        difficulty: "Easy",
        question: "How many sides does a pentagon have?",
        options: ["4", "5", "6", "8"],
        answer: "5",
        explanation: "A pentagon is a five-sided polygon."
    },

    // ==========================================
    // MATHEMATICS - MEDIUM (10)
    // ==========================================
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "14"],
        answer: "12",
        explanation: "12 × 12 = 144, so the square root of 144 is 12."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is 15% of 200?",
        options: ["20", "25", "30", "35"],
        answer: "30",
        explanation: "15% of 100 is 15, so 15% of 200 is 30."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "Solve: 3x + 5 = 20. What is x?",
        options: ["3", "5", "7", "10"],
        answer: "5",
        explanation: "Subtract 5 to get 3x = 15, then divide by 3 to get x = 5."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is the perimeter of a square with a side of 6 cm?",
        options: ["12 cm", "18 cm", "24 cm", "36 cm"],
        answer: "24 cm",
        explanation: "A square has 4 equal sides, so its perimeter is 4 × 6 cm = 24 cm."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is the average of 4, 6, and 8?",
        options: ["5", "6", "7", "8"],
        answer: "6",
        explanation: "(4 + 6 + 8) ÷ 3 = 18 ÷ 3 = 6."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is the area of a rectangle 8 cm long and 5 cm wide?",
        options: ["13 cm²", "26 cm²", "40 cm²", "45 cm²"],
        answer: "40 cm²",
        explanation: "Area of a rectangle equals length × width: 8 × 5 = 40 cm²."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is 3/4 expressed as a percentage?",
        options: ["25%", "50%", "75%", "80%"],
        answer: "75%",
        explanation: "3 ÷ 4 = 0.75, which equals 75%."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is the greatest common factor of 18 and 24?",
        options: ["3", "6", "9", "12"],
        answer: "6",
        explanation: "6 is the largest integer that divides both 18 and 24 evenly."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is 2.5 multiplied by 4?",
        options: ["8", "9", "10", "12"],
        answer: "10",
        explanation: "2.5 × 4 = 10."
    },
    {
        category: "Mathematics",
        difficulty: "Medium",
        question: "What is 11²?",
        options: ["111", "121", "131", "144"],
        answer: "121",
        explanation: "11 × 11 = 121."
    },

    // ==========================================
    // MATHEMATICS - HARD (10)
    // ==========================================
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is the value of 2³ × 3²?",
        options: ["36", "48", "72", "81"],
        answer: "72",
        explanation: "2³ = 8 and 3² = 9, so 8 × 9 = 72."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is the derivative of x²?",
        options: ["x", "2x", "x³", "2"],
        answer: "2x",
        explanation: "Using the power rule d/dx(xⁿ) = n·xⁿ⁻¹, the derivative of x² is 2x."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is the value of 5! (5 factorial)?",
        options: ["25", "60", "100", "120"],
        answer: "120",
        explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is the sum of the interior angles of a hexagon?",
        options: ["540°", "600°", "720°", "900°"],
        answer: "720°",
        explanation: "Interior angle sum = (n − 2) × 180° = (6 − 2) × 180° = 720°."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "Solve: x² − 9 = 0. What are the possible values of x?",
        options: ["3 and -3", "9 and -9", "0 and 9", "3 and 9"],
        answer: "3 and -3",
        explanation: "x² = 9 has both positive and negative roots: 3 and -3."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is log₁₀(1000)?",
        options: ["2", "3", "10", "100"],
        answer: "3",
        explanation: "10³ = 1000, so the base-10 logarithm of 1000 is 3."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is the slope of the line y = 4x − 7?",
        options: ["-7", "4", "7", "11"],
        answer: "4",
        explanation: "In slope-intercept form y = mx + b, m is the slope, which is 4."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is the area of a triangle with base 10 cm and height 6 cm?",
        options: ["16 cm²", "30 cm²", "45 cm²", "60 cm²"],
        answer: "30 cm²",
        explanation: "Triangle area = (1/2) × base × height = 0.5 × 10 × 6 = 30 cm²."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "What is the 7th term in the Fibonacci sequence (1, 1, 2, 3, 5, 8, ...)?",
        options: ["11", "12", "13", "15"],
        answer: "13",
        explanation: "Each term is the sum of the previous two: 5 + 8 = 13."
    },
    {
        category: "Mathematics",
        difficulty: "Hard",
        question: "If a fair 6-sided die is rolled once, what is the probability of rolling an even number?",
        options: ["1/6", "1/3", "1/2", "2/3"],
        answer: "1/2",
        explanation: "Three of the six sides (2, 4, 6) are even, giving 3/6 = 1/2."
    },

    // ==========================================
    // SCIENCE - EASY (10)
    // ==========================================
    {
        category: "Science",
        difficulty: "Easy",
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        answer: "Mars",
        explanation: "Iron oxide (rust) on Mars's surface gives it its reddish appearance."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "What gas do humans need to breathe?",
        options: ["Carbon dioxide", "Oxygen", "Helium", "Nitrogen"],
        answer: "Oxygen",
        explanation: "Human cells require oxygen for cellular respiration."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "What is the center of our solar system?",
        options: ["Earth", "Moon", "Sun", "Mars"],
        answer: "Sun",
        explanation: "All planets in our solar system orbit around the Sun."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "At what temperature does water freeze in Celsius?",
        options: ["0°C", "10°C", "50°C", "100°C"],
        answer: "0°C",
        explanation: "Pure water freezes at 0°C and boils at 100°C at standard atmospheric pressure."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "Which part of a plant absorbs water from the soil?",
        options: ["Flower", "Leaf", "Root", "Stem"],
        answer: "Root",
        explanation: "Roots anchor the plant and absorb water and minerals from soil."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "At what temperature does water boil at sea level in Celsius?",
        options: ["50°C", "80°C", "100°C", "120°C"],
        answer: "100°C",
        explanation: "At 1 atmosphere of pressure, water boils at 100°C."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "Which is the largest planet in our solar system?",
        options: ["Earth", "Saturn", "Jupiter", "Neptune"],
        answer: "Jupiter",
        explanation: "Jupiter is a gas giant and by far the largest planet in the solar system."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "Which sense organ is used for hearing?",
        options: ["Eyes", "Ears", "Nose", "Tongue"],
        answer: "Ears",
        explanation: "Ears detect sound waves and help maintain balance."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "Which state of matter has a fixed shape and fixed volume?",
        options: ["Solid", "Liquid", "Gas", "Plasma"],
        answer: "Solid",
        explanation: "Particles in a solid are tightly packed, giving it a definite shape and volume."
    },
    {
        category: "Science",
        difficulty: "Easy",
        question: "Which force slows moving objects when two surfaces rub together?",
        options: ["Friction", "Gravity", "Buoyancy", "Magnetism"],
        answer: "Friction",
        explanation: "Friction resists motion between contacting surfaces."
    },

    // ==========================================
    // SCIENCE - MEDIUM (10)
    // ==========================================
    {
        category: "Science",
        difficulty: "Medium",
        question: "What is the chemical symbol for gold?",
        options: ["Ag", "Au", "Fe", "Gd"],
        answer: "Au",
        explanation: "Au comes from 'aurum', the Latin word for gold."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "What force pulls objects toward Earth?",
        options: ["Friction", "Gravity", "Magnetism", "Electricity"],
        answer: "Gravity",
        explanation: "Gravity is the attractive force between masses that pulls objects toward Earth."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "What is the basic unit of life?",
        options: ["Atom", "Cell", "Organ", "Tissue"],
        answer: "Cell",
        explanation: "All living organisms are composed of one or more cells."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "Which organ pumps blood throughout the human body?",
        options: ["Lungs", "Brain", "Heart", "Kidneys"],
        answer: "Heart",
        explanation: "The heart circulates oxygen-rich and nutrient-rich blood through blood vessels."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "What process do plants use to make food?",
        options: [
            "Respiration",
            "Photosynthesis",
            "Digestion",
            "Fermentation"
        ],
        answer: "Photosynthesis",
        explanation: "During photosynthesis, plants use sunlight, water, and CO₂ to produce glucose and oxygen."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "What is the chemical formula for water?",
        options: ["CO₂", "H₂O", "O₂", "NaCl"],
        answer: "H₂O",
        explanation: "Each water molecule contains two hydrogen atoms bonded to one oxygen atom."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "Which gas do plants absorb from the air for photosynthesis?",
        options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
        answer: "Carbon dioxide",
        explanation: "Plants take in carbon dioxide (CO₂) through tiny leaf pores called stomata."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "Which planet is famous for its prominent ring system?",
        options: ["Mars", "Venus", "Saturn", "Mercury"],
        answer: "Saturn",
        explanation: "Saturn's bright rings are made mainly of ice particles and rocky debris."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "Which instrument is used to measure temperature?",
        options: ["Barometer", "Thermometer", "Anemometer", "Compass"],
        answer: "Thermometer",
        explanation: "A thermometer measures how hot or cold an object or environment is."
    },
    {
        category: "Science",
        difficulty: "Medium",
        question: "Which type of rock forms when magma or lava cools and solidifies?",
        options: ["Sedimentary", "Igneous", "Metamorphic", "Limestone"],
        answer: "Igneous",
        explanation: "Igneous rocks crystallize directly from molten magma or surface lava."
    },

    // ==========================================
    // SCIENCE - HARD (10)
    // ==========================================
    {
        category: "Science",
        difficulty: "Hard",
        question: "Which organelle is responsible for producing most cellular ATP?",
        options: ["Nucleus", "Mitochondrion", "Ribosome", "Golgi apparatus"],
        answer: "Mitochondrion",
        explanation: "Mitochondria generate most of the cell's supply of ATP through aerobic respiration."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "What is the chemical formula of sulfuric acid?",
        options: ["HCl", "H₂SO₄", "NaCl", "HNO₃"],
        answer: "H₂SO₄",
        explanation: "Sulfuric acid consists of two hydrogen, one sulfur, and four oxygen atoms (H₂SO₄)."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "Which particles are found in the nucleus of an atom?",
        options: [
            "Electrons and photons",
            "Protons and neutrons",
            "Electrons and neutrons",
            "Only electrons"
        ],
        answer: "Protons and neutrons",
        explanation: "Protons and neutrons make up the central atomic nucleus, while electrons orbit outside."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "What is the approximate speed of light in a vacuum?",
        options: [
            "30,000 km/s",
            "150,000 km/s",
            "300,000 km/s",
            "500,000 km/s"
        ],
        answer: "300,000 km/s",
        explanation: "Light travels through a vacuum at roughly 299,792 km/s (about 300,000 km/s)."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "Which blood cells primarily help the body fight infections?",
        options: [
            "Red blood cells",
            "White blood cells",
            "Platelets",
            "Plasma"
        ],
        answer: "White blood cells",
        explanation: "White blood cells (leukocytes) are key defenders in the immune system."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "What is the pH value of pure neutral water at 25°C?",
        options: ["0", "5", "7", "14"],
        answer: "7",
        explanation: "On the 0–14 pH scale, 7 is neutral, below 7 is acidic, and above 7 is basic."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "Which subatomic particle carries a negative electric charge?",
        options: ["Proton", "Neutron", "Electron", "Positron"],
        answer: "Electron",
        explanation: "Electrons carry a −1 elementary charge, balancing the +1 charge of protons."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "What is the SI unit of electric current?",
        options: ["Volt", "Watt", "Ampere", "Ohm"],
        answer: "Ampere",
        explanation: "Electric current is measured in amperes (A); voltage is in volts and resistance in ohms."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "What process turns water vapor into liquid water droplets?",
        options: ["Evaporation", "Condensation", "Sublimation", "Melting"],
        answer: "Condensation",
        explanation: "Condensation happens when water vapor cools and changes into liquid water."
    },
    {
        category: "Science",
        difficulty: "Hard",
        question: "Which chemical element has atomic number 6?",
        options: ["Nitrogen", "Oxygen", "Carbon", "Boron"],
        answer: "Carbon",
        explanation: "Carbon has 6 protons in its nucleus, giving it atomic number 6."
    },

    // ==========================================
    // GENERAL KNOWLEDGE - EASY (10)
    // ==========================================
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "What is the capital of Japan?",
        options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
        answer: "Tokyo",
        explanation: "Tokyo has been Japan's capital since 1868."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "How many days are there in a week?",
        options: ["5", "6", "7", "8"],
        answer: "7",
        explanation: "A standard calendar week has 7 days."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "What is the largest mammal in the world?",
        options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
        answer: "Blue Whale",
        explanation: "The blue whale is the largest animal known to have ever lived."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "Which country is known for the Eiffel Tower?",
        options: ["Italy", "France", "Spain", "Germany"],
        answer: "France",
        explanation: "The Eiffel Tower stands in Paris, France."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "What is the national language of the Philippines?",
        options: ["Japanese", "Filipino", "Korean", "Spanish"],
        answer: "Filipino",
        explanation: "Filipino is the national language of the Philippines."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "How many months in a year have 31 days?",
        options: ["5", "6", "7", "8"],
        answer: "7",
        explanation: "Jan, Mar, May, Jul, Aug, Oct, and Dec each have 31 days (7 months)."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "Which color is made by mixing red and blue paint?",
        options: ["Green", "Orange", "Purple", "Brown"],
        answer: "Purple",
        explanation: "Combining red and blue pigments produces purple (violet)."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "On which continent is Egypt primarily located?",
        options: ["Asia", "Europe", "Africa", "South America"],
        answer: "Africa",
        explanation: "Egypt lies in northeastern Africa, with the Sinai Peninsula extending into Asia."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "Which animal is commonly called the 'King of the Jungle'?",
        options: ["Tiger", "Lion", "Leopard", "Elephant"],
        answer: "Lion",
        explanation: "Lions are traditionally nicknamed the 'King of the Jungle'."
    },
    {
        category: "General Knowledge",
        difficulty: "Easy",
        question: "What shape is a standard traffic stop sign?",
        options: ["Hexagon", "Octagon", "Triangle", "Pentagon"],
        answer: "Octagon",
        explanation: "Standard stop signs are 8-sided octagons so drivers recognize them from any angle."
    },

    // ==========================================
    // GENERAL KNOWLEDGE - MEDIUM (10)
    // ==========================================
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "How many continents are commonly recognized?",
        options: ["5", "6", "7", "8"],
        answer: "7",
        explanation: "The 7 continents are Africa, Antarctica, Asia, Australia/Oceania, Europe, North America, and South America."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "Which is the largest ocean on Earth?",
        options: [
            "Atlantic Ocean",
            "Indian Ocean",
            "Pacific Ocean",
            "Arctic Ocean"
        ],
        answer: "Pacific Ocean",
        explanation: "The Pacific Ocean covers roughly one-third of Earth's surface."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "Who wrote the novel Noli Me Tangere?",
        options: [
            "Andres Bonifacio",
            "Jose Rizal",
            "Apolinario Mabini",
            "Emilio Aguinaldo"
        ],
        answer: "Jose Rizal",
        explanation: "Jose Rizal published Noli Me Tangere in 1887."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "What is the currency of Japan?",
        options: ["Won", "Yuan", "Yen", "Dollar"],
        answer: "Yen",
        explanation: "The Japanese yen (¥) is the official currency of Japan."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "Which is the smallest country in the world by area?",
        options: ["Monaco", "Vatican City", "Malta", "Singapore"],
        answer: "Vatican City",
        explanation: "Vatican City covers about 0.49 square kilometers, making it the smallest independent state."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "What is the capital city of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        answer: "Canberra",
        explanation: "Canberra was chosen as Australia's capital in 1908 as a compromise between Sydney and Melbourne."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "Who painted the Mona Lisa?",
        options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Pablo Picasso"],
        answer: "Leonardo da Vinci",
        explanation: "Leonardo da Vinci painted the Mona Lisa in the early 16th century."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "What is the longest mountain range in South America?",
        options: ["Rockies", "Alps", "Andes", "Himalayas"],
        answer: "Andes",
        explanation: "The Andes run over 7,000 km along the western coast of South America."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "How many players from one basketball team are on the court during play?",
        options: ["5", "6", "7", "11"],
        answer: "5",
        explanation: "Standard basketball features 5 players per team on the court at a time."
    },
    {
        category: "General Knowledge",
        difficulty: "Medium",
        question: "Which musical instrument has 88 keys on a standard full-size model?",
        options: ["Accordion", "Piano", "Harp", "Flute"],
        answer: "Piano",
        explanation: "A standard modern piano has 52 white keys and 36 black keys, totaling 88 keys."
    },

    // ==========================================
    // GENERAL KNOWLEDGE - HARD (10)
    // ==========================================
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "In which year did World War II end?",
        options: ["1942", "1945", "1948", "1950"],
        answer: "1945",
        explanation: "World War II ended in September 1945."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "Which ancient civilization built Machu Picchu?",
        options: ["Maya", "Aztec", "Inca", "Roman"],
        answer: "Inca",
        explanation: "Machu Picchu was built by the Inca Empire in the 15th century in Peru."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "What is the longest river in South America?",
        options: [
            "Nile River",
            "Amazon River",
            "Yangtze River",
            "Mississippi River"
        ],
        answer: "Amazon River",
        explanation: "The Amazon River is South America's longest river and the largest by water discharge."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "Which scientist developed the theory of general relativity?",
        options: [
            "Isaac Newton",
            "Albert Einstein",
            "Galileo Galilei",
            "Nikola Tesla"
        ],
        answer: "Albert Einstein",
        explanation: "Albert Einstein published general relativity in 1915."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "What is the official language of Brazil?",
        options: ["Spanish", "French", "Portuguese", "English"],
        answer: "Portuguese",
        explanation: "Brazil is the largest Portuguese-speaking country in the world."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "Who was the first person to walk on the Moon?",
        options: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "Michael Collins"],
        answer: "Neil Armstrong",
        explanation: "Neil Armstrong stepped onto the Moon on July 20, 1969 during Apollo 11."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "Which strait separates Europe from Africa at its narrowest point?",
        options: ["Bering Strait", "Strait of Gibraltar", "Strait of Hormuz", "Strait of Malacca"],
        answer: "Strait of Gibraltar",
        explanation: "The Strait of Gibraltar separates southern Spain from northern Morocco."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "Who invented the World Wide Web in 1989?",
        options: ["Alan Turing", "Tim Berners-Lee", "Vint Cerf", "Bill Gates"],
        answer: "Tim Berners-Lee",
        explanation: "Tim Berners-Lee proposed the World Wide Web while working at CERN."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "Which country has the most natural lakes in the world?",
        options: ["Finland", "Russia", "Canada", "United States"],
        answer: "Canada",
        explanation: "Canada contains more than half of all the natural lakes in the world."
    },
    {
        category: "General Knowledge",
        difficulty: "Hard",
        question: "In which city is the headquarters of the United Nations located?",
        options: ["Geneva", "London", "New York City", "Paris"],
        answer: "New York City",
        explanation: "The main United Nations Headquarters sits in Manhattan, New York City."
    },

    // ==========================================
    // ENGLISH - EASY (10)
    // ==========================================
    {
        category: "English",
        difficulty: "Easy",
        question: "Which word is a noun?",
        options: ["Run", "Beautiful", "Teacher", "Quickly"],
        answer: "Teacher",
        explanation: "A noun names a person, place, thing, or idea—'Teacher' is a person."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "What is the opposite of 'hot'?",
        options: ["Warm", "Cold", "Dry", "Bright"],
        answer: "Cold",
        explanation: "'Cold' is the direct antonym of 'hot'."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "Which word is a verb?",
        options: ["Happy", "Jump", "Blue", "Table"],
        answer: "Jump",
        explanation: "A verb expresses an action or state; 'jump' is an action."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "What is the plural form of 'child'?",
        options: ["Childs", "Childes", "Children", "Childrens"],
        answer: "Children",
        explanation: "'Child' has an irregular plural form: 'children'."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "Which punctuation mark ends a question?",
        options: [".", ",", "?", "!"],
        answer: "?",
        explanation: "A question mark (?) ends a direct question."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "Which word is an adjective?",
        options: ["Tall", "Sleep", "They", "Slowly"],
        answer: "Tall",
        explanation: "An adjective describes or modifies a noun (e.g., a tall building)."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "Which article correctly precedes the word 'apple'?",
        options: ["A", "An", "Many", "Few"],
        answer: "An",
        explanation: "Use 'an' before words starting with a vowel sound, such as 'apple'."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "What is the plural form of 'mouse' (the animal)?",
        options: ["Mouses", "Mice", "Meese", "Mices"],
        answer: "Mice",
        explanation: "'Mouse' has the irregular plural 'mice'."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "Which word is a pronoun?",
        options: ["Book", "She", "Green", "Sing"],
        answer: "She",
        explanation: "Pronouns replace nouns; 'she' replaces a female person's name."
    },
    {
        category: "English",
        difficulty: "Easy",
        question: "Which punctuation mark shows strong emotion or excitement?",
        options: [".", ",", ";", "!"],
        answer: "!",
        explanation: "An exclamation mark (!) conveys excitement, surprise, or strong feeling."
    },

    // ==========================================
    // ENGLISH - MEDIUM (10)
    // ==========================================
    {
        category: "English",
        difficulty: "Medium",
        question: "What is the past tense of 'write'?",
        options: ["Writed", "Written", "Wrote", "Writing"],
        answer: "Wrote",
        explanation: "The simple past tense of 'write' is 'wrote' ('written' is the past participle)."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "Which sentence is grammatically correct?",
        options: [
            "She go to school.",
            "She goes to school.",
            "She going to school.",
            "She gone to school."
        ],
        answer: "She goes to school.",
        explanation: "Singular third-person subjects ('She') take the -es verb form 'goes'."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "What is a synonym of 'happy'?",
        options: ["Sad", "Angry", "Joyful", "Tired"],
        answer: "Joyful",
        explanation: "A synonym has a similar meaning; 'joyful' means feeling great happiness."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "Which word is an adverb?",
        options: ["Quickly", "Beautiful", "Happiness", "Run"],
        answer: "Quickly",
        explanation: "Adverbs often describe how an action is done; 'quickly' modifies verbs."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "What is the comparative form of 'good'?",
        options: ["Gooder", "Best", "Better", "More good"],
        answer: "Better",
        explanation: "'Good' is irregular: comparative is 'better', superlative is 'best'."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "What is the past participle of 'go'?",
        options: ["Went", "Goes", "Gone", "Going"],
        answer: "Gone",
        explanation: "We say 'went' for simple past and 'have gone' for the past participle."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "Which spelling is correct?",
        options: ["Necesary", "Necessary", "Neccessary", "Nessessary"],
        answer: "Necessary",
        explanation: "'Necessary' is spelled with one 'c' and two 's's."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "Which word is a conjunction?",
        options: ["Because", "Under", "Brave", "Chair"],
        answer: "Because",
        explanation: "Conjunctions connect clauses or words; 'because' introduces a reason clause."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "What does the prefix 'un-' usually mean?",
        options: ["Again", "Before", "Not", "Under"],
        answer: "Not",
        explanation: "Adding 'un-' reverses a word's meaning (for example, happy → unhappy = not happy)."
    },
    {
        category: "English",
        difficulty: "Medium",
        question: "What is the superlative form of 'bad'?",
        options: ["Badder", "Worse", "Worst", "Most bad"],
        answer: "Worst",
        explanation: "'Bad' is irregular: comparative is 'worse' and superlative is 'worst'."
    },

    // ==========================================
    // ENGLISH - HARD (10)
    // ==========================================
    {
        category: "English",
        difficulty: "Hard",
        question: "Which sentence demonstrates correct subject-verb agreement?",
        options: [
            "The students studies every day.",
            "The student study every day.",
            "The student studies every day.",
            "The student studying every day."
        ],
        answer: "The student studies every day.",
        explanation: "The singular subject 'The student' pairs with the singular verb 'studies'."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "What is a word that has the opposite meaning of another word called?",
        options: ["Synonym", "Antonym", "Homonym", "Acronym"],
        answer: "Antonym",
        explanation: "Antonyms are words with opposite meanings, such as 'day' and 'night'."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "Which figure of speech compares two things using 'like' or 'as'?",
        options: ["Metaphor", "Simile", "Hyperbole", "Personification"],
        answer: "Simile",
        explanation: "A simile explicitly compares two different things using 'like' or 'as'."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "Which sentence uses the apostrophe correctly?",
        options: [
            "The students books are new.",
            "The student's books are new.",
            "The students's books are new.",
            "The student books' are new."
        ],
        answer: "The student's books are new.",
        explanation: "The singular possessive 'student's' shows that the books belong to one student."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "What is the term for the central message of a literary work?",
        options: ["Setting", "Theme", "Plot", "Character"],
        answer: "Theme",
        explanation: "A story's theme is the underlying idea or message explored by the author."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "Which figure of speech gives human traits to non-human things?",
        options: ["Alliteration", "Personification", "Irony", "Onomatopoeia"],
        answer: "Personification",
        explanation: "Personification describes inanimate objects or ideas with human qualities (e.g., 'the wind whispered')."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "What is a word pronounced like another word but different in meaning and spelling?",
        options: ["Homophone", "Palindrome", "Antonym", "Prefix"],
        answer: "Homophone",
        explanation: "Homophones sound alike but differ in spelling and meaning, like 'pair' and 'pear'."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "Which sentence is written in the passive voice?",
        options: [
            "Maria wrote the letter.",
            "The letter was written by Maria.",
            "Maria writes letters daily.",
            "Maria will write a letter."
        ],
        answer: "The letter was written by Maria.",
        explanation: "In passive voice, the subject ('The letter') receives the action."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "What is an oxymoron?",
        options: [
            "An exaggerated statement",
            "A phrase combining two opposite terms",
            "A word that imitates a sound",
            "A question asked for effect"
        ],
        answer: "A phrase combining two opposite terms",
        explanation: "An oxymoron pairs contradictory words together, such as 'deafening silence'."
    },
    {
        category: "English",
        difficulty: "Hard",
        question: "Which punctuation mark joins two closely related independent clauses without a conjunction?",
        options: ["Comma (,)", "Semicolon (;)", "Hyphen (-)", "Apostrophe (')"],
        answer: "Semicolon (;)",
        explanation: "A semicolon links two complete, closely connected thoughts without needing 'and' or 'but'."
    }
];