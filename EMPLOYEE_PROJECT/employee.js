let employees = JSON.parse(localStorage.getItem("employees")) || [];

displayEmployees();

function addEmployee() {

    let name = document.getElementById("empName").value;
    let age = document.getElementById("empAge").value;
    let email = document.getElementById("empEmail").value;
    let role = document.getElementById("empRole").value;
    let phone = document.getElementById("empPhone").value;
    let department = document.getElementById("empDepartment").value;
    let salary = document.getElementById("empSalary").value;

    if (
        name === "" ||
        age === "" ||
        role === "" ||
        department === "" ||
        salary === ""
    ) {
        alert("Please fill all required fields");
        return;
    }

    let employee = {
        id: Date.now(),
        name: name,
        age: age,
        email: email,
        role: role,
        phone: phone,
        department: department,
        salary: salary
    };

    employees.push(employee);

    localStorage.setItem("employees", JSON.stringify(employees));

    clearForm();
    displayEmployees();
}

function displayEmployees() {

    let table = document.getElementById("employeeTable");

    table.innerHTML = "";

    employees.forEach(function(emp) {

        table.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.age}</td>
                <td>${emp.email}</td>
                <td>${emp.role}</td>
                <td>${emp.phone}</td>
                <td>${emp.department}</td>
                <td>${emp.salary}</td>
                <td>
                    <button class="edit-btn" onclick="editEmployee(${emp.id})">
                        Edit
                    </button>

                    <button class="delete-btn" onclick="deleteEmployee(${emp.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function clearForm() {

    document.getElementById("empName").value = "";
    document.getElementById("empAge").value = "";
    document.getElementById("empEmail").value = "";
    document.getElementById("empRole").value = "";
    document.getElementById("empPhone").value = "";
    document.getElementById("empDepartment").value = "";
    document.getElementById("empSalary").value = "";
}

function deleteEmployee(id) {

    employees = employees.filter(emp => emp.id !== id);

    localStorage.setItem("employees", JSON.stringify(employees));

    displayEmployees();
}

function editEmployee(id) {

    let employee = employees.find(emp => emp.id === id);

    document.getElementById("empName").value = employee.name;
    document.getElementById("empAge").value = employee.age;
    document.getElementById("empEmail").value = employee.email;
    document.getElementById("empRole").value = employee.role;
    document.getElementById("empPhone").value = employee.phone;
    document.getElementById("empDepartment").value = employee.department;
    document.getElementById("empSalary").value = employee.salary;

    deleteEmployee(id);
}

function searchEmployee() {

    let value = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("#employeeTable tr");

    rows.forEach(function(row) {

        let text = row.textContent.toLowerCase();

        row.style.display = text.includes(value) ? "" : "none";
    });
}