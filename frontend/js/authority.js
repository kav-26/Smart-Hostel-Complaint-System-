const API_URL = "http://localhost:5000/api/complaints"; // adjust if needed

window.onload = function () {
    fetchComplaints();
};

function fetchComplaints() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {

            document.getElementById("totalCount").innerText = data.length;

            let pending = 0, progress = 0, resolved = 0;
            let table = "";

            data.forEach(c => {

                if (c.status === "Pending") pending++;
                if (c.status === "In Progress") progress++;
                if (c.status === "Resolved") resolved++;

                table += `
                    <tr>
                        <td>${c.studentName}</td>
                        <td>${c.roomNumber}</td>
                        <td>${c.category}</td>
                        <td>${c.description}</td>
                        <td>${c.status}</td>
                        <td>
                            <select onchange="updateStatus('${c._id}', this.value)" class="form-select">
                                <option>Change Status</option>
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Resolved</option>
                            </select>
                        </td>
                    </tr>
                `;
            });

            document.getElementById("pendingCount").innerText = pending;
            document.getElementById("progressCount").innerText = progress;
            document.getElementById("resolvedCount").innerText = resolved;

            document.getElementById("complaintTable").innerHTML = table;
        });
}

function updateStatus(id, newStatus) {
    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: newStatus })
    })
    .then(() => {
        fetchComplaints();
    });
}

function logout() {
    alert("Logged out!");
    window.location.href = "login.html";
}
