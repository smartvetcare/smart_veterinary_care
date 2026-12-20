const appointmentForm = document.getElementById("appointmentForm");
const appointmentSearch = document.getElementById("appointmentSearch");
const appointmentSubmitButton = document.getElementById("appointmentSubmitButton");
const cancelButton = document.getElementById("cancelAppointmentEditButton");

let editingIndex = -1;


// Emergency alarm sound
function playEmergencyAlarm() {

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        alert("Emergency booked! Audio is not supported in this browser.");
        return;
    }

    const audio = new AudioContextClass();

    audio.resume().then(() => {

        for (let i = 0; i < 3; i++) {

            const oscillator = audio.createOscillator();
            const gain = audio.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = 880;

            oscillator.connect(gain);
            gain.connect(audio.destination);

            const startTime = audio.currentTime + i * 0.4;

            gain.gain.setValueAtTime(0.3, startTime);
            gain.gain.setValueAtTime(0, startTime + 0.2);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.2);
        }

        setTimeout(() => audio.close(), 1800);

    }).catch(() => {
        audio.close();
        alert("Emergency booked, but the browser could not play the alarm.");
    });
}


// Display and search appointments
function displayAppointments() {

    const appointmentList = document.getElementById("appointmentList");
    const emergencyList = document.getElementById("emergencyList");

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    const searchText = appointmentSearch.value.toLowerCase().trim();

    appointmentList.innerHTML = "";
    emergencyList.innerHTML = "";

    const filteredAppointments = appointments
        .map((appointment, index) => ({ appointment, index }))
        .filter(({ appointment }) =>
            (appointment.animal || "").toLowerCase().includes(searchText) ||
            (appointment.owner || "").toLowerCase().includes(searchText) ||
            (appointment.doctor || "").toLowerCase().includes(searchText)
        );

    let normalCount = 0;
    let emergencyCount = 0;

    filteredAppointments.forEach(({ appointment, index }) => {

        const isEmergency = appointment.priority === "Emergency";

        const item = document.createElement("div");
        const heading = document.createElement("h3");
        const details = document.createElement("p");
        const priorityText = document.createElement("p");

        heading.textContent = "🐾 " + (appointment.animal || "Animal");

        details.textContent =
            "Owner: " + appointment.owner +
            " | Veterinarian: " + appointment.doctor +
            " | Date: " + appointment.date +
            " | Time: " + appointment.time +
            " | Reason: " + appointment.reason;

        priorityText.textContent = isEmergency
            ? "🚨 EMERGENCY APPOINTMENT"
            : "Normal Appointment";

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "✏️ Edit";

        editButton.addEventListener("click", function() {

            const inputs = appointmentForm.querySelectorAll("input");

            inputs[0].value = appointment.animal || "";
            inputs[1].value = appointment.owner || "";
            inputs[2].value = appointment.doctor || "";
            inputs[3].value = appointment.date || "";
            inputs[4].value = appointment.time || "";
            inputs[5].value = appointment.reason || "";

            appointmentForm.querySelector("select").value =
                appointment.priority || "Normal";

            editingIndex = index;

            appointmentSubmitButton.textContent = "Update Appointment";
            cancelButton.style.display = "inline-block";

            appointmentForm.scrollIntoView({ behavior: "smooth" });
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.addEventListener("click", function() {

            if (!confirm("Are you sure you want to delete this appointment?")) {
                return;
            }

            const allAppointments =
                JSON.parse(localStorage.getItem("appointments")) || [];

            allAppointments.splice(index, 1);

            localStorage.setItem(
                "appointments",
                JSON.stringify(allAppointments)
            );

            if (editingIndex === index) {
                resetAppointmentForm();
            }

            displayAppointments();
        });

        item.appendChild(heading);
        item.appendChild(details);
        item.appendChild(priorityText);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        if (isEmergency) {
            emergencyList.appendChild(item);
            emergencyCount++;
        } else {
            appointmentList.appendChild(item);
            normalCount++;
        }
    });

    if (normalCount === 0) {
        appointmentList.textContent = searchText
            ? "No matching normal appointments found."
            : "No normal appointments booked yet.";
    }

    if (emergencyCount === 0) {
        emergencyList.textContent = searchText
            ? "No matching emergency appointments found."
            : "No emergency appointments booked yet.";
    }
}


// Reset form
function resetAppointmentForm() {

    appointmentForm.reset();

    editingIndex = -1;

    appointmentSubmitButton.textContent = "Book Appointment";
    cancelButton.style.display = "none";
}


// Book or update appointment
appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs = appointmentForm.querySelectorAll("input");
    const priority = appointmentForm.querySelector("select").value;

    const appointment = {
        animal: inputs[0].value.trim(),
        owner: inputs[1].value.trim(),
        doctor: inputs[2].value.trim(),
        date: inputs[3].value,
        time: inputs[4].value,
        reason: inputs[5].value.trim(),
        priority: priority
    };

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    if (editingIndex === -1) {

        appointments.push(appointment);

        if (priority === "Emergency") {
            alert("🚨 Emergency Appointment Booked!");
            playEmergencyAlarm();
        } else {
            alert("Appointment Booked Successfully!");
        }

    } else {

        appointments[editingIndex] = appointment;

        alert("Appointment updated successfully!");
    }

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    resetAppointmentForm();
    displayAppointments();
});


// Cancel editing
cancelButton.addEventListener("click", resetAppointmentForm);


// Search appointments
appointmentSearch.addEventListener("input", displayAppointments);


// Display saved appointments
displayAppointments();