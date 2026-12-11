// MODULE 4 - Quiz questions. Keys match the course ids in js/data.js.
// Format: [question, [options...], indexOfCorrectOption, explanation]
export const PASS_MARK = 0.7;

export const QUIZZES = {
  "web-foundations": [
    ["Which HTML element is the best choice for the main navigation links of a page?", ["<div>", "<nav>", "<span>", "<section>"], 1, "<nav> is a semantic element that tells browsers and screen readers this is a navigation region."],
    ["Which CSS feature is designed for laying items out in rows and columns at the same time?", ["Float", "Position: absolute", "Grid", "Inline-block"], 2, "CSS Grid is a two-dimensional layout system, handling rows and columns together."],
    ["Which method finds the first element that matches a CSS selector?", ["document.querySelector()", "document.getAll()", "window.find()", "document.select()"], 0, "document.querySelector() returns the first matching element."],
    ["What does a viewport meta tag help with?", ["Page speed", "Responsive scaling on mobile", "Search ranking only", "Saving form data"], 1, "It tells mobile browsers to match the device width so layouts can respond properly."]
  ],
  "python-essentials": [
    ["Which of these creates a list in Python?", ["{1, 2, 3}", "(1, 2, 3)", "[1, 2, 3]", "<1, 2, 3>"], 2, "Square brackets create a list. Curly braces make a set or dict, round brackets a tuple."],
    ["What does len(\"learn\") return?", ["4", "5", "6", "An error"], 1, "The string has 5 characters."],
    ["Which keyword defines a function?", ["func", "define", "def", "function"], 2, "Python uses def to define functions."],
    ["How do you get the value stored under the key \"age\" in a dictionary called person?", ["person.age()", "person[\"age\"]", "person{age}", "get(person, age)"], 1, "Dictionary values are read with square-bracket key lookup: person[\"age\"]."]
  ],
  "data-analytics": [
    ["Which SQL clause filters rows before they are grouped?", ["HAVING", "ORDER BY", "WHERE", "LIMIT"], 2, "WHERE filters rows before grouping; HAVING filters after grouping."],
    ["Which chart best shows how a value changes over time?", ["Pie chart", "Line chart", "Scatter plot of names", "Word cloud"], 1, "Line charts make trends over time easy to see."],
    ["What is the main purpose of data cleaning?", ["Make data look colourful", "Fix errors and inconsistencies", "Delete all old data", "Make files smaller"], 1, "Clean data removes errors, duplicates and inconsistencies so results can be trusted."],
    ["Which SQL JOIN returns only rows that match in both tables?", ["INNER JOIN", "LEFT JOIN", "FULL JOIN", "CROSS JOIN"], 0, "INNER JOIN keeps only matching rows from both tables."]
  ],
  "digital-marketing": [
    ["What does SEO stand for?", ["Social Engagement Overview", "Search Engine Optimisation", "Site Email Outreach", "Sales Event Output"], 1, "SEO is Search Engine Optimisation: improving visibility in search results."],
    ["In a marketing funnel, which stage comes first?", ["Purchase", "Loyalty", "Awareness", "Referral"], 2, "People must first become aware of a brand before they can consider or buy."],
    ["What is an A/B test?", ["Comparing two versions to see which performs better", "Sending emails alphabetically", "A security check", "A type of paid advert"], 0, "A/B tests compare two variants against one goal metric."],
    ["Which metric shows the share of people who clicked a link after seeing it?", ["Bounce rate", "Click-through rate", "Reach", "Churn"], 1, "Click-through rate = clicks divided by impressions."]
  ],
  "project-management": [
    ["What does 'scope' describe in a project?", ["The team's holiday plan", "The work that is and is not included", "The office location", "The final invoice"], 1, "Scope defines the boundaries of the work to be delivered."],
    ["In Scrum, who is responsible for maximising the value of the product backlog?", ["Scrum Master", "Product Owner", "Developer", "Stakeholder"], 1, "The Product Owner manages and prioritises the backlog."],
    ["What is a project risk?", ["A confirmed problem", "An uncertain event that could affect objectives", "A completed task", "A team member"], 1, "Risks are possible future events; they become issues once they occur."],
    ["A short, fixed-length period of work in Agile is called a...", ["Milestone", "Sprint", "Phase gate", "Baseline"], 1, "A sprint is a time-boxed iteration, usually 1-4 weeks."]
  ],
  "public-speaking": [
    ["What is a good way to open a talk?", ["Apologise for being nervous", "Read your slides aloud", "Start with a story or strong question", "List your qualifications for 5 minutes"], 2, "A story or question captures attention immediately."],
    ["Which helps calm nerves just before speaking?", ["Slow, deep breathing", "Drinking a lot of coffee", "Speaking faster", "Skipping rehearsal"], 0, "Slow breathing reduces physical stress responses."],
    ["How much text should a good slide usually have?", ["A full paragraph", "As much as possible", "A few key words or one idea", "Only footnotes"], 2, "Slides should support you, not replace you."],
    ["Why use pauses when speaking?", ["To fill time", "To let ideas land and keep control of pace", "To hide mistakes only", "To lower your volume"], 1, "Pauses give the audience time to absorb key points."]
  ],
  "productivity-mastery": [
    ["In the Eisenhower matrix, tasks that are important but not urgent should be...", ["Deleted", "Delegated", "Scheduled", "Done immediately"], 2, "Important but not urgent work, like planning, should be scheduled."],
    ["What is time blocking?", ["Blocking websites", "Assigning tasks to specific calendar slots", "Working without breaks", "Checking email hourly"], 1, "Time blocking reserves calendar time for specific tasks."],
    ["What is the best use of a weekly review?", ["Check social media", "Review progress and plan the next week", "Clean the desk only", "Reply to emails"], 1, "A weekly review keeps your system current and priorities clear."],
    ["Deep work is best described as...", ["Multitasking quickly", "Distraction-free focus on demanding tasks", "Working late at night", "Attending meetings"], 1, "Deep work means sustained concentration without interruption."]
  ],
  "ui-ux-design": [
    ["What is a wireframe?", ["A final coded website", "A low-detail layout sketch of a screen", "A colour palette", "A user survey"], 1, "Wireframes show structure and layout before visual design."],
    ["Which principle helps users know what to look at first?", ["Visual hierarchy", "Random placement", "Maximum colours", "Tiny text"], 0, "Hierarchy uses size, contrast and position to guide attention."],
    ["How many users are often enough to uncover most major usability problems in one round?", ["1,000", "About 5", "Exactly 100", "None"], 1, "Small tests of around five users reveal most of the major issues."],
    ["Why must text have sufficient colour contrast?", ["It looks trendy", "So it is readable for everyone, including low-vision users", "To use more colours", "It reduces file size"], 1, "Good contrast is key to readability and accessibility."]
  ]
};
