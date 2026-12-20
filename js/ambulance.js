const ambulanceForm = document.getElementById("ambulanceForm");
const ambulanceList = document.getElementById("ambulanceList");

function displayAmbulanceRequests() {
    const requests =
        JSON.parse(localStorage.getItem("ambulanceRequests")) || [];

    ambulanceList.innerHTML = "";

    if (requests.length === 0) {
        ambulanceList.textContent = "No pickup requests yet.";
        return;
    }

    requests.forEach((request, index) => {
        const item = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = "🚑 " + request.animalName;

        const details = document.createElement("p");
        details.textContent =
            "Owner: " + request.ownerName +
            " | Contact: " + request.contact +
            " | Animal Type: " + request.animalType +
            " | Address: " + request.address +
            " | Date: " + request.date +
            " | Time: " + request.time +
            " | Priority: " + request.priority +
            " | Reason: " + request.reason;

        const status = document.createElement("p");
        status.textContent = "Status: " + request.status;

        const statusSelect = document.createElement("select");

        ["Pending", "Accepted", "Picked Up", "Completed", "Cancelled"]
            .forEach(value => {
                const option = document.createElement("option");
                option.value = value;
                option.textContent = value;

                if (request.status === value) {
                    option.selected = true;
                }

                statusSelect.appendChild(option);
            });

        statusSelect.addEventListener("change", function () {
            const allRequests =
                JSON.parse(localStorage.getItem("ambulanceRequests")) || [];

            allRequests[index].status = statusSelect.value;

            localStorage.setItem(
                "ambulanceRequests",
                JSON.stringify(allRequests)
            );

            displayAmbulanceRequests();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Request";

        deleteButton.addEventListener("click", function () {
            const allRequests =
                JSON.parse(localStorage.getItem("ambulanceRequests")) || [];

            allRequests.splice(index, 1);

            localStorage.setItem(
                "ambulanceRequests",
                JSON.stringify(allRequests)
            );

            displayAmbulanceRequests();
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(status);
        item.appendChild(statusSelect);
        item.appendChild(deleteButton);

        ambulanceList.appendChild(item);
    });
}

ambulanceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const request = {
        ownerName: document.getElementById("ownerName").value.trim(),
        contact: document.getElementById("contact").value.trim(),
        animalName: document.getElementById("animalName").value.trim(),
        animalType: document.getElementById("animalType").value.trim(),
        address: document.getElementById("pickupAddress").value.trim(),
        date: document.getElementById("pickupDate").value,
        time: document.getElementById("pickupTime").value,
        priority: document.getElementById("pickupPriority").value,
        reason: document.getElementById("pickupReason").value.trim(),
        status: "Pending"
    };

    const requests =
        JSON.parse(localStorage.getItem("ambulanceRequests")) || [];

    requests.push(request);

    localStorage.setItem(
        "ambulanceRequests",
        JSON.stringify(requests)
    );

    alert("Animal pickup request submitted successfully!");

    ambulanceForm.reset();
    displayAmbulanceRequests();
});

displayAmbulanceRequests();