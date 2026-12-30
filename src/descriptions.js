import ConnectQuestImage from "./assets/ProjectPhotos/ConnectQuest.png"
import DoAndDoneImage from "./assets/ProjectPhotos/DoAndDone.png"
import HabitHatcheryImage from "./assets/ProjectPhotos/HabitHatchery.png"
import HabitTrackerImage from "./assets/ProjectPhotos/HabitTracker.png"
import MathGamesImage from "./assets/ProjectPhotos/MathGames.png"
import RecipeManagementImage from "./assets/ProjectPhotos/RecipeManagement.png"
import Examify from "./assets/ProjectPhotos/Examify.png"
import AmazonPhoto from "./assets/CompanyLogos/amazon.png"
import BcmeaPhoto from "./assets/CompanyLogos/bcmea.png"
import TeejLabPhoto from "./assets/CompanyLogos/teejlab.png"

export const aboutDescription = [
    "Hi, I'm Amishi! I'm a third-year Computer Science student at the University of British Columbia, passionate about building creative solutions that make a real-world impact.",
    "I especially enjoy backend development and exploring how AI can solve everyday problems. I like working through the logic behind the scenes, from designing APIs to building AI features that are actually useful."
]

export const interests = [
    { name: "Baking", desc: "When I'm not testing code, I'm testing new cake recipes.", icon: "M5 12h14l-2 9H7zM4 12c0-4 3-5 5-5 0-5 7-5 7 0 2 0 4 1 4 5" },
    { name: "Reading", desc: "It's me and my Kindle against the world.", icon: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zv14" },
    { name: "Gym", desc: "Lifting weights is how I clear my head.", icon: "M5 8a1.5 1.5 0 0 1 3 0v8a1.5 1.5 0 0 1-3 0zM16 8a1.5 1.5 0 0 1 3 0v8a1.5 1.5 0 0 1-3 0zM8 12h8M5 10H4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h1M19 10h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1" },
];

export const jobs = [
    {
        role: "Software Development Engineer Intern ", 
        company: "Amazon", 
        date: "Incoming May 2027",
        text: "Incoming on the Payment Products team.", 
        tags: [],
        logo: AmazonPhoto
        
    },
    {
        role: "Software Engineer Intern", 
        company: "BC Maritime Employers Association", 
        date: "May – Aug 2026",
        text: "Built B2B REST APIs and full-stack features, including an Excel import that cut manual processing time by 90%.",
        tags: ["C#", "ASP.NET Core", "EF Core", "Blazor"],
        logo: BcmeaPhoto
    },
    {
        role: "Software Quality Assurance Intern", company: "BC Maritime Employers Association", date: "Sep 2025 – Apr 2026",
        text: "Built end-to-end, API and unit testing frameworks, cutting manual regression time by over 50%.",
        tags: ["Selenium", "Playwright", "NUnit"],
        logo: BcmeaPhoto
    },
    {
        role: "Software Engineer Intern", company: "TeejLab", date: "May – Aug 2024",
        text: "Developed UI components and website features, and fixed bugs to improve cross-browser consistency.",
        tags: ["HTML", "CSS", "JavaScript"],
        logo: TeejLabPhoto
    },
];

export const sections = [
    { label: "Home", id: "homeSection" },
    { label: "About", id: "aboutSection" },
    { label: "Experience", id: "experienceSection" },
    { label: "Projects", id: "projectSection" },
];

export const projectDescriptions = [
    {
        "title": "Examify - AI Study Tool",
        "description": "Examify is a full-stack AI study tool that helps students turn their study materials into personalized practice exams. Users can upload multiple documents, customize exam difficulty, question types, and time limits, and receive AI-generated feedback on each question. The application uses AI-powered insights to identify students' strong and weak topics, then generates targeted practice exams using a RAG pipeline with document chunking, embeddings, and topic-based vector retrieval.",
        "image": Examify,
        "tags": ["React", "Node.js", "AWS", "DynamoDB", "S3", "Elastic Beanstalk", "Gemini AI", "Gemini Embeddings", "Pinecone", "Tailwind CSS"],
        "gitHubLink": "https://github.com/amishi-arora/ai-practice-exam-generator",
        "demoLink": "http://examify.us-east-2.elasticbeanstalk.com/"
    },
    {
        "title": "Connect Quest",
        "description": "Connect Quest is a full-stack web application designed to help university students connect with their campus community through challenges, daily activities, points, and streaks. Users can complete community-focused challenges and submit text or photo evidence, which is validated against challenge requirements in real time using a multimodal AI pipeline.",
        "image": ConnectQuestImage,
        "tags": ["React", "Modular CSS", "Node.js", "AWS", "DynamoDB", "S3", "Cognito", "Bedrock", "Amplify", "Lambda", "API Gateway"],
        "gitHubLink": "https://github.com/amishi-arora/Connect-Quest",
        "demoLink": "https://main.dx8ly1r352j1q.amplifyapp.com/"
    },
    {
        "title": "Recipe Management System",
        "description": "This full-stack recipe management system allows users to upload, favourite, review, and browse recipes containing ingredients, equipment, step-by-step instructions, and category tags. The application also includes a course management system where chefs can create courses to demonstrate specific recipes, while users can browse available courses and register for them.",
        "image": RecipeManagementImage,
        "tags": ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "SQL", "Oracle"],
        "gitHubLink": "https://github.com/amishi-arora/Recipe-Management-System",
        "demoLink": null
    },
    {
        "title": "Habit Hatchery",
        "description": "Habit Hatchery was created with two other team members during a 12-hour hackathon. The application allows users to name a fish tank after a habit and populate it with a moving animal or plant for each day they complete the habit. By turning habit tracking into a playful, visual experience, the app encourages users to stay consistent and see their progress grow over time.",
        "image": HabitHatcheryImage,
        "tags": ["HTML", "CSS", "JavaScript", "Figma"],
        "gitHubLink": "https://github.com/amishi-arora/Habit-Hatchery",
        "demoLink": "https://devpost.com/software/habit-hatchery"
    },
    {
        "title": "Habit Tracker",
        "description": "This habit tracker application was developed in Java using object-oriented programming. Users can add, delete, and track habits across multiple days. I implemented a JUnit unit test suite, achieving 98% code coverage and developed a graphical user interface using JavaFX. To persist user progress across sessions, I implemented save and load functionality using JSON.",
        "image": HabitTrackerImage,
        "tags": ["Java", "JUnit", "JavaFX", "JSON", "Test-Driven Development", "OOP"],
        "gitHubLink": "https://github.com/amishi-arora/Habit-Tracker-CPSC-210",
        "demoLink": null
    },
    {
        "title": "Do and Done",
        "description": "Do and Done is a Kanban-style task management system that allows users to add, delete, and organize tasks by moving them between sections based on their status. I implemented user authentication with Firebase and leveraged libraries such as Dragula.js for drag-and-drop functionality and Particles.js to enhance the user interface.",
        "image": DoAndDoneImage,
        "tags": ["HTML", "CSS", "JavaScript", "Firebase", "Dragula.js", "Particles.js"],
        "gitHubLink": "https://github.com/amishi-arora/Do-and-Done",
        "demoLink": "https://doanddone23.netlify.app/"
    },
    {
        "title": "Math Games",
        "description": "After taking a programming class in Grade 10, I was inspired to create my first technical project: a Math Games website. The site allows users to practice addition, subtraction, multiplication, or division by answering as many questions as possible within 30 seconds. At the end of each session, users can view a summary of their correct and incorrect answers. This project sparked my passion for software development and motivated me to pursue it further in university.",
        "image": MathGamesImage,
        "tags": ["HTML", "CSS", "JavaScript"],
        "gitHubLink": "https://github.com/amishi-arora/Math-Website",
        "demoLink": "https://mathgamesamishi.netlify.app/"
    }
]
