const API = "http://localhost:8080/patients";

function addPatient() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const disease = document.getElementById("disease").value;

    if (!name || !age || !disease) {
        alert("Please fill all fields");
        return;
    }

    const patient = { name, age, disease };

    fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patient)
    })
    .then(() => {
        clearFields();
        getPatients();
    });
}

function getPatients() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("list");
        list.innerHTML = "";

        data.forEach(p => {
            const li = document.createElement("li");

            li.innerHTML = `
                ${p.name} (Age: ${p.age}) - ${p.disease}
                <button class="delete-btn" onclick="deletePatient(${p.id})">Delete</button>
            `;

            list.appendChild(li);
        });
    });
}

function deletePatient(id) {
    fetch(API + "/" + id, {
        method: "DELETE"
    })
    .then(() => getPatients());
}

function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("disease").value = "";
}

// Load data on page load
getPatients();