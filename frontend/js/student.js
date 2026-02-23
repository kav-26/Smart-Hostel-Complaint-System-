const API_URL = "http://localhost:5000/api/complaints";

window.onload = function () {
    fetchMyComplaints();
};

async function submitComplaint() {
    const roomNumber = document.getElementById("roomNumber").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;

    if (!roomNumber || !category || !description) {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/student/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",   
            body: JSON.stringify({
                roomNumber,
                category,
                description
            })
        });

        const data = await response.text();
        alert(data);

    } catch (error) {
        console.error(error);
        alert("Error submitting complaint");
    }
}
