// ========== QUESTION 1: Create Student Objects ==========
const students = [
    {
        id: 1,
        name: 'Alice Johnson',
        age: 20,
        grades: [85, 92, 78]
    },
    {
        id: 2,
        name: 'Adebola Kelvin',
        age: 22,
        grades: [90, 88, 94]
    },
    {
        id: 3,
        name: 'Olawuyi Funmi',
        age: 19,
        grades: [76, 82, 79]
    },
    {
        id: 4,
        name: 'Atinuke kemi',
        age: 21,
        grades: [95, 89, 91]
    },
    {
        id: 5,
        name: 'Emma Wilson',
        age: 20,
        grades: [88, 84, 92]
    }
];

console.log("Question 1: Students array created with 5 students");

// ========== QUESTION 2: Calculate Averages ==========
function calculateAverage(grades) {
    const sum = grades.reduce((total, grade) => total + grade, 0);
    const average = sum / grades.length;
    return Math.round(average * 100) / 100;
}

const studentsWithAverage = students.map(student => {
    return {
        ...student,
        average: calculateAverage(student.grades)
    };
});

console.log("\nQuestion 2: Students with averages:");
console.log(studentsWithAverage);

// ========== QUESTION 3: Filter Passing Students ==========
function getPassingStudents(students) {
    return students.filter(student => student.average >= 60);
}

const passing = getPassingStudents(studentsWithAverage);
console.log("\nQuestion 3: Passing students (average >= 60):");
console.log(passing);

// ========== QUESTION 4: Calculate Class Average ==========
function calculateClassAverage(students) {
    if (students.length === 0) {
        return 0;
    }

    const total = students.reduce((sum, student) => {
        return sum + student.average;
    }, 0);

    const classAverage = total / students.length;
    return Math.round(classAverage * 100) / 100;
}

const classAvg = calculateClassAverage(studentsWithAverage);
console.log(`\nQuestion 4: Class average = ${classAvg}`);

// ========== QUESTION 5: Find Student by ID ==========
function findStudentById(students, id) {
    return students.find(student => student.id === id) || null;
}

const student = findStudentById(students, 3);
console.log("\nQuestion 5: Student with ID 3:");
console.log(student);

// ========== ADDITIONAL TESTING ==========
console.log("\n=== Additional Tests ===");

// Test findStudentById with non-existent ID
console.log("Student with ID 99:", findStudentById(students, 99));

// Test class average with empty array
console.log("Class average of empty array:", calculateClassAverage([]));

// Test passing students count
console.log(`Number of passing students: ${passing.length}`);

// Test calculateAverage function directly
console.log("Average of [100, 90, 80]:", calculateAverage([100, 90, 80]));