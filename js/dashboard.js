function updateDashboard() {

    // Get saved data
    const animals =
        JSON.parse(localStorage.getItem("animals")) || [];

    const doctors =
        JSON.parse(localStorage.getItem("doctors")) || [];

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    const medicines =
        JSON.parse(localStorage.getItem("medicines")) || [];

    const requests =
        JSON.parse(localStorage.getItem("ambulanceRequests")) || [];

    const homeVisits =
        JSON.parse(localStorage.getItem("homeVisitRequests")) || [];

    // Total Animals
    document.getElementById("totalAnimals").textContent =
        animals.length;

    // Total Veterinarians
    document.getElementById("totalDoctors").textContent =
        doctors.length;

    // Total Appointments
    document.getElementById("totalAppointments").textContent =
        appointments.length;

    // Total Medicines
    document.getElementById("totalMedicines").textContent =
        medicines.length;

    // Emergency Appointments
    document.getElementById("totalEmergencyAppointments").textContent =
        appointments.filter(a => a.priority === "Emergency").length;

    // Total Pickup Requests
    document.getElementById("totalPickupRequests").textContent =
        requests.length;

    // Total Home Visit Requests
    document.getElementById("totalHomeVisits").textContent =
        homeVisits.length;
        
    // Emergency Pickups
    document.getElementById("totalEmergencyPickups").textContent =
        requests.filter(r => r.priority === "Emergency").length;
}

updateDashboard();