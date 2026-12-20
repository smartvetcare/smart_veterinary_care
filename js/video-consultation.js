const userName = document.getElementById("userName");
const roomId = document.getElementById("roomId");
const priority = document.getElementById("priority");

const startCallButton = document.getElementById("startCallButton");
const joinCallButton = document.getElementById("joinCallButton");
const endCallButton = document.getElementById("endCallButton");
const copyRoomButton = document.getElementById("copyRoomButton");

const roomMessage = document.getElementById("roomMessage");
const callStatus = document.getElementById("callStatus");
const jitsiContainer = document.getElementById("jitsiContainer");

let jitsiApi = null;

// Start or join a video meeting
function startVideoCall(roomName) {

    if (jitsiApi) {
        alert("A video call is already active. End it first.");
        return;
    }

    if (!userName.value.trim()) {
        alert("Please enter your name first.");
        userName.focus();
        return;
    }

    if (typeof JitsiMeetExternalAPI === "undefined") {
        alert("Video service could not load. Please check your internet connection.");
        return;
    }

    const emergency = priority.value === "Emergency";

    try {

        jitsiApi = new JitsiMeetExternalAPI("meet.jit.si", {
            roomName: roomName,

            parentNode: jitsiContainer,

            width: "100%",
            height: 400,

            userInfo: {
                displayName: userName.value.trim()
            },

            configOverwrite: {
                prejoinPageEnabled: false
            }
        });

        callStatus.textContent = emergency
            ? "🚨 Emergency video consultation is active."
            : "Video consultation is active.";

        endCallButton.style.display = "inline-block";

        startCallButton.disabled = true;
        joinCallButton.disabled = true;

        jitsiApi.addEventListener("videoConferenceJoined", function() {
            callStatus.textContent = emergency
                ? "🚨 Connected to emergency consultation."
                : "Connected to video consultation.";
        });

        jitsiApi.addEventListener("videoConferenceLeft", function() {
            endVideoCall();
        });

        jitsiApi.addEventListener("readyToClose", function() {
            endVideoCall();
        });

    } catch (error) {

        jitsiApi = null;

        alert("Unable to start the video call. Please try again.");
        callStatus.textContent = "Video call could not be started.";
    }
}

// Start a new meeting
startCallButton.addEventListener("click", function() {

    if (!userName.value.trim()) {
        alert("Please enter your name.");
        return;
    }

    const newRoom =
        "VetCare-" + Math.random().toString(36).substring(2, 10);

    roomId.value = newRoom;

    roomMessage.textContent =
        "Your consultation Room ID: " + newRoom;

    copyRoomButton.style.display = "inline-block";

    startVideoCall(newRoom);
});

// Join an existing meeting
joinCallButton.addEventListener("click", function() {

    const existingRoom = roomId.value.trim();

    if (!existingRoom) {
        alert("Please enter the consultation Room ID.");
        return;
    }

    if (!/^[a-zA-Z0-9_-]{3,100}$/.test(existingRoom)) {
        alert("Please enter a valid Room ID.");
        return;
    }

    startVideoCall(existingRoom);
});

// Copy Room ID
copyRoomButton.addEventListener("click", function() {

    if (!roomId.value.trim()) {
        return;
    }

    navigator.clipboard.writeText(roomId.value.trim())
        .then(function() {
            alert("Room ID copied successfully!");
        })
        .catch(function() {
            alert("Please copy the Room ID manually.");
        });
});

// End video call
function endVideoCall() {

    if (jitsiApi) {
        const currentCall = jitsiApi;
        jitsiApi = null;
        currentCall.dispose();
    }

    jitsiContainer.innerHTML = "";

    callStatus.textContent = "Video consultation ended.";

    endCallButton.style.display = "none";

    startCallButton.disabled = false;
    joinCallButton.disabled = false;
}

endCallButton.addEventListener("click", function() {
    endVideoCall();
});