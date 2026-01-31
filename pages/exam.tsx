import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';

// Import the detector component dynamically to avoid SSR issues with webcam
const EnhancedCheatingDetector = dynamic(
    () => import('../components/EnhancedCheatingDetector'),
    { ssr: false }
);

// Question bank for Physics quiz
const physicsQuestions = [
    {
        id: 1,
        question: 'What is the acceleration due to gravity on Earth?',
        options: ['9.8 m/s²', '10 m/s²', '8.9 m/s²', '11 m/s²'],
        correctAnswer: 0
    },
    {
        id: 2,
        question: 'What is the SI unit of force?',
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        correctAnswer: 1
    },
    {
        id: 3,
        question: 'Which law states that for every action, there is an equal and opposite reaction?',
        options: ['First Law of Motion', 'Second Law of Motion', 'Third Law of Motion', 'Law of Gravitation'],
        correctAnswer: 2
    },
    {
        id: 4,
        question: 'What is the speed of light in vacuum?',
        options: ['3 × 10⁸ m/s', '3 × 10⁶ m/s', '3 × 10⁷ m/s', '3 × 10⁹ m/s'],
        correctAnswer: 0
    },
    {
        id: 5,
        question: 'What type of energy does a moving object possess?',
        options: ['Potential Energy', 'Kinetic Energy', 'Thermal Energy', 'Chemical Energy'],
        correctAnswer: 1
    },
    {
        id: 6,
        question: 'What is the formula for kinetic energy?',
        options: ['mgh', '½mv²', 'mv', 'F × d'],
        correctAnswer: 1
    },
    {
        id: 7,
        question: 'Which particle has a negative charge?',
        options: ['Proton', 'Neutron', 'Electron', 'Positron'],
        correctAnswer: 2
    },
    {
        id: 8,
        question: 'What is the unit of electric current?',
        options: ['Volt', 'Ampere', 'Ohm', 'Coulomb'],
        correctAnswer: 1
    },
    {
        id: 9,
        question: 'What is Ohm\'s Law?',
        options: ['V = IR', 'P = VI', 'E = mc²', 'F = ma'],
        correctAnswer: 0
    },
    {
        id: 10,
        question: 'What happens to the resistance of a conductor when its temperature increases?',
        options: ['Increases', 'Decreases', 'Remains constant', 'Becomes zero'],
        correctAnswer: 0
    },
    {
        id: 11,
        question: 'What is the frequency of AC power supply in most countries?',
        options: ['50 Hz', '60 Hz', '100 Hz', 'Both 50 Hz and 60 Hz'],
        correctAnswer: 3
    },
    {
        id: 12,
        question: 'What type of lens is used to correct myopia (nearsightedness)?',
        options: ['Convex lens', 'Concave lens', 'Cylindrical lens', 'Bifocal lens'],
        correctAnswer: 1
    },
    {
        id: 13,
        question: 'What is the principle behind the working of a hydraulic lift?',
        options: ['Archimedes Principle', 'Pascal\'s Law', 'Bernoulli\'s Principle', 'Newton\'s Law'],
        correctAnswer: 1
    },
    {
        id: 14,
        question: 'What is absolute zero temperature?',
        options: ['0°C', '-273.15°C', '-100°C', '-373.15°C'],
        correctAnswer: 1
    },
    {
        id: 15,
        question: 'What is the SI unit of pressure?',
        options: ['Newton', 'Pascal', 'Joule', 'Watt'],
        correctAnswer: 1
    },
    {
        id: 16,
        question: 'Which color of light has the longest wavelength?',
        options: ['Red', 'Blue', 'Green', 'Violet'],
        correctAnswer: 0
    },
    {
        id: 17,
        question: 'What is the relationship between frequency and wavelength?',
        options: ['Directly proportional', 'Inversely proportional', 'No relationship', 'Exponential'],
        correctAnswer: 1
    },
    {
        id: 18,
        question: 'What is the escape velocity from Earth?',
        options: ['11.2 km/s', '9.8 km/s', '7.9 km/s', '15 km/s'],
        correctAnswer: 0
    },
    {
        id: 19,
        question: 'What is the principle of conservation of energy?',
        options: ['Energy can be created', 'Energy can be destroyed', 'Energy can neither be created nor destroyed', 'Energy always increases'],
        correctAnswer: 2
    },
    {
        id: 20,
        question: 'What is the SI unit of power?',
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        correctAnswer: 2
    }
];

// Question bank for Mathematics Final Exam
const mathematicsQuestions = [
    { id: 1, question: 'What is the value of π (pi) to two decimal places?', options: ['3.12', '3.14', '3.16', '3.18'], correctAnswer: 1 },
    { id: 2, question: 'What is the square root of 144?', options: ['10', '11', '12', '13'], correctAnswer: 2 },
    { id: 3, question: 'What is 15% of 200?', options: ['25', '30', '35', '40'], correctAnswer: 1 },
    { id: 4, question: 'Solve: 2x + 5 = 15. What is x?', options: ['3', '4', '5', '6'], correctAnswer: 2 },
    { id: 5, question: 'What is the area of a circle with radius 7? (Use π = 22/7)', options: ['154', '144', '164', '174'], correctAnswer: 0 },
    { id: 6, question: 'What is the value of 5³?', options: ['75', '100', '125', '150'], correctAnswer: 2 },
    { id: 7, question: 'What is the sum of angles in a triangle?', options: ['90°', '180°', '270°', '360°'], correctAnswer: 1 },
    { id: 8, question: 'What is the derivative of x²?', options: ['x', '2x', 'x²', '2x²'], correctAnswer: 1 },
    { id: 9, question: 'What is the slope of the line y = 3x + 2?', options: ['2', '3', '5', '6'], correctAnswer: 1 },
    { id: 10, question: 'What is log₁₀(100)?', options: ['1', '2', '10', '100'], correctAnswer: 1 },
    { id: 11, question: 'What is the value of sin(90°)?', options: ['0', '0.5', '1', '√2'], correctAnswer: 2 },
    { id: 12, question: 'What is the perimeter of a square with side 8 cm?', options: ['16 cm', '24 cm', '32 cm', '64 cm'], correctAnswer: 2 },
    { id: 13, question: 'What is the HCF of 12 and 18?', options: ['2', '3', '6', '9'], correctAnswer: 2 },
    { id: 14, question: 'What is the LCM of 4 and 6?', options: ['8', '10', '12', '24'], correctAnswer: 2 },
    { id: 15, question: 'What is the value of cos(0°)?', options: ['0', '0.5', '1', '√3/2'], correctAnswer: 2 },
    { id: 16, question: 'Solve: x² = 49. What is x?', options: ['±5', '±6', '±7', '±8'], correctAnswer: 2 },
    { id: 17, question: 'What is the volume of a cube with side 3 cm?', options: ['9 cm³', '18 cm³', '27 cm³', '36 cm³'], correctAnswer: 2 },
    { id: 18, question: 'What is 7! (7 factorial)?', options: ['720', '2520', '5040', '40320'], correctAnswer: 2 },
    { id: 19, question: 'What is the median of: 3, 7, 9, 12, 15?', options: ['7', '9', '10', '12'], correctAnswer: 1 },
    { id: 20, question: 'What is the mode of: 2, 3, 3, 4, 5, 5, 5, 6?', options: ['3', '4', '5', '6'], correctAnswer: 2 },
    { id: 21, question: 'What is the integral of 2x?', options: ['x', 'x²', '2x²', 'x² + C'], correctAnswer: 3 },
    { id: 22, question: 'What is the distance between points (0,0) and (3,4)?', options: ['3', '4', '5', '7'], correctAnswer: 2 },
    { id: 23, question: 'What is tan(45°)?', options: ['0', '0.5', '1', '√3'], correctAnswer: 2 },
    { id: 24, question: 'What is the sum of first 10 natural numbers?', options: ['45', '50', '55', '60'], correctAnswer: 2 },
    { id: 25, question: 'What is the probability of getting a head in a coin toss?', options: ['0', '0.25', '0.5', '1'], correctAnswer: 2 },
    { id: 26, question: 'What is the value of e (Euler\'s number) approximately?', options: ['2.18', '2.52', '2.72', '3.14'], correctAnswer: 2 },
    { id: 27, question: 'What is the determinant of [[2,3],[1,4]]?', options: ['5', '6', '7', '8'], correctAnswer: 0 },
    { id: 28, question: 'What is the quadratic formula for ax² + bx + c = 0?', options: ['x = -b/2a', 'x = (-b ± √(b²-4ac))/2a', 'x = b²-4ac', 'x = -c/b'], correctAnswer: 1 },
    { id: 29, question: 'What is the Pythagorean theorem?', options: ['a + b = c', 'a² + b² = c²', 'a² - b² = c²', 'ab = c²'], correctAnswer: 1 },
    { id: 30, question: 'What is the value of ∞ - ∞?', options: ['0', '∞', '-∞', 'Indeterminate'], correctAnswer: 3 }
];

// Question bank for Computer Science Midterm
const computerScienceQuestions = [
    { id: 1, question: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Program Utility', 'Computer Processing Unit'], correctAnswer: 0 },
    { id: 2, question: 'What is the binary representation of decimal 10?', options: ['1010', '1100', '1001', '1110'], correctAnswer: 0 },
    { id: 3, question: 'Which programming language is known as the "mother of all languages"?', options: ['Java', 'C', 'Python', 'Assembly'], correctAnswer: 1 },
    { id: 4, question: 'What does RAM stand for?', options: ['Random Access Memory', 'Read Access Memory', 'Rapid Access Memory', 'Run Access Memory'], correctAnswer: 0 },
    { id: 5, question: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 1 },
    { id: 6, question: 'Which data structure uses LIFO (Last In First Out)?', options: ['Queue', 'Stack', 'Array', 'Tree'], correctAnswer: 1 },
    { id: 7, question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'], correctAnswer: 0 },
    { id: 8, question: 'What is the output of: print(2 ** 3) in Python?', options: ['5', '6', '8', '9'], correctAnswer: 2 },
    { id: 9, question: 'Which sorting algorithm has the best average-case time complexity?', options: ['Bubble Sort', 'Merge Sort', 'Selection Sort', 'Insertion Sort'], correctAnswer: 1 },
    { id: 10, question: 'What does SQL stand for?', options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'], correctAnswer: 0 },
    { id: 11, question: 'What is the size of an IPv4 address?', options: ['16 bits', '32 bits', '64 bits', '128 bits'], correctAnswer: 1 },
    { id: 12, question: 'Which protocol is used for sending emails?', options: ['HTTP', 'FTP', 'SMTP', 'TCP'], correctAnswer: 2 },
    { id: 13, question: 'What is the base of hexadecimal number system?', options: ['2', '8', '10', '16'], correctAnswer: 3 },
    { id: 14, question: 'What does OOP stand for?', options: ['Object Oriented Programming', 'Objective Oriented Programming', 'Order Of Programming', 'Output Oriented Programming'], correctAnswer: 0 },
    { id: 15, question: 'Which company developed Java?', options: ['Microsoft', 'Sun Microsystems', 'Apple', 'IBM'], correctAnswer: 1 },
    { id: 16, question: 'What is the default port for HTTP?', options: ['21', '22', '80', '443'], correctAnswer: 2 },
    { id: 17, question: 'What does API stand for?', options: ['Application Programming Interface', 'Advanced Programming Interface', 'Application Process Integration', 'Automated Programming Interface'], correctAnswer: 0 },
    { id: 18, question: 'Which data structure is used for BFS (Breadth First Search)?', options: ['Stack', 'Queue', 'Tree', 'Graph'], correctAnswer: 1 },
    { id: 19, question: 'What is the full form of DNS?', options: ['Domain Name System', 'Digital Network System', 'Domain Network Service', 'Data Name System'], correctAnswer: 0 },
    { id: 20, question: 'What is the time complexity of accessing an element in an array?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctAnswer: 0 },
    { id: 21, question: 'Which keyword is used to define a function in Python?', options: ['function', 'def', 'func', 'define'], correctAnswer: 1 },
    { id: 22, question: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style System', 'Colorful Style Sheets'], correctAnswer: 0 },
    { id: 23, question: 'What is the maximum value of a byte?', options: ['127', '255', '256', '512'], correctAnswer: 1 },
    { id: 24, question: 'Which of these is NOT a programming paradigm?', options: ['Functional', 'Object-Oriented', 'Procedural', 'Sequential'], correctAnswer: 3 },
    { id: 25, question: 'What does DBMS stand for?', options: ['Database Management System', 'Data Backup Management System', 'Digital Base Management System', 'Database Monitoring System'], correctAnswer: 0 },
    { id: 26, question: 'What is the output of: 5 // 2 in Python?', options: ['2', '2.5', '3', '2.0'], correctAnswer: 0 },
    { id: 27, question: 'Which layer of OSI model handles routing?', options: ['Physical', 'Data Link', 'Network', 'Transport'], correctAnswer: 2 },
    { id: 28, question: 'What is a primary key in a database?', options: ['A unique identifier for a record', 'The first column', 'An encrypted field', 'A foreign reference'], correctAnswer: 0 },
    { id: 29, question: 'What does JSON stand for?', options: ['JavaScript Object Notation', 'Java Standard Object Notation', 'JavaScript Oriented Network', 'Java Serialized Object Notation'], correctAnswer: 0 },
    { id: 30, question: 'What is the worst-case time complexity of Quick Sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctAnswer: 2 }
];

export default function Exam() {
    const router = useRouter();
    const { type = 'physics' } = router.query; // Default to physics if no type specified

    // Select question bank based on exam type
    const getQuestionBank = () => {
        switch (type) {
            case 'math':
                return mathematicsQuestions;
            case 'cs':
                return computerScienceQuestions;
            case 'physics':
            default:
                return physicsQuestions;
        }
    };

    // Get exam metadata based on type
    const getExamMetadata = () => {
        switch (type) {
            case 'math':
                return {
                    title: 'Mathematics Final Exam',
                    subject: 'Mathematics',
                    duration: '2 hours',
                    timeInSeconds: 120 * 60
                };
            case 'cs':
                return {
                    title: 'Computer Science Midterm',
                    subject: 'Computer Science',
                    duration: '1.5 hours',
                    timeInSeconds: 90 * 60
                };
            case 'physics':
            default:
                return {
                    title: 'Physics Quiz',
                    subject: 'Physics',
                    duration: '45 minutes',
                    timeInSeconds: 45 * 60
                };
        }
    };

    const questions = getQuestionBank();
    const metadata = getExamMetadata();

    const [examStarted, setExamStarted] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<{ [key: number]: number }>({});
    const [timeRemaining, setTimeRemaining] = useState(metadata.timeInSeconds);
    const [examData] = useState({
        title: metadata.title,
        subject: metadata.subject,
        duration: metadata.duration,
        totalQuestions: questions.length,
    });

    // Timer countdown
    useEffect(() => {
        if (!examStarted) return;

        const timer = setInterval(() => {
            setTimeRemaining((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmitExam();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [examStarted]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleStartExam = () => {
        setExamStarted(true);
    };

    const handleNextQuestion = () => {
        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        }
    };

    const handlePreviousQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const handleAnswerChange = (answerIndex: number) => {
        setAnswers({
            ...answers,
            [currentQuestion]: answerIndex
        });
    };

    const handleSubmitExam = () => {
        const score = Object.keys(answers).reduce((total, questionIndex) => {
            const qIndex = parseInt(questionIndex);
            if (answers[qIndex] === questions[qIndex].correctAnswer) {
                return total + 1;
            }
            return total;
        }, 0);

        alert(`Exam submitted successfully!\n\nYou answered ${Object.keys(answers).length} out of ${questions.length} questions.\nScore: ${score}/${questions.length}`);
        router.push('/dashboard');
    };

    return (
        <>
            <Head>
                <title>{examData.title} - Anti-Cheat Exam</title>
                <meta name="description" content="Secure online exam with AI monitoring" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>

            <main style={{ minHeight: '100vh', background: '#f9fafb' }}>
                {/* Header */}
                <nav style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '15px 50px',
                    background: 'white',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 100,
                }}>
                    <div>
                        <h2 style={{
                            margin: 0,
                            fontSize: '20px',
                            color: '#667eea',
                        }}>
                            {examData.title}
                        </h2>
                        <p style={{
                            margin: '5px 0 0',
                            fontSize: '14px',
                            color: '#6b7280',
                        }}>
                            {examData.subject} • {examData.totalQuestions} Questions
                        </p>
                    </div>

                    {examStarted && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '20px',
                        }}>
                            <div style={{
                                padding: '10px 20px',
                                background: timeRemaining < 300 ? '#fee2e2' : '#dbeafe',
                                borderRadius: '8px',
                                fontWeight: 'bold',
                                fontSize: '18px',
                                color: timeRemaining < 300 ? '#dc2626' : '#1e40af',
                            }}>
                                ⏱️ {formatTime(timeRemaining)}
                            </div>
                            <button
                                onClick={handleSubmitExam}
                                style={{
                                    padding: '10px 25px',
                                    background: '#10b981',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                }}
                            >
                                Submit Exam
                            </button>
                        </div>
                    )}
                </nav>

                {!examStarted ? (
                    // Pre-Exam Instructions
                    <div style={{
                        maxWidth: '900px',
                        margin: '50px auto',
                        padding: '0 20px',
                    }}>
                        <div style={{
                            background: 'white',
                            padding: '40px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                        }}>
                            <h1 style={{
                                fontSize: '32px',
                                marginBottom: '20px',
                                color: '#1f2937',
                            }}>
                                Exam Instructions
                            </h1>

                            <div style={{
                                background: '#fef3c7',
                                border: '2px solid #fbbf24',
                                borderRadius: '8px',
                                padding: '20px',
                                marginBottom: '30px',
                            }}>
                                <h3 style={{ marginTop: 0, color: '#92400e' }}>⚠️ Important Notice</h3>
                                <p style={{ marginBottom: 0, color: '#92400e' }}>
                                    This exam is monitored by AI-powered anti-cheat detection. Any suspicious
                                    activity will be flagged and reported to your instructor.
                                </p>
                            </div>

                            <h3 style={{ color: '#1f2937' }}>Before You Begin:</h3>
                            <ul style={{ color: '#6b7280', lineHeight: '1.8' }}>
                                <li>Ensure you have a stable internet connection</li>
                                <li>Find a quiet, well-lit space</li>
                                <li>Remove all unauthorized materials from your desk</li>
                                <li>Make sure your camera is working properly</li>
                                <li>Only one person should be in the frame during the exam</li>
                                <li>Keep your face visible to the camera at all times</li>
                                <li>Do not use mobile phones, books, or other devices</li>
                            </ul>

                            <h3 style={{ color: '#1f2937', marginTop: '30px' }}>Exam Details:</h3>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, 1fr)',
                                gap: '15px',
                                marginBottom: '30px',
                            }}>
                                <InfoItem label="Duration" value={examData.duration} />
                                <InfoItem label="Questions" value={`${examData.totalQuestions} questions`} />
                                <InfoItem label="Subject" value={examData.subject} />
                                <InfoItem label="Type" value="Multiple Choice" />
                            </div>

                            <div style={{
                                background: '#eff6ff',
                                border: '2px solid #3b82f6',
                                borderRadius: '8px',
                                padding: '20px',
                                marginBottom: '30px',
                            }}>
                                <h3 style={{ marginTop: 0, color: '#1e40af' }}>
                                    🎥 Camera Monitoring
                                </h3>
                                <p style={{ color: '#1e40af', marginBottom: 0 }}>
                                    Once you start the exam, your camera will be activated for continuous monitoring.
                                    The AI system will detect faces, unauthorized devices, and suspicious behavior.
                                    Please allow camera access when prompted.
                                </p>
                            </div>

                            <div style={{ textAlign: 'center' }}>
                                <button
                                    onClick={handleStartExam}
                                    style={{
                                        padding: '15px 50px',
                                        fontSize: '18px',
                                        background: '#667eea',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        marginRight: '15px',
                                    }}
                                >
                                    Start Exam
                                </button>
                                <Link
                                    href="/dashboard"
                                    style={{
                                        padding: '15px 50px',
                                        fontSize: '18px',
                                        background: '#e5e7eb',
                                        color: '#6b7280',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontWeight: 'bold',
                                        textDecoration: 'none',
                                        display: 'inline-block',
                                    }}
                                >
                                    Cancel
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    // Exam Interface
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 400px',
                        gap: '20px',
                        maxWidth: '1600px',
                        margin: '20px auto',
                        padding: '0 20px',
                    }}>
                        {/* Questions Section */}
                        <div style={{
                            background: 'white',
                            padding: '30px',
                            borderRadius: '12px',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        }}>
                            <h2 style={{ marginTop: 0, color: '#1f2937' }}>
                                Question {currentQuestion + 1} of {examData.totalQuestions}
                            </h2>

                            <div style={{
                                padding: '20px',
                                background: '#f9fafb',
                                borderRadius: '8px',
                                marginBottom: '20px',
                            }}>
                                <p style={{ fontSize: '18px', color: '#1f2937', lineHeight: '1.6' }}>
                                    {questions[currentQuestion].question}
                                </p>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                {questions[currentQuestion].options.map((option, index) => (
                                    <label
                                        key={index}
                                        style={{
                                            padding: '15px',
                                            background: answers[currentQuestion] === index ? '#dbeafe' : '#f9fafb',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            border: answers[currentQuestion] === index ? '2px solid #3b82f6' : '2px solid transparent',
                                        }}
                                    >
                                        <input
                                            type="radio"
                                            name={`question${currentQuestion}`}
                                            value={option}
                                            checked={answers[currentQuestion] === index}
                                            onChange={() => handleAnswerChange(index)}
                                        />
                                        <span style={{ fontSize: '16px', color: '#1f2937' }}>{option}</span>
                                    </label>
                                ))}
                            </div>

                            <div style={{
                                marginTop: '30px',
                                display: 'flex',
                                justifyContent: 'space-between',
                            }}>
                                <button
                                    onClick={handlePreviousQuestion}
                                    disabled={currentQuestion === 0}
                                    style={{
                                        padding: '12px 30px',
                                        background: currentQuestion === 0 ? '#f3f4f6' : '#e5e7eb',
                                        color: currentQuestion === 0 ? '#9ca3af' : '#6b7280',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontWeight: 'bold',
                                        cursor: currentQuestion === 0 ? 'not-allowed' : 'pointer',
                                    }}
                                >
                                    ← Previous
                                </button>
                                <button
                                    onClick={handleNextQuestion}
                                    disabled={currentQuestion === questions.length - 1}
                                    style={{
                                        padding: '12px 30px',
                                        background: currentQuestion === questions.length - 1 ? '#f3f4f6' : '#667eea',
                                        color: currentQuestion === questions.length - 1 ? '#9ca3af' : 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        fontWeight: 'bold',
                                        cursor: currentQuestion === questions.length - 1 ? 'not-allowed' : 'pointer',
                                    }}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>

                        {/* Monitoring Panel */}
                        <div>
                            <EnhancedCheatingDetector />

                            <div style={{
                                marginTop: '20px',
                                background: '#fee2e2',
                                border: '2px solid #ef4444',
                                borderRadius: '8px',
                                padding: '15px',
                            }}>
                                <h4 style={{ marginTop: 0, color: '#991b1b' }}>⚠️ Monitoring Active</h4>
                                <p style={{ fontSize: '14px', color: '#991b1b', marginBottom: 0 }}>
                                    Your exam session is being monitored. Any violations will be recorded.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}

const InfoItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div style={{
        padding: '15px',
        background: '#f9fafb',
        borderRadius: '8px',
    }}>
        <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '5px' }}>{label}</div>
        <div style={{ fontSize: '16px', color: '#1f2937', fontWeight: 'bold' }}>{value}</div>
    </div>
);
