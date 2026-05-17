
// 1. DATA STRUCTURE & STATE MANAGEMENT


// We check if there are any students saved in the browser's memory (localStorage).
// If there are, we turn that data back into a JavaScript array using JSON.parse().
// If localStorage is empty, we start with an empty array [].
let students = JSON.parse(localStorage.getItem('students')) || [];



// 2. DOM ELEMENT SELECTORS

// Here, we grab references to the HTML items so we can read from them or update them.
const studentForm = document.getElementById('student-form');
const studentNameInput = document.getElementById('student-name');
const studentGradeInput = document.getElementById('student-grade');
const errorDisplay = document.getElementById('error-message');
const studentTableBody = document.getElementById('student-table-body');
const averageGradeDisplay = document.getElementById('average-grade');


// Run the UI update right away when the page opens so any saved data appears.
updateUI();


// 3. EVENT HANDLING & VALIDATION


// Listen for when the user clicks the "Add Student" submit button
studentForm.addEventListener('submit', function (event) {
    // Stop the form from refreshing the page (which is standard HTML behavior)
    event.preventDefault(); 
    
    // Clear out any old error messages from previous attempts
    errorDisplay.textContent = "";

    // Grab values from the input boxes. .trim() removes accidental blank spaces.
    const nameValue = studentNameInput.value.trim();
    const gradeValue = parseFloat(studentGradeInput.value);

    // --- Validation Rules ---
    // Rule A: Check if name is blank
    if (nameValue === "") {
        errorDisplay.textContent = "Error: Student name cannot be empty.";
        return; // 'return' stops the function immediately so the invalid student isn't added
    }

    // Rule B: Check if grade is missing, below 0, or above 100
    if (isNaN(gradeValue) || gradeValue < 0 || gradeValue > 100) {
        errorDisplay.textContent = "Error: Grade must be a number between 0 and 100.";
        return; 
    }

    // If validation passes, create a student Object matching the exact assignment requirements
    const newStudent = {
        id: Date.now(), // Uses the current exact time timestamp to create a unique ID numbers
        name: nameValue,
        grade: gradeValue
    };

    // Push the newly created object into our global array list
    students.push(newStudent);

    // Save the array and update the website screen
    saveAndRefresh();

    // Reset the input fields so the user can type the next student smoothly
    studentForm.reset();
});



// 4. CORE MATH & LOGIC FUNCTIONS


// Function to calculate the average score
function calculateAverage() {
    // If there are no students, the average is simply 0 (avoids a Math error dividing by zero)
    if (students.length === 0) return 0;
    
    // Loop through the students to add all of their grades up
    let total = 0;
    for (let i = 0; i < students.length; i++) {
        total += students[i].grade;
    }
    
    // Divide total score by the total number of students. 
    // .toFixed(1) rounds it cleanly to one decimal place (e.g., 85.5)
    return (total / students.length).toFixed(1);
}

// Helper function to save changes to localStorage and rebuild the UI
function saveAndRefresh() {
    // BONUS REQUIREMENT: Turn the JavaScript array into a text string and save it
    localStorage.setItem('students', JSON.stringify(students));
    
    // Re-draw the screen to reflect the changes
    updateUI();
}



// 5. DYNAMIC DOM MANIPULATION


// This function wipes out the current visible list and rebuilds it using the modern array data
function updateUI() {
    // Empty out everything currently inside the HTML table body
    studentTableBody.innerHTML = "";

    // Get the latest calculated average
    const average = calculateAverage();
    
    // Display the average inside our HTML span
    averageGradeDisplay.textContent = average;

    // Loop through our array of student objects to build the table dynamically
    students.forEach(student => {
        // Create an empty table row HTML element (<tr>)
        const row = document.createElement('tr');

        // BONUS REQUIREMENT: Highlight students scoring higher than the class average
        if (student.grade > average) {
            row.classList.add('highlight-above-average'); // Applies the green CSS rule
        }

        // Fill out the HTML inner contents of that row with data and a custom delete button
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;

        // Actually insert that completed row directly into the visible HTML structure
        studentTableBody.appendChild(row);
    });
}



// 6. DELETE FUNCTIONALITY


// This function fires when a specific student's Delete button is clicked
window.deleteStudent = function(id) {
    // .filter keeps every student EXCEPT the one matching the clicked unique ID
    students = students.filter(student => student.id !== id);
    
    // Save our filtered data and refresh the webpage
    saveAndRefresh();
};