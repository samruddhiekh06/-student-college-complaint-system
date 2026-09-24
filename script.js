
```javascript
function loadComplaints() {

    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    let total = complaints.length;

    let pending = complaints.filter(function(c) {
        return c.status == "Pending";
    }).length;

    let progress = complaints.filter(function(c) {
        return c.status == "In Progress";
    }).length;

    let solved = complaints.filter(function(c) {
        return c.status == "Solved";
    }).length;

    document.getElementById("total").innerHTML = total;
    document.getElementById("pending").innerHTML = pending;
    document.getElementById("progress").innerHTML = progress;
    document.getElementById("solved").innerHTML = solved;

    let list = document.getElementById("complaintList");

    if (complaints.length == 0) {
        list.innerHTML = "<p>No complaints available.</p>";
        return;
    }

    list.innerHTML = "";

    complaints.forEach(function(c, index) {

        list.innerHTML += `
        
        <div class="complaint-box">

            <h3>${c.id}</h3>

            <p><b>Student Name:</b> ${c.studentName}</p>

            <p><b>Roll Number:</b> ${c.rollNumber}</p>

            <p><b>Department:</b> ${c.department}</p>

            <p><b>Category:</b> ${c.category}</p>

            <p><b>Subject:</b> ${c.subject}</p>

            <p><b>Description:</b> ${c.description}</p>

            <p><b>Date & Time:</b> ${c.date}</p>

            <p><b>Current Status:</b> ${c.status}</p>

            <button onclick="changeStatus(${index}, 'Pending')">
                Pending
            </button>

            <button onclick="changeStatus(${index}, 'In Progress')">
                In Progress
            </button>

            <button onclick="changeStatus(${index}, 'Solved')">
                Solved
            </button>

        </div>
        
        `;
    });
}


function changeStatus(index, newStatus) {

    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    complaints[index].status = newStatus;

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    loadComplaints();
}


if (document.getElementById("complaintList")) {
    loadComplaints();
}
```
```javascript
function loadComplaints() {

    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    let total = complaints.length;

    let pending = complaints.filter(function(c) {
        return c.status == "Pending";
    }).length;

    let progress = complaints.filter(function(c) {
        return c.status == "In Progress";
    }).length;

    let solved = complaints.filter(function(c) {
        return c.status == "Solved";
    }).length;

    document.getElementById("total").innerHTML = total;
    document.getElementById("pending").innerHTML = pending;
    document.getElementById("progress").innerHTML = progress;
    document.getElementById("solved").innerHTML = solved;

    let list = document.getElementById("complaintList");

    if (complaints.length == 0) {
        list.innerHTML = "<p>No complaints available.</p>";
        return;
    }

    list.innerHTML = "";

    complaints.forEach(function(c, index) {

        list.innerHTML += `
        
        <div class="complaint-box">

            <h3>${c.id}</h3>

            <p><b>Student Name:</b> ${c.studentName}</p>

            <p><b>Roll Number:</b> ${c.rollNumber}</p>

            <p><b>Department:</b> ${c.department}</p>

            <p><b>Category:</b> ${c.category}</p>

            <p><b>Subject:</b> ${c.subject}</p>

            <p><b>Description:</b> ${c.description}</p>

            <p><b>Date & Time:</b> ${c.date}</p>

            <p><b>Current Status:</b> ${c.status}</p>

            <button onclick="changeStatus(${index}, 'Pending')">
                Pending
            </button>

            <button onclick="changeStatus(${index}, 'In Progress')">
                In Progress
            </button>

            <button onclick="changeStatus(${index}, 'Solved')">
                Solved
            </button>

        </div>
        
        `;
    });
}


function changeStatus(index, newStatus) {

    let complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    complaints[index].status = newStatus;

    localStorage.setItem(
        "complaints",
        JSON.stringify(complaints)
    );

    loadComplaints();
}


if (document.getElementById("complaintList")) {
    loadComplaints();
}
```
