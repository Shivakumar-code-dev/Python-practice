// 🔥 Generate Email Automatically
function generateEmail(name) {
    return name.toLowerCase().replace(/\s+/g, "") + "@gmail.com";
}

// Sample Names Pool
const firstNames = [
    "Aarav","Vivaan","Aditya","Vihaan","Arjun","Reyansh","Krishna","Ishaan",
    "Shaurya","Atharv","Rohan","Karan","Siddharth","Aryan","Dhruv",
    "Ananya","Diya","Meera","Aadhya","Sara","Ira","Riya","Sneha",
    "Vidya","Deepa","Jyothi","Tejas","Omkar","Farhan","Seema","Gopal"
];

const lastNames = [
    "Sharma","Verma","Reddy","Patel","Singh","Agarwal","Iyer",
    "Joshi","Dubey","Shah","Rajan","Kaur","Hegde","Subramanian"
];

const branches = ["CS","MCA","IT","ECE","EEE"];

// Generate 200 Students
const students = [];

for(let i = 1; i <= 200; i++) {

    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = first + " " + last;

    const branch = branches[Math.floor(Math.random() * branches.length)];

    const cgpa = (Math.random() * 4 + 6).toFixed(1); // CGPA between 6.0 - 10.0
    const backlogs = Math.floor(Math.random() * 3);  // 0,1,2

    const usn = branch + (22000 + i);

    students.push({
        name,
        usn,
        branch,
        cgpa,
        backlogs
    });
}

// Load Students Into Table
const studentBody = document.getElementById("studentBody");

students.forEach(student => {

    const status = student.backlogs == 0
        ? `<span style="color:#22c55e;font-weight:bold;">YES</span>`
        : `<span style="color:#ef4444;font-weight:bold;">NO</span>`;

    const row = `
        <tr>
            <td>${student.name}</td>
            <td>${generateEmail(student.name)}</td>
            <td>${student.usn}</td>
            <td>${student.branch}</td>
            <td>${student.cgpa}</td>
            <td>${student.backlogs}</td>
            <td>${status}</td>
        </tr>
    `;

    studentBody.innerHTML += row;
});