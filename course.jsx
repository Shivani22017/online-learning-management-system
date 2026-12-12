
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Course() {

    const navigate = useNavigate();
    const [selectedCourse, setSelectedCourse] = useState(null);

    const courses = [
        {
            id: 1,
            name: "HTML",
            fees: 1500,
            image: "/html.png",
            description: "Learn HTML and build the structure of modern websites.",
            duration: 10,
            purpose: "To learn how to create the structure and content of websites.",
            topics: [
                "Day 1 - Introduction to HTML",
                "Day 2 - HTML Elements and Tags",
                "Day 3 - Headings and Paragraphs",
                "Day 4 - Links and Images",
                "Day 5 - Lists and Tables",
                "Day 6 - Forms and Input Elements",
                "Day 7 - Semantic HTML",
                "Day 8 - HTML5 Features",
                "Day 9 - Practical Website Development",
                "Day 10 - Mini Project"
            ],
            outcomes: [
                "Understand HTML fundamentals",
                "Create web pages",
                "Build forms and tables",
                "Develop a basic website"
            ]
        },
        {
            id: 2,
            name: "CSS",
            fees: 1200,
            image: "/css.png",
            description: "Learn styling, layouts, colors and responsive web design.",
            duration: 10,
            purpose: "To design attractive and responsive websites using CSS.",
            topics: [
                "Day 1 - Introduction to CSS",
                "Day 2 - Selectors and Properties",
                "Day 3 - Colors and Backgrounds",
                "Day 4 - Fonts and Text Styling",
                "Day 5 - Box Model",
                "Day 6 - Flexbox",
                "Day 7 - CSS Grid",
                "Day 8 - Positioning and Animations",
                "Day 9 - Responsive Web Design",
                "Day 10 - Website Design Project"
            ],
            outcomes: [
                "Style web pages",
                "Create layouts using Flexbox and Grid",
                "Design responsive websites",
                "Build attractive user interfaces"
            ]
        },
        {
            id: 3,
            name: "JavaScript",
            fees: 1500,
            image: "/javascript.png",
            description: "Learn JavaScript and create interactive web applications.",
            duration: 15,
            purpose: "To understand programming logic and develop interactive websites.",
            topics: [
                "Day 1 - Introduction to JavaScript",
                "Day 2 - Variables and Data Types",
                "Day 3 - Operators",
                "Day 4 - Conditional Statements",
                "Day 5 - Loops",
                "Day 6 - Functions",
                "Day 7 - Arrays",
                "Day 8 - Objects",
                "Day 9 - DOM Manipulation",
                "Day 10 - Events",
                "Day 11 - ES6 Features",
                "Day 12 - Array Methods",
                "Day 13 - Async JavaScript",
                "Day 14 - Practical Exercises",
                "Day 15 - Final Project"
            ],
            outcomes: [
                "Understand JavaScript programming",
                "Write functions and use arrays",
                "Create interactive web pages",
                "Develop basic web applications"
            ]
        },
        {
            id: 4,
            name: "UI UX Design",
            fees: 1000,
            image: "/ui-ux.jpg",
            description: "Learn UI/UX design and create user-centered digital experiences.",
            duration: 7,
            purpose: "To learn how to design simple, attractive and user-friendly interfaces.",
            topics: [
                "Day 1 - Introduction to UI and UX",
                "Day 2 - User Research",
                "Day 3 - User Personas and User Flow",
                "Day 4 - Wireframing",
                "Day 5 - Introduction to Figma",
                "Day 6 - Prototyping",
                "Day 7 - UI Design Project"
            ],
            outcomes: [
                "Understand UI and UX principles",
                "Create wireframes",
                "Use Figma basics",
                "Design user-friendly interfaces"
            ]
        },
     {
    id: 5,
    name: "Microsoft Office",
    fees: 1500,
    image: "/microsoft-office.png",
    description: "Learn Microsoft Word, Excel, and PowerPoint for office productivity and data management.",
    duration: 15,
    purpose: "To build essential document creation, spreadsheet analysis, and presentation skills for workplace productivity.",
    topics: [
        "Day 1 - Introduction to Microsoft Office & Interface",
        "Day 2 - MS Word: Document Formatting & Styles",
        "Day 3 - MS Word: Tables, Lists & Page Layout",
        "Day 4 - MS Word: Headers, Footers & Mail Merge",
        "Day 5 - MS Excel: Interface, Cells & Data Entry",
        "Day 6 - MS Excel: Basic Formulas & Functions",
        "Day 7 - MS Excel: Logical & Lookup Functions",
        "Day 8 - MS Excel: Sorting, Filtering & Conditional Formatting",
        "Day 9 - MS Excel: Charts & Pivot Tables",
        "Day 10 - MS PowerPoint: Slide Design & Layouts",
        "Day 11 - MS PowerPoint: Visuals, SmartArt & Media",
        "Day 12 - MS PowerPoint: Transitions & Animations",
        "Day 13 - Cloud Collaboration & File Sharing (OneDrive)",
        "Day 14 - Practical Office Automation Exercises",
        "Day 15 - Final Capstone Project"
    ],
    outcomes: [
        "Create and format professional documents in MS Word",
        "Analyze data using formulas, functions, and charts in MS Excel",
        "Design engaging presentations in MS PowerPoint",
        "Manage everyday office workflows efficiently"
    ]
},
{
    id: 6,
    name: "Cloud Computing",
    fees: 2500,
    image: "/cloud-computing.jpg",
    description: "Learn core cloud computing concepts, service models, deployment types, and practical cloud deployment.",
    duration: 15,
    purpose: "To build foundational skills in cloud architecture, storage, networking, and hosting applications in the cloud.",
    topics: [
        "Day 1 - Introduction to Cloud Computing & Key Benefits",
        "Day 2 - On-Premises vs. Cloud & Shared Responsibility",
        "Day 3 - Service Models: IaaS, PaaS, SaaS & FaaS",
        "Day 4 - Deployment Models: Public, Private, Hybrid & Multicloud",
        "Day 5 - Virtual Machines & Compute Basics",
        "Day 6 - Cloud Storage: Object, Block & File Storage",
        "Day 7 - Cloud Databases & Managed Data Services",
        "Day 8 - Virtual Networking, Subnets & Load Balancing",
        "Day 9 - Identity, Access Management (IAM) & Security Basics",
        "Day 10 - Monitoring, Logging & Auto-Scaling",
        "Day 11 - Pricing Models, Billing Alerts & Cost Optimization",
        "Day 12 - Backup, Disaster Recovery & High Availability",
        "Day 13 - Hosting a Static Website & Basic Web App",
        "Day 14 - Hands-On Cloud Lab & Troubleshooting",
        "Day 15 - Final Capstone Project"
    ],
    outcomes: [
        "Differentiate between IaaS, PaaS, SaaS, and cloud deployment models",
        "Configure basic compute, storage, and networking resources in the cloud",
        "Apply core cloud security, scaling, and cost-monitoring practices",
        "Deploy and manage a simple cloud-hosted application or website"
    ]
}
    ];

    function handleJoin(course) {
        navigate('/payment', {
            state: { course }
        });
    }

    return (
        <div className="course-container">

            <div className="course-heading">
                <p className="course-subtitle">
                    ✦ EXPLORE YOUR POTENTIAL
                </p>

                <h2>OUR COURSES</h2>

                <p className="course-intro">
                    Discover new skills. Build your future.
                    Start your learning journey with us.
                </p>
            </div>

            {!selectedCourse ? (

                <div className="course-list">

                    {courses.map(course => (

                        <div className="course-card" key={course.id}>

                            <div className="course-image">
                                <img
                                    src={course.image}
                                    alt={course.name}
                                />
                            </div>

                            <div className="course-details">

                                <h3>{course.name}</h3>

                                <p className="course-description">
                                    {course.description}
                                </p>

                                <div className="course-level">
                                    <span>BEGINNER FRIENDLY</span>
                                    <span>₹{course.fees}</span>
                                </div>

                                <p className="progress-label">
                                    Duration: {course.duration} Days
                                </p>

                                <button
                                    className="join-btn"
                                    onClick={() => setSelectedCourse(course)}
                                >
                                    VIEW COURSE →
                                </button>

                            </div>
                        </div>
                    ))}

                </div>

            ) : (

                <div className="course-details-page">

                    <button
                        className="back-btn"
                        onClick={() => setSelectedCourse(null)}
                    >
                        ← BACK TO COURSES
                    </button>

                    <div className="course-detail-card">

                        <div className="course-image">
                            <img
                                src={selectedCourse.image}
                                alt={selectedCourse.name}
                            />
                        </div>

                        <h2>{selectedCourse.name} COURSE</h2>

                        <p>{selectedCourse.description}</p>

                        <h3>Course Purpose</h3>
                        <p>{selectedCourse.purpose}</p>

                        <h3>Course Duration</h3>
                        <p>{selectedCourse.duration} Days</p>

                        <h3>Topics We Will Cover</h3>

                        <ul>
                            {selectedCourse.topics.map((topic, index) => (
                                <li key={index}>{topic}</li>
                            ))}
                        </ul>

                        <h3>Learning Outcomes</h3>

                        <ul>
                            {selectedCourse.outcomes.map((outcome, index) => (
                                <li key={index}>{outcome}</li>
                            ))}
                        </ul>

                        <h2>Course Fees: ₹{selectedCourse.fees}</h2>

                        <button
                            className="join-btn"
                            onClick={() => handleJoin(selectedCourse)}
                        >
                            JOIN COURSE → 
                        </button>

                    </div>
                </div>

            )}

        </div>
    );
}

export default Course;
