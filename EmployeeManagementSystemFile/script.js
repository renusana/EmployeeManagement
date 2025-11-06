let employees = [];

// Fetch employee data from JSON file
async function fetchEmployees() {
    try {
        const response = await fetch("employees.json");
        employees = await response.json();
        displayEmployees();
    } catch (error) {
        console.error("Error loading employee data:", error);
    }
}

// Display employees on the page
function displayEmployees() {
    const list = document.getElementById("employeeList");
    list.innerHTML = "";

    employees.forEach((emp, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
      <span>${emp.name} — <em>${emp.role}</em></span>
      <button class="delete-btn" onclick="deleteEmployee(${index})">Delete</button>
    `;
        list.appendChild(li);
    });
}

// Add new employee
document.getElementById("addBtn").addEventListener("click", () => {
    const name = document.getElementById("empName").value.trim();
    const role = document.getElementById("empRole").value.trim();

    if (!name || !role) {
        alert("Please enter both name and role.");
        return;
    }

    const newEmployee = {
        id: employees.length + 1,
        name: name,
        role: role
    };

    employees.push(newEmployee);
    displayEmployees();

    // Clear input fields
    document.getElementById("empName").value = "";
    document.getElementById("empRole").value = "";

    // (optional) Show updated list in console
    console.log(employees);
});

// Delete employee
function deleteEmployee(index) {
    employees.splice(index, 1);
    displayEmployees();
}

// Initial load
fetchEmployees();
