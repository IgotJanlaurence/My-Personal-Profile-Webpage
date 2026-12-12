
/*
  2.8 Creating Your First JavaScript Program
  Student: Jan Laurence Igot
  Purpose: Declares variables for student info, logs them to the console, and shows them on the page.
*/

// Student full name (constant value)
const studentName = "Jan Laurence Igot";

// Student age (number value)
let studentAge = 17;

// Student grade level and section
const gradeAndSection = "Grade 11 - ICT";

// Student favorite subject
let favoriteSubject = "Computer Programming";

// Print student details to the browser console
console.log("Student Name:", studentName);
console.log("Age:", studentAge);
console.log("Grade and Section:", gradeAndSection);
console.log("Favorite Subject:", favoriteSubject);

// Show student details on the webpage
document.getElementById("studentName").textContent = studentName;
document.getElementById("studentAge").textContent = studentAge;
document.getElementById("gradeSection").textContent = gradeAndSection;
document.getElementById("favoriteSubject").textContent = favoriteSubject;
