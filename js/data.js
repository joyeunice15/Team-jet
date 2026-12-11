// SHARED CORE FILE - identical in all four modules. Do not edit in only one module.
// Single source of truth for the course catalog (used by Home, Courses, User profile and Quiz).
export const CATEGORIES = [
  { name: "Technology", icon: "💻", blurb: "Code, data and the web" },
  { name: "Business", icon: "📈", blurb: "Marketing and management" },
  { name: "Personal growth", icon: "🌱", blurb: "Communication and habits" },
  { name: "Creative skills", icon: "🎨", blurb: "Design and visual thinking" }
];

export const COURSES = [
  {
    id: "web-foundations", title: "Web Development Foundations", category: "Technology", level: "Beginner",
    instructor: "Aarav Menon", icon: "🌐", hue: 215, rating: 4.8, reviews: 2140, students: 18400, hours: 14, price: 0,
    summary: "Build and publish responsive websites with HTML, CSS and JavaScript, one clear step at a time.",
    outcomes: ["Structure pages with semantic HTML", "Style responsive layouts with CSS Flexbox and Grid", "Add interactivity with vanilla JavaScript", "Publish a finished portfolio site"],
    syllabus: [["HTML essentials", ["Document structure", "Links, images and forms", "Accessibility basics"]],
               ["Styling with CSS", ["Selectors and the box model", "Flexbox and Grid", "Responsive design"]],
               ["JavaScript in the browser", ["Variables and functions", "Working with the DOM", "Mini project: to-do app"]]]
  },
  {
    id: "python-essentials", title: "Python Programming Essentials", category: "Technology", level: "Beginner",
    instructor: "Priya Raghavan", icon: "🐍", hue: 160, rating: 4.9, reviews: 3320, students: 26100, hours: 18, price: 1499,
    summary: "Learn to think like a programmer using Python, from your first line of code to real automation scripts.",
    outcomes: ["Write clean Python programs", "Use lists, dictionaries and loops confidently", "Read and write files", "Automate everyday tasks"],
    syllabus: [["Getting started", ["Installing Python", "Variables and data types", "Input and output"]],
               ["Control flow and data", ["Conditions and loops", "Lists and dictionaries", "Functions"]],
               ["Real-world Python", ["Working with files", "Modules and packages", "Capstone: automation script"]]]
  },
  {
    id: "data-analytics", title: "Data Analytics Fundamentals", category: "Technology", level: "Intermediate",
    instructor: "Karthik Subramanian", icon: "📊", hue: 265, rating: 4.7, reviews: 1580, students: 11900, hours: 20, price: 1999,
    summary: "Turn raw data into decisions with spreadsheets, SQL and clear visual storytelling.",
    outcomes: ["Clean and prepare messy datasets", "Query data with SQL", "Summarise results with pivot tables", "Present insights with charts"],
    syllabus: [["Working with data", ["Types of data", "Cleaning data", "Spreadsheet formulas"]],
               ["SQL for analysis", ["SELECT and WHERE", "JOINs", "Aggregations"]],
               ["Telling the story", ["Choosing the right chart", "Dashboards", "Capstone: sales report"]]]
  },
  {
    id: "digital-marketing", title: "Digital Marketing Strategy", category: "Business", level: "Beginner",
    instructor: "Meera Krishnan", icon: "📣", hue: 20, rating: 4.6, reviews: 1260, students: 9800, hours: 12, price: 1299,
    summary: "Plan campaigns that reach the right audience across search, social media and email.",
    outcomes: ["Define audiences and goals", "Plan SEO and content marketing", "Run social and email campaigns", "Measure results with key metrics"],
    syllabus: [["Marketing foundations", ["Know your audience", "Setting goals", "The marketing funnel"]],
               ["Channels", ["SEO basics", "Social media", "Email marketing"]],
               ["Measure and improve", ["Analytics", "A/B testing", "Capstone: campaign plan"]]]
  },
  {
    id: "project-management", title: "Project Management Basics", category: "Business", level: "Beginner",
    instructor: "Vikram Anand", icon: "🗂️", hue: 190, rating: 4.7, reviews: 980, students: 7600, hours: 10, price: 999,
    summary: "Deliver projects on time and on budget using proven planning, tracking and team practices.",
    outcomes: ["Define scope and deliverables", "Build realistic schedules", "Manage risks and stakeholders", "Run Agile and Scrum ceremonies"],
    syllabus: [["Planning", ["Project lifecycle", "Scope and requirements", "Scheduling"]],
               ["Execution", ["Team communication", "Risk management", "Budget tracking"]],
               ["Agile delivery", ["Scrum roles", "Sprints and backlogs", "Capstone: project plan"]]]
  },
  {
    id: "public-speaking", title: "Confident Public Speaking", category: "Personal growth", level: "Beginner",
    instructor: "Divya Natarajan", icon: "🎤", hue: 340, rating: 4.8, reviews: 1710, students: 13200, hours: 8, price: 0,
    summary: "Overcome nerves, structure persuasive talks and present with clarity in any room.",
    outcomes: ["Manage stage fright", "Structure a clear message", "Use voice and body language", "Handle questions with poise"],
    syllabus: [["Mindset", ["Understanding nerves", "Breathing and preparation", "Knowing your audience"]],
               ["Craft your talk", ["Opening strong", "Story structure", "Using slides well"]],
               ["Deliver", ["Voice and pace", "Body language", "Q&A and feedback"]]]
  },
  {
    id: "productivity-mastery", title: "Productivity and Time Mastery", category: "Personal growth", level: "Beginner",
    instructor: "Rohan Iyer", icon: "⏱️", hue: 45, rating: 4.5, reviews: 860, students: 8400, hours: 6, price: 799,
    summary: "Build focused daily systems that help you do meaningful work without burning out.",
    outcomes: ["Prioritise with proven frameworks", "Plan your week effectively", "Beat procrastination", "Build lasting habits"],
    syllabus: [["Clarity", ["Defining priorities", "Eisenhower matrix", "Goal setting"]],
               ["Systems", ["Time blocking", "Task capture", "Weekly reviews"]],
               ["Focus and habits", ["Deep work", "Habit loops", "Avoiding burnout"]]]
  },
  {
    id: "ui-ux-design", title: "UI/UX Design Essentials", category: "Creative skills", level: "Intermediate",
    instructor: "Sneha Pillai", icon: "🎨", hue: 295, rating: 4.9, reviews: 2050, students: 15300, hours: 16, price: 1799,
    summary: "Design intuitive, attractive interfaces by learning research, wireframing and visual design.",
    outcomes: ["Run quick user research", "Create wireframes and flows", "Apply colour, type and spacing", "Prototype and test your design"],
    syllabus: [["Understand users", ["User research", "Personas", "Journey maps"]],
               ["Design the experience", ["Wireframes", "Layout and hierarchy", "Colour and typography"]],
               ["Prototype and test", ["Interactive prototypes", "Usability testing", "Capstone: app design"]]]
  }
];

export const getCourse = (id) => COURSES.find((course) => course.id === id) || null;
