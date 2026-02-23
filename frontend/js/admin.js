const API_URL = "http://localhost:5000/api/complaints";

window.onload = function () {
    fetchComplaints();
};

function fetchComplaints() {

    fetch(API_URL)
    .then(res => res.json())
    .then(data => {

        let total = data.length;
        let pending = 0;
        let inprogress = 0;
        let resolved = 0;

        let table = "";

        data.forEach(c => {

            if (c.status === "Pending") pending++;
            if (c.status === "In Progress") inprogress++;
            if (c.status === "Resolved") resolved++;

            table += `
                <tr>
                    <td>${c.studentName}</td>
                    <td>${c.category}</td>
                    <td>${c.roomNumber}</td>
                    <td>${c.description}</td>
                    <td>${c.status}</td>
                </tr>
            `;
        });

        document.getElementById("total").innerText = total;
        document.getElementById("pending").innerText = pending;
        document.getElementById("inprogress").innerText = inprogress;
        document.getElementById("resolved").innerText = resolved;

        document.getElementById("complaintTable").innerHTML = table;
    });
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}
