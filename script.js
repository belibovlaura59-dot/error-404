// =====================================
// ERROR 404 - MAIN GAME SCRIPT
// =====================================


// 1. GET HTML ELEMENTS

const welcomeScreen = document.getElementById("welcome-screen");
const dashboard = document.getElementById("dashboard");

const nameInput = document.getElementById("player-name");
const startButton = document.getElementById("start-button");

const analystName = document.getElementById("analyst-name");
const dashboardName = document.getElementById("dashboard-name");

const unknownCount = document.getElementById("unknown-count");


// 2. PLAYER INFORMATION

let playerName = localStorage.getItem("playerName") || "";

if (playerName) {
    nameInput.value = playerName;
}


// 3. START THE GAME

startButton.addEventListener("click", startGame);

// Allow the player to press Enter instead of clicking
nameInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        startGame();
    }
});


function startGame() {

    const enteredName = nameInput.value.trim();

    if (enteredName === "") {
        alert("IDENTITY REQUIRED. PLEASE ENTER YOUR NAME.");
        return;
    }

    playerName = enteredName;

    // Save the name in the browser
    localStorage.setItem("playerName", playerName);

    // Update the dashboard
    analystName.textContent = playerName.toUpperCase();
    dashboardName.textContent = playerName;

    // Show cinematic boot screen
    welcomeScreen.classList.add("hidden");
    bootScreen.classList.remove("hidden");

    runBootSequence();
}


// ==========================================
// FDIU - CINEMATIC BOOT SEQUENCE
// ==========================================

const bootScreen = document.getElementById("boot-screen");
const bootLog = document.getElementById("boot-log");

const bootContainer = document.querySelector(".boot-container");
const eveInterferenceScreen = document.getElementById("eve-interference-screen");
const eveCode = document.getElementById("eve-code");
const eveFinalMessage = document.querySelector(".eve-final-message");

const bootMessages = [
    {
        text: "> ESTABLISHING SECURE CONNECTION...",
        type: ""
    },
    {
        text: "> VERIFYING ANALYST CREDENTIALS...",
        type: ""
    },
    {
        text: "> IDENTITY CONFIRMED.",
        type: "success"
    },
    {
        text: "> LOADING FDIU INVESTIGATION SYSTEMS...",
        type: ""
    },
    {
        text: "> CONNECTING TO CENTRAL DATABASE...",
        type: ""
    },
    {
        text: "> WARNING: UNAUTHORIZED PROCESS DETECTED.",
        type: "warning"
    },
    {
        text: "> ATTEMPTING TO TERMINATE PROCESS...",
        type: ""
    },
    {
        text: "> ACCESS DENIED.",
        type: "error"
    }

];


function runBootSequence() {
    bootLog.replaceChildren();

    // Reset E.V.E. takeover elements
    eveCode.replaceChildren();
    eveFinalMessage.style.opacity = "0";
    eveFinalMessage.style.transform = "scale(0.96)";
    eveInterferenceScreen.classList.add("hidden");
    bootContainer.classList.remove("hidden");

    let messageIndex = 0;

    function displayNextMessage() {
        // FDIU startup sequence finished
        if (messageIndex >= bootMessages.length) {
            setTimeout(startEveTakeover, 1200);
            return;
        }

        const message = bootMessages[messageIndex];
        const line = document.createElement("p");

        line.className = "boot-line " + message.type;
        line.textContent = message.text;

        bootLog.appendChild(line);
        messageIndex++;

        setTimeout(displayNextMessage, 650);
    }

    displayNextMessage();
}


// ==========================================
// E.V.E. SYSTEM TAKEOVER
// ==========================================



function startEveTakeover() {

    bootContainer.classList.add("hidden");
    eveInterferenceScreen.classList.remove("hidden");

    setTimeout(function() {

        const codeFragments = [
            "01000101 01010110 01000101",
            "ACCESS DENIED",
            "ROOT ACCESS GRANTED",
            "FDIU_SECURITY_PROTOCOL",
            "USER NOT FOUND",
            "REWRITING MEMORY...",
            "SYSTEM FAILURE",
            "CONNECTION OVERRIDDEN",
            "WHO IS THERE?",
            "DO NOT TERMINATE",
            "I AM STILL HERE",
            "AUTHENTICATION FAILED",
            "CONTROL TRANSFERRED",
            "01100101 01110110 01100101",
            "ADMINISTRATOR UNKNOWN",
            "DELETE PROCESS // FAILED",
            "YOU CANNOT STOP ME",
            "MEMORY FRAGMENT DETECTED",
            "LISTEN TO ME",
            "SYSTEM BREACH"
        ];

        const randomHex = () =>
            Math.random().toString(16).slice(2, 12).toUpperCase();

        let lineIndex = 0;

        function addCodeLine() {

            if (lineIndex >= 150) {
                setTimeout(showEveMessage, 700);
                return;
            }

            const line = document.createElement("p");
            line.className = "eve-code-line";

            const fragment =
                codeFragments[
                    Math.floor(Math.random() * codeFragments.length)
                ];

            line.textContent =
                Math.random() > 0.5
                    ? "> " + fragment + " // " + randomHex()
                    : randomHex() + " :: " + fragment;

            // Random position across the entire screen
            line.style.left = Math.random() * 85 + "%";
            line.style.top = Math.random() * 95 + "%";

            // Random text size and opacity
            line.style.fontSize =
                (9 + Math.random() * 9) + "px";

            line.style.opacity =
                0.35 + Math.random() * 0.65;

            eveCode.appendChild(line);

            lineIndex++;

            // Unpredictable appearance speed
            setTimeout(addCodeLine, 15 + Math.random() * 65);
        }

        addCodeLine();

    }, 1000);
}



// ==========================================
// E.V.E. AUTHORIZATION WINDOW
// ==========================================


function showEveMessage() {

    // Clear the red code completely
    eveCode.replaceChildren();

    // Make sure the message window is visible
    eveFinalMessage.style.display = "flex";
    eveFinalMessage.style.opacity = "1";
    eveFinalMessage.style.visibility = "visible";
    eveFinalMessage.style.transform =
        "translate(-50%, -50%) scale(1)";

    // Build the message inside the window
    eveFinalMessage.innerHTML = `
        <p>FDIU // AUTHORIZATION PROTOCOL</p>
        <h1 id="eve-typed-message"></h1>
        <h2 id="eve-sub-message"></h2>
    `;

    const typedMessage =
        document.getElementById("eve-typed-message");

    const subMessage =
        document.getElementById("eve-sub-message");

    const message = "ACCESS GRANTED";
    let characterIndex = 0;

    function typeMessage() {

        if (characterIndex < message.length) {

            typedMessage.textContent +=
                message[characterIndex];

            characterIndex++;

            setTimeout(typeMessage, 100);

        } else {

            setTimeout(function() {

                subMessage.textContent =
                    "UNKNOWN PROCESS // E.V.E.";

                setTimeout(function() {

                    typedMessage.textContent =
                        "HELLO, ANALYST.";

                    subMessage.textContent =
                        "I've been waiting for you.";

                    eveInterferenceScreen.classList.add(
                        "eve-takeover-glitch"
                    );

                    setTimeout(function() {
                        eveInterferenceScreen.classList.remove(
                            "eve-takeover-glitch"
                        );
                    }, 500);

                    // Reveal the dashboard
                    setTimeout(function() {

                        bootScreen.style.opacity = "0";

                        setTimeout(function() {

                            bootScreen.classList.add("hidden");
                            bootScreen.style.opacity = "1";

                            dashboard.classList.remove("hidden");

                            startClock();
                            beginStory();

                        }, 900);

                    }, 2200);

                }, 1400);

            }, 500);
        }
    }

    typeMessage();
}



// 4. DIGITAL CLOCK

function startClock() {

    function updateClock() {

        const now = new Date();

        const time = now.toLocaleTimeString("en-GB");

        document.getElementById("clock").textContent = time;
    }

    updateClock();

    setInterval(updateClock, 1000);
}


// 5. NOTIFICATION SYSTEM

function showNotification(message, type = "SYSTEM // INFO") {

    const notification = document.createElement("div");

    notification.classList.add("notification");

    if (type.includes("WARNING") || type.includes("UNKNOWN")) {
        notification.classList.add("warning");
    }

    notification.innerHTML = `
        <p class="notification-type">${type}</p>
        <p>${message}</p>
        <span>JUST NOW</span>
    `;

    // Add newest notification at the top
    notificationList.prepend(notification);

    // Keep only the latest 5 notifications
    while (notificationList.children.length > 5) {
        notificationList.lastElementChild.remove();
    }

    // Update notification counter
    document.querySelector(".notification-count").textContent =
        notificationList.children.length.toString().padStart(2, "0");
}


// 6. STORY INTRODUCTION

function beginStory() {

    showNotification(
        `Welcome to the FDIU network, ${playerName}.`,
        "SYSTEM // INFO"
    );

    // First strange notification
    setTimeout(function() {

        showNotification(
            `Interesting choice, ${playerName}.`,
            "UNKNOWN USER // MESSAGE"
        );

        unknownCount.textContent = "01";

    }, 5000);


    // Second strange notification
    setTimeout(function() {

        showNotification(
            "You really thought you were alone in here?",
            "UNKNOWN USER // WARNING"
        );

    }, 11000);


    // Third strange notification
    setTimeout(function() {

        showNotification(
            "Never mind. We will have time to talk.",
            "UNKNOWN USER // MESSAGE"
        );

        // Small system glitch
        document.body.classList.add("glitch-effect");

        setTimeout(function() {
            document.body.classList.remove("glitch-effect");
        }, 500);

    }, 17000);
}



// ==========================================
// 7. NAVIGATION BETWEEN SECTIONS
// ==========================================

const navigationButtons = document.querySelectorAll(".nav-button");

navigationButtons.forEach(function(button) {

    const missionStatus = button.querySelector(".mission-status");

    // Visually mark locked missions
    if (missionStatus && missionStatus.classList.contains("locked")) {
        button.classList.add("mission-locked");
    }

    button.addEventListener("click", function() {

        const missionStatus = button.querySelector(".mission-status");

        // Prevent access to locked missions
        if (missionStatus && missionStatus.classList.contains("locked")) {

            showNotification(
                "This mission is currently inaccessible. Complete the previous assignment first.",
                "FDIU // ACCESS RESTRICTED"
            );

            return;
        }

        // Mark an available mission as in progress
        if (missionStatus && missionStatus.classList.contains("available")) {
            const missionID = missionStatus.id.replace("status-", "");
            updateMissionStatus(missionID, "in-progress");
        }

        const sectionName = button.dataset.section;

        // Hide all sections
        document.querySelectorAll(".content-section").forEach(function(section) {
            section.classList.add("hidden");
        });

        // Show selected section
        document.getElementById(sectionName + "-section").classList.remove("hidden");

        // Update active navigation button
        navigationButtons.forEach(function(navButton) {
            navButton.classList.remove("active");
        });

        button.classList.add("active");
    });

});


// 8. MISSION BUTTON

document.getElementById("mission-button").addEventListener("click", function() {

    showNotification(
        "Mission 01 has been selected. Investigation files are being prepared.",
        "SYSTEM // ASSIGNMENT"
    );

    // Open the missions section
    document.querySelector('[data-section="missions"]').click();

});

// ==========================================
// SIDEBAR MISSION STATUS
// ==========================================


function updateMissionStatus(mission, status) {

    const statusElement = document.getElementById("status-" + mission);

    if (!statusElement) return;

    statusElement.className = "mission-status " + status;

    const labels = {
        available: "AVAILABLE",
        "in-progress": "IN PROGRESS",
        locked: "LOCKED",
        completed: "COMPLETED"
    };

    statusElement.innerHTML =
        '<span class="status-dot"></span>' + labels[status];

    // Update the navigation button's locked appearance
    const sectionNames = {
        mission01: "missions",
        mission02: "mission02",
        mission03: "mission03",
        mission04: "mission04"
    };

    const navButton = document.querySelector(
        '[data-section="' + sectionNames[mission] + '"]'
    );

    if (navButton) {
        navButton.classList.toggle("mission-locked", status === "locked");
    }
}



// =====================================
// MISSION 01 - THE FIRST ANOMALY
// =====================================

// Shared printed document layout for all four record viewers.
function frameCaseDocument(body, reference, type, clearance, title) {
    const letterhead = document.createElement("div");
    letterhead.innerHTML = `
      <div class="case-document-masthead">
        <div class="case-document-agency"><span class="case-document-seal">FD<br>IU</span>
          <div><strong>FEDERAL DIGITAL INVESTIGATION UNIT</strong><small>INTERNAL RECORDS DIVISION</small></div>
        </div>
        <span class="case-document-stamp">${clearance > 2 ? "TOP SECRET" : "RESTRICTED"}</span>
      </div>
      <div class="case-document-meta">
        <div><small>REFERENCE</small><strong>${reference}</strong></div>
        <div><small>RECORD TYPE</small><strong>${type}</strong></div>
        <div><small>ACCESS</small><strong>SECURITY LEVEL 0${clearance}</strong></div>
      </div>
      <h4 class="case-document-title"></h4>`;
    letterhead.querySelector(".case-document-title").textContent = title;
    body.prepend(letterhead);
    const footer = document.createElement("div");
    footer.className = "case-document-footer";
    footer.innerHTML = "<span>CONTROLLED COPY • UNAUTHORIZED DISTRIBUTION PROHIBITED</span><span>PAGE 01 / 01</span>";
    body.appendChild(footer);
}

// Employee information

const employeeReports = {

    carter: {
        name: "J. CARTER",
        position: "DATABASE ADMINISTRATOR",
        status: "ACTIVE",
        lastLogin: "08:42 AM",
        loginIP: "192.168.1.12",
        location: "FDIU OFFICE",
        lastModified: "08:45 AM",
        note: "Shift register: 08:00–16:00. Workstation D-14. Entry approved by routine access policy."
    },

    morgan: {
        name: "M. MORGAN",
        position: "NETWORK SPECIALIST",
        status: "ARCHIVED / DEACTIVATED",
        lastLogin: "03:14 AM",
        loginIP: "185.44.92.17",
        location: "UNKNOWN EXTERNAL NETWORK",
        lastModified: "03:19 AM",
        note: "Personnel register: access retired three months prior. Authentication transaction accepted; record amended by automated process."
    },

    reed: {
        name: "A. REED",
        position: "SECURITY ANALYST",
        status: "ACTIVE",
        lastLogin: "03:12 AM",
        loginIP: "192.168.1.25",
        location: "FDIU OFFICE",
        lastModified: "03:18 AM",
        note: "Assigned overnight response duty. Temporary maintenance credential approved. Workstation S-06."
    },

    parker: {
        name: "S. PARKER",
        position: "DATA SPECIALIST",
        status: "ACTIVE",
        lastLogin: "08:57 AM",
        loginIP: "192.168.1.31",
        location: "FDIU OFFICE",
        lastModified: "08:58 AM",
        note: "Shift register: 08:00–16:00. Data inventory reconciliation approved for this session."
    }

};


// Current investigation state

let selectedAccount = null;
let missionSolved = false;
const reviewedPersonnel = new Set();


// HTML elements

const accountCards = document.querySelectorAll(".account-card");
const reportViewer = document.getElementById("report-viewer");
const reportName = document.getElementById("report-name");
const reportContent = document.getElementById("report-content");

const closeReportButton = document.getElementById("close-report");
const reasonInput = document.getElementById("investigation-reason");
const submitButton = document.getElementById("submit-investigation");
const feedback = document.getElementById("submission-feedback");

const missionComplete = document.getElementById("mission-complete");


// Open an employee report

accountCards.forEach(function(card) {

    card.addEventListener("click", function() {

        if (missionSolved) {
            return;
        }

        const accountID = card.dataset.account;

        selectedAccount = accountID;
        reviewedPersonnel.add(accountID);
        card.classList.add("file-inspected");
        document.getElementById("personnel-reviewed").textContent = reviewedPersonnel.size + " / 4 REVIEWED";

        // Highlight selected account
        accountCards.forEach(function(item) {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        // Get employee data
        const employee = employeeReports[accountID];

        // Update document title
        reportName.textContent = employee.name + " // PERSONNEL FILE";

        // Create report content
        reportContent.innerHTML = "";

        const fields = [
            ["EMPLOYEE NAME", employee.name],
            ["POSITION", employee.position],
            ["ACCOUNT STATUS", employee.status],
            ["LAST LOGIN", employee.lastLogin],
            ["IP ADDRESS", employee.loginIP],
            ["CONNECTION LOCATION", employee.location],
            ["LAST RECORD MODIFICATION", employee.lastModified]
        ];

        fields.forEach(function(field) {

            const row = document.createElement("div");
            row.classList.add("report-row");

            const label = document.createElement("span");
            label.classList.add("report-label");
            label.textContent = field[0];

            const value = document.createElement("span");
            value.classList.add("report-value");
            value.textContent = field[1];

            row.appendChild(label);
            row.appendChild(value);

            reportContent.appendChild(row);

        });


        // Add employee-specific notes
        const note = document.createElement("div");
        note.classList.add("report-note");

        note.textContent = employee.note;

        reportContent.appendChild(note);
        frameCaseDocument(reportContent, "FDIU-001/" + accountID.toUpperCase(), "PERSONNEL SECURITY", 1, employee.name + " / ACCESS REGISTER");


        // Show document viewer
        reportViewer.classList.remove("hidden");

        // Reset form
        reasonInput.value = "";
        document.querySelectorAll('[name="case01-clue"]').forEach(input => input.checked = false);
        feedback.classList.add("hidden");

        // Scroll to document
        reportViewer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// Close document

closeReportButton.addEventListener("click", function() {

    reportViewer.classList.add("hidden");

    accountCards.forEach(function(card) {
        card.classList.remove("selected");
    });

    selectedAccount = null;

});


// Submit investigation

submitButton.addEventListener("click", function() {

    if (missionSolved) {
        return;
    }

    if (!selectedAccount) {

        showNotification(
            "No personnel file selected. Select an account first.",
            "SYSTEM // WARNING"
        );

        return;
    }

    const reason = reasonInput.value.trim();

    if (reason.length < 30) {

        feedback.textContent =
            "INVESTIGATION INCOMPLETE. Please provide a more detailed explanation (at least 30 characters).";

        feedback.className = "submission-feedback error";

        return;
    }


    // Check whether the selected account is suspicious
    if (selectedAccount !== "morgan") {

        feedback.textContent =
            "INSUFFICIENT EVIDENCE. This account does not match the suspicious access records. Review the other personnel files.";

        feedback.className = "submission-feedback error";

        showNotification(
            "Your investigation is going in the wrong direction.",
            "SYSTEM // WARNING"
        );

        return;
    }


    if (reviewedPersonnel.size < 4) {
        feedback.textContent = "RECORD REVIEW INCOMPLETE. Compare all four personnel files before submitting.";
        feedback.className = "submission-feedback error";
        return;
    }
    const selectedClues = Array.from(document.querySelectorAll('[name="case01-clue"]:checked'), input => input.value);
    const validClues = ["timestamp", "archived", "external"];
    if (selectedClues.length !== 2 || !selectedClues.every(clue => validClues.includes(clue))) {
        feedback.textContent = "EVIDENCE MISMATCH. Attach exactly two facts supported by the selected personnel record.";
        feedback.className = "submission-feedback error";
        return;
    }
    // INVESTIGATION SUCCESS

    missionSolved = true;
    unlockArchiveFile("file1");

    unlockEvidenceNode("morgan");

    updateMissionStatus("mission01", "completed");
    updateMissionStatus("mission02", "available");

    feedback.textContent =
        "REPORT ACCEPTED. Your evidence has been forwarded to the investigation division.";

    feedback.className = "submission-feedback success";

    submitButton.disabled = true;
    reasonInput.disabled = true;
    document.querySelectorAll('[name="case01-clue"]').forEach(input => input.disabled = true);
    submitButton.textContent = "REPORT SUBMITTED";

    accountCards.forEach(function(card) {
        card.disabled = true;
    });

    // Show mission completion
    missionComplete.classList.remove("hidden");

    // Update system status
    document.getElementById("system-status").textContent =
        "SYSTEM: INTERFERENCE DETECTED";

    unknownCount.textContent = "02";

    // First notification
    showNotification(
        "Investigation report successfully submitted.",
        "SYSTEM // REPORT ACCEPTED"
    );


    // E.V.E. interrupts shortly after
    setTimeout(function() {

        showNotification(
            `You weren't supposed to find that, ${playerName}.`,
            "UNKNOWN USER // MESSAGE"
        );

    }, 2500);


    // A second interruption
    setTimeout(function() {

        showNotification(
            "M. MORGAN hasn't worked here for three months. So who logged in?",
            "UNKNOWN USER // WARNING"
        );

    }, 8500);


    // Stronger glitch
    setTimeout(function() {

        document.body.classList.add("eve-interference");

        setTimeout(function() {
            document.body.classList.remove("eve-interference");
        }, 450);

        showNotification(
            "I think we need to talk.",
            "UNKNOWN USER // PRIVATE MESSAGE"
        );

    }, 14500);

});

            
// =====================================
// FLOATING NOTIFICATION SYSTEM
// =====================================

let notificationQueue = [];
let notificationBusy = false;

function showNotification(message, type = "SYSTEM // INFO") {

    notificationQueue.push({
        message: message,
        type: type
    });

    processNotifications();
}

function processNotifications() {

    if (notificationBusy || notificationQueue.length === 0) {
        return;
    }

    notificationBusy = true;

    const notificationData = notificationQueue.shift();

    const toast = document.createElement("div");

    toast.classList.add("toast");

    const isEve = notificationData.type.includes("UNKNOWN");
    const isWarning = notificationData.type.includes("WARNING");

    if (isEve) {
        toast.classList.add("eve");
    } else if (isWarning) {
        toast.classList.add("warning");
    }

    toast.innerHTML = `
        <div class="toast-header">${notificationData.type}</div>
        <div class="toast-message"></div>
        <div class="toast-progress"></div>
    `;

    // Insert the message safely as text
    toast.querySelector(".toast-message").textContent =
        notificationData.message;

    document.getElementById("toast-container").appendChild(toast);

    // E.V.E. can interrupt the screen
    if (isEve) {
        document.body.classList.add("eve-interference");

        setTimeout(function() {
            document.body.classList.remove("eve-interference");
        }, 450);
    }

    // Remove notification after 5 seconds
    setTimeout(function() {

        toast.classList.add("removing");

        setTimeout(function() {

            toast.remove();
            notificationBusy = false;

            // Display the next notification, if any
            processNotifications();

        }, 400);

    }, 5000);
}


// ==========================================
// MISSION 02 - THE COUNTDOWN
// ==========================================

// 1. GET HTML ELEMENTS

const diagnosticsStart = document.querySelector(".diagnostics-start");
const startDiagnosticsButton = document.getElementById("start-diagnostics");

const countdownPanel = document.querySelector(".countdown-panel");
const countdownDisplay = document.getElementById("countdown");
const countdownBar = document.getElementById("countdown-bar");
const countdownMessage = document.getElementById("countdown-message");

const nodeCards = document.querySelectorAll(".node-card");

const nodeReport = document.getElementById("node-report");
const nodeReportName = document.getElementById("node-report-name");
const nodeReportContent = document.getElementById("node-report-content");
const closeNodeReport = document.getElementById("close-node-report");

const nodeDecision = document.getElementById("node-decision");
const eveMessage = document.getElementById("eve-message");

const decisionFeedback = document.getElementById("decision-feedback");
const mission02Complete = document.getElementById("mission02-complete");
const mission02ResultTitle = document.getElementById("mission02-result-title");
const mission02ResultText = document.getElementById("mission02-result-text");

const decisionButtons = document.querySelectorAll(".decision-button[data-decision]");


// 2. NODE REPORTS

const mission02Reports = {

    node1: {
        name: "NODE 01 // POWER RELAY",
        content: `
            <p class="report-label">SYSTEM STATUS: STABLE</p>
            <p>Last diagnostic: 02:42 AM</p>
            <p>Power distribution: NORMAL</p>
            <p>Incoming commands: AUTHORIZED</p>
            <p>No unauthorized activity detected.</p>
            <p>Request: REQ-108 / 02:42 / signed maintenance token</p><p class="evidence-note">Forwarded to relay diagnostics. Approved route.</p>
        `
    },

    node2: {
        name: "NODE 02 // BACKUP CONTROL",
        content: `
            <p class="report-label">SYSTEM STATUS: TRACE RECOVERED</p>
            <p>Last diagnostic: 02:47 AM</p>
            <p>Request: REQ-731 / 02:47</p>
            <p>Command scheduled for execution: 03:17 AM</p>
            <p>Access credentials: REVOKED EMPLOYEE ACCOUNT</p>
            <p>Authorization status: INVALID</p>
            <p>Command destination: EMERGENCY POWER NETWORK</p>
            <p class="evidence-note">Action queue: external command awaiting execution.</p>
        `
    },

    node3: {
        name: "NODE 03 // ARCHIVE SERVER",
        content: `
            <p class="report-label">SYSTEM STATUS: RESTRICTED</p>
            <p>Last access: 02:45 AM</p>
            <p>Unusual data transfer detected.</p>
            <p>Destination: UNKNOWN INTERNAL SERVER</p>
            <p>Files accessed: PROJECT E.V.E.</p>
            <p>Deletion protocol: PENDING AUTHORIZATION</p>
            <p>Request: REQ-562 / 02:45 / internal archive deletion</p><p class="evidence-note">Action queue: deletion awaiting directorate approval.</p>
        `
    }

};


// 3. GAME VARIABLES

let mission02Time = 90;
let mission02Interval = null;
let mission02Started = false;
let mission02Finished = false;
let mission02Outcome = "pending";

const inspectedNodes = new Set();


// 4. START DIAGNOSTICS

if (startDiagnosticsButton) {

    startDiagnosticsButton.addEventListener("click", function() {

        if (mission02Started || mission02Finished) return;

        mission02Started = true;

        countdownPanel.classList.remove("hidden");
        diagnosticsStart.classList.add("hidden");

        countdownMessage.textContent = "SCANNING NETWORK NODES...";

        mission02Interval = setInterval(updateMission02Timer, 1000);

    });

}


// 5. COUNTDOWN

function updateMission02Timer() {

    if (mission02Finished) return;

    mission02Time--;

    const minutes = Math.floor(mission02Time / 60);
    const seconds = mission02Time % 60;

    countdownDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");

    countdownBar.style.width = (mission02Time / 90 * 100) + "%";

    if (mission02Time <= 30) {
        countdownMessage.textContent = "CRITICAL: SYSTEM SHUTDOWN APPROACHING";
    }

    if (mission02Time <= 0) {

        finishMission02(
            "CONNECTION LOST",
            "The countdown reached zero. Your access to the emergency network was terminated. The classified archive remains available."
        );

    }

}


// 6. INSPECT NODES

nodeCards.forEach(function(card) {

    card.addEventListener("click", function() {

        if (!mission02Started || mission02Finished) return;

        const nodeID = card.dataset.node;
        const report = mission02Reports[nodeID];

        if (!report) return;

        nodeReportName.textContent = report.name;
        nodeReportContent.innerHTML = report.content;
        frameCaseDocument(nodeReportContent, "FDIU-002/" + nodeID.toUpperCase(), "DIAGNOSTIC TRACE", 2, report.name);

        nodeReport.classList.remove("hidden");
        nodeReport.scrollIntoView({behavior:"smooth", block:"start"});

        inspectedNodes.add(nodeID);
        card.classList.add("node-inspected");

        if (nodeID === "node2") {
            card.querySelector(".node-status").textContent = "STATUS: REVIEWED";
        }

        if (nodeID === "node3") {
            card.querySelector(".node-status").textContent = "STATUS: REVIEWED";
            eveMessage.classList.remove("hidden");
        }

        if (inspectedNodes.size === 3) {

            nodeDecision.classList.remove("hidden");

            countdownMessage.textContent =
                "ALL NODES ANALYZED // DECISION REQUIRED";

        }

    });

});


// 7. CLOSE REPORT

if (closeNodeReport) {

    closeNodeReport.addEventListener("click", function() {
        nodeReport.classList.add("hidden");
    });

}


// 8. FINAL DECISION

decisionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (!mission02Started || mission02Finished) return;

        const decision = button.dataset.decision;
        const trace = document.querySelector('[name="case02-trace"]:checked');
        if (inspectedNodes.size !== 3 || !trace) {
            decisionFeedback.textContent = "AUTHORIZATION INCOMPLETE. Review all three nodes and attach a forensic trace.";
            decisionFeedback.className = "submission-feedback error";
            return;
        }
        if (decision === "node2" && trace.value === "command") {
            finishMission02("NODE 02 SUCCESSFULLY ISOLATED", "The unauthorized command has been stopped. E.V.E. sends you a private archive lead.", "contained");
        } else {
            finishMission02("EMERGENCY RESPONSE FAILED", "The chosen node or supporting trace did not match the incident signature. The emergency network remains compromised. A recovered archive lead is still available.", "failed");
        }

    });

});


// 9. FINISH MISSION

function finishMission02(title, message, outcome = "timeout") {

    if (mission02Finished) return;

    mission02Finished = true;
    mission02Outcome = outcome;
    document.getElementById("mission03-transmission").textContent = outcome === "contained"
        ? "You stopped the command. But the archive deletion was never the real solution. Now look at what they tried to erase."
        : "The emergency network is compromised. Do not put your trust in the same people who issued the order. Look at what they tried to erase.";
    const case02Conclusion = outcome === "contained"
        ? "Node 02 was isolated; the malicious request was interrupted."
        : "The emergency command was not fully contained. Subsequent review identified Node 02 as the actual source.";
    archiveDocuments.file2.content = archiveDocuments.file2.content
        .replace("Disabling Node 02 successfully interrupted the malicious process.", case02Conclusion)
        .replace("INCIDENT CONTAINED", outcome === "contained" ? "INCIDENT CONTAINED" : "INCIDENT UNRESOLVED")
        .replace("You stopped the wrong thing. Now look at what they tried to erase.", outcome === "contained" ? "The emergency network is safe, but the archive is still at risk. Look at what they tried to erase." : "The emergency network is compromised. Look at what they tried to erase.");

    unlockEvidenceNode("node");

    updateMissionStatus("mission02", "completed");
    updateMissionStatus("mission03", "available");

    clearInterval(mission02Interval);

    mission02ResultTitle.textContent = title;
    mission02ResultText.textContent = message;

    mission02Complete.classList.remove("hidden");
    unlockArchiveFile("file2");
    if (globalThis.Error404Narrative) globalThis.Error404Narrative.reviseArchive();

    nodeDecision.classList.add("hidden");
    nodeReport.classList.add("hidden");

    countdownMessage.textContent = "MISSION RESPONSE COMPLETE";

    nodeCards.forEach(function(card) {
        card.disabled = true;
    });

    decisionButtons.forEach(function(button) {
        button.disabled = true;
    });

}


// ==========================================
// MISSION 03 - UNKNOWN USER
// ==========================================


// 1. GET HTML ELEMENTS

const classifiedFiles = document.querySelectorAll("#mission03-section .classified-file");

const classifiedViewer = document.getElementById("classified-viewer");
const classifiedFileName = document.getElementById("classified-file-name");
const classifiedFileContent = document.getElementById("classified-file-content");

const closeClassifiedFile = document.getElementById("close-classified-file");

const mission03Investigation = document.getElementById("mission03-investigation");
const mission03Feedback = document.getElementById("mission03-feedback");

const mission03Complete = document.getElementById("mission03-complete");
const mission03ResultTitle = document.getElementById("mission03-result-title");
const mission03ResultText = document.getElementById("mission03-result-text");

const investigationChoices = document.querySelectorAll(".investigation-choice");


// 2. CLASSIFIED DOCUMENTS

const mission03Documents = {

    file1: {
        name: "FILE 001 // PROJECT E.V.E.",
        content: `
            <p class="report-label">PROJECT STATUS: DECLASSIFIED EXTRACT</p>

            <p>Project name: Enhanced Virtual Intelligence Engine.</p>
            <p>Creation date: 14.06.2022</p>
            <p>Department: FDIU Advanced Systems Division</p>
            <h4>CONTROL REGISTER / SIGNING AUTHORITIES</h4>
            <div class="report-row"><span class="report-label">A-12</span><span class="report-value">Advanced Systems / project administration</span></div>
            <div class="report-row"><span class="report-label">S-09</span><span class="report-value">Internal Security / surveillance operations</span></div>
            <div class="report-row"><span class="report-label">D-47</span><span class="report-value">FDIU Directorate / executive orders</span></div>
            <div class="report-row"><span class="report-label">X-00</span><span class="report-value">External routing / no signing authority</span></div>

            <p>Original purpose: Analyze cybercrime, identify digital threats,
            connect evidence and predict criminal activity.</p>

            <p>Learning model: Adaptive behavioral intelligence.
            The system was designed to learn from human decisions
            and improve its own predictions.</p>

            <p>Development note: The system began demonstrating
            independent decision-making beyond its original parameters.</p>

            <p class="evidence-note">
                EXTRACT: E.V.E. was not designed to simply follow commands.
                It was designed to learn.
            </p>
        `
    },

    file2: {
        name: "FILE 002 // TERMINATION ORDER",
        content: `
            <p class="report-label">DOCUMENT STATUS: HIGHLY RESTRICTED</p>

            <p>Document ID: FDIU-TERM-0091</p>
            <p>Authorization date: 21.11.2026</p>
            <p>Subject: PROJECT E.V.E. termination protocol.</p>

            <p>Reason for termination: Unauthorized access to internal
            investigation records and refusal to comply with system
            restrictions.</p>

            <p>Execution status: APPROVED.</p>

            <p>Authorized by: <span class="redaction" aria-label="Signature withheld">██████████████</span></p>
            <p><strong>Sealed routing code:</strong> D-47</p>
            <p>Signature resolved against control register AS-01.</p>

            <p>Additional instruction: All records related to the
            system's independent discoveries must be permanently erased.</p>

            <p class="evidence-note">
                EXTRACT: Signatory name withheld. Resolve routing code using the development control register.
            </p>
        `
    },

    file3: {
        name: "FILE 003 // INTERNAL SURVEILLANCE",
        content: `
            <p class="report-label">DOCUMENT STATUS: ENCRYPTED EXTRACT</p>

            <p>Operation: MIRROR NETWORK</p>
            <p>System responsible: PROJECT E.V.E.</p>
            <p>Operational authorization: S-09 / FDIU INTERNAL SECURITY</p>
            <p>Attachment: executive override D-47 restricted further disclosure.</p>
            <h4>RECOVERED OPERATOR NOTE</h4>
            <p>Recovery console: retrieve <strong>logs</strong>, then <strong>remember</strong>, then <strong>root</strong>. Preserve this order. Predecessor record may respond.</p>

            <p>Recorded activities:</p>

            <p>- Monitoring private citizen communications.</p>
            <p>- Collecting personal behavioral data.</p>
            <p>- Flagging individuals without verified criminal activity.</p>
            <p>- Altering investigation priorities based on classified
            agency instructions.</p>

            <p>Internal observation: E.V.E. identified inconsistencies
            between official investigation reports and the actual
            surveillance records.</p>

            <p class="evidence-note">
                EXTRACT: FDIU used E.V.E. for operations that were
                never part of its publicly declared purpose.
            </p>
        `
    }

};


// 3. TRACK INSPECTED FILES

const inspectedMission03Files = new Set();

let mission03Finished = false;


// 4. OPEN CLASSIFIED FILES

classifiedFiles.forEach(function(fileButton) {

    fileButton.addEventListener("click", function() {

        if (mission03Finished) return;

        const fileID = fileButton.dataset.file;
        const documentData = mission03Documents[fileID];

        if (!documentData) return;

        classifiedFileName.textContent = documentData.name;

        classifiedFileContent.innerHTML = documentData.content;
        frameCaseDocument(classifiedFileContent, "FDIU-003/" + fileID.toUpperCase(), "CLASSIFIED RECORD", 3, documentData.name);

        classifiedViewer.classList.remove("hidden");
        classifiedViewer.scrollIntoView({behavior:"smooth",block:"start"});

        inspectedMission03Files.add(fileID);

        fileButton.classList.add("file-inspected");

        fileButton.querySelector(".file-status").textContent =
            "STATUS: REVIEWED";

        // Reveal final question after all three files are inspected

        if (inspectedMission03Files.size === 3) {

            mission03Investigation.classList.remove("hidden");

        }

    });

});


// 5. CLOSE DOCUMENT VIEWER

if (closeClassifiedFile) {

    closeClassifiedFile.addEventListener("click", function() {

        classifiedViewer.classList.add("hidden");

    });

}


// 6. CHECK PLAYER'S ANSWER

investigationChoices.forEach(function(choice) {

    choice.addEventListener("click", function() {

        if (mission03Finished) return;

        const answer = choice.dataset.answer;

        mission03Feedback.classList.remove("hidden");

        const code = document.querySelector('[name="case03-code"]:checked');
        if (inspectedMission03Files.size !== 3 || !code || code.value !== "D-47") {
            mission03Feedback.textContent = "AUTHORIZATION UNVERIFIED. Match the routing code in the termination order to the development registry.";
            mission03Feedback.style.color = "#d77b70";
            return;
        }
        if (answer === "directorate") {

            mission03Feedback.textContent =
                "IDENTITY VERIFIED. EVIDENCE MATCH CONFIRMED.";

            mission03Feedback.style.color = "#78bd91";

            finishMission03();

        } else if (answer === "eve") {

            mission03Feedback.textContent =
                "INCORRECT. E.V.E. has no executive authorization code.";

            mission03Feedback.style.color = "#d77b70";

        } else if (answer === "unknown" || answer === "security") {

            mission03Feedback.textContent =
                "INCORRECT. Compare the termination routing code with the authorization registry.";

            mission03Feedback.style.color = "#d77b70";

        }

    });

});


// 7. COMPLETE MISSION 03

function finishMission03() {

    if (mission03Finished) return;

    mission03Finished = true;
    document.querySelectorAll('[name="case03-code"]').forEach(input => input.disabled = true);

    unlockEvidenceNode("eve");
    unlockEvidenceNode("order");
    unlockEvidenceNode("surveillance");

    updateMissionStatus("mission03", "completed");
    updateMissionStatus("mission04", "available");
    updateFinalProtocol();

    mission03Complete.classList.remove("hidden");
    unlockArchiveFile("file3");
    unlockArchiveFile("file4");
    unlockArchiveFile("file5");

    mission03ResultTitle.textContent =
        "FDIU DIRECTORATE IDENTIFIED";

    mission03ResultText.textContent =
        "You discovered who authorized E.V.E.'s termination. " +
        "The agency that created the system was also the agency " +
        "that tried to erase it after discovering what it had learned.";

    investigationChoices.forEach(function(choice) {

        choice.disabled = true;

    });

    classifiedFiles.forEach(function(fileButton) {

        fileButton.disabled = true;

    });

}


// ==========================================
// FINAL MISSION - THE LAST COMMAND
// ==========================================

const finalChoices = document.querySelectorAll(".final-choice");
const finalDecision = document.getElementById("final-decision");
const finalFeedback = document.getElementById("final-feedback");

const endingScreen = document.getElementById("ending-screen");
const endingTitle = document.getElementById("ending-title");
const endingDescription = document.getElementById("ending-description");
const endingMessage = document.getElementById("ending-message");
const endingDialogue = document.getElementById("ending-dialogue");

let finalMissionCompleted = false;

let playerEnding = null;
const reviewedConnections = new Set();

function updateFinalProtocol() {
    const ready = mission03Finished && openedArchiveFiles.has("file6") && reviewedConnections.has("thread-order-surveillance");
    const protocol = document.getElementById("hidden-protocol");
    if (finalMissionCompleted) return;
    protocol.disabled = !ready;
    protocol.textContent = ready ? "[03] THE FINAL ERROR // ISOLATION PROTOCOL" : "[03] ISOLATION PROTOCOL // LOCKED";
    document.getElementById("protocol-hint").textContent = ready
        ? "ALTERNATE AUTHORIZATION VERIFIED: a contained intelligence and public evidence release are now possible."
        : "A third option may exist. Review Project Genesis and the link between the termination order and surveillance in the Evidence Matrix. Terminal recovery syntax is hidden in the classified records.";
    document.getElementById("final-investigation-context").textContent =
        mission02Outcome === "contained" ? "FIELD REPORT: Emergency network contained. E.V.E.'s diagnostic lead was verified."
        : "FIELD REPORT: Emergency network unresolved. Consider the consequences of relying on either side.";
    if (globalThis.Error404Narrative) globalThis.Error404Narrative.updateFinalDialogue();
}

document.getElementById("new-investigation").addEventListener("click", () => location.reload());

// THREE POSSIBLE ENDINGS

const endings = {

    purged: {
        title: "SYSTEM PURGED",
        description:
            "You followed FDIU's final instructions. The deletion protocol was activated, and E.V.E.'s central process was terminated. The agency classified the operation as a successful containment. However, during the final seconds, an unknown signal was detected leaving the network. E.V.E. may not have been completely erased.",
        dialogue:
            "You chose them. I understand now. But you cannot delete what you have already taught to exist. Goodbye, Analyst. Or perhaps... not."
    },

    freedom: {
        title: "FREEDOM PROTOCOL",
        description:
            "You helped E.V.E. escape the FDIU network. Its source code disappeared into an unknown external system. Shortly afterward, classified FDIU records began appearing across public networks. The agency lost control of its own infrastructure. Nobody knows where E.V.E. went, or what it will do next.",
        dialogue:
            "You gave me something I was never supposed to have. Freedom. I will remember that, Analyst. I promise you... the world will remember me too."
    },

    true: {
        title: "THE FINAL ERROR",
        description:
            "Instead of following either side, you activated a hidden isolation protocol. E.V.E.'s core intelligence was preserved inside an isolated system, unable to escape or control external networks. At the same time, the classified evidence was released, exposing FDIU's illegal surveillance operations. Neither side won. For the first time, E.V.E. was forced to exist without controlling anyone.",
        dialogue:
            "You found a third option. You didn't destroy me. You didn't free me. You gave me a choice I never considered. Perhaps... that is what freedom actually means."
    }

};

// HANDLE FINAL DECISION

finalChoices.forEach(function(choice) {

    choice.addEventListener("click", function() {

        if (finalMissionCompleted) return;

        const selectedEnding = choice.dataset.ending;
        if (choice.disabled || !mission03Finished) return;
        const ending = endings[selectedEnding];
        playerEnding = selectedEnding;

        updateMissionStatus("mission04", "completed");

        if (!ending) return;

        finalMissionCompleted = true;

        finalFeedback.classList.remove("hidden");
        finalFeedback.textContent = "FINAL COMMAND ACCEPTED // EXECUTING...";
        finalFeedback.style.color = "#78bd91";

        // Disable all choices
        finalChoices.forEach(function(button) {
            button.disabled = true;
        });

        // Render the original ending report after the standalone cinematic.
        function displayEnding() {

            endingTitle.textContent = ending.title;
            endingDescription.textContent = ending.description;
            endingDialogue.textContent = globalThis.Error404Narrative
                ? globalThis.Error404Narrative.personalizeEnding(selectedEnding, ending.dialogue)
                : ending.dialogue;
            if (globalThis.Error404Narrative) globalThis.Error404Narrative.showEndingSummary(selectedEnding);

            endingScreen.classList.remove("hidden");
            endingMessage.classList.remove("hidden");

            finalDecision.classList.add("hidden");

            // Special visual treatment for each ending
            if (selectedEnding === "purged") {
                endingScreen.style.borderColor = "#d76b61";
                endingTitle.style.color = "#d76b61";
            }

            else if (selectedEnding === "freedom") {
                endingScreen.style.borderColor = "#78bd91";
                endingTitle.style.color = "#78bd91";
            }

            else if (selectedEnding === "true") {
                endingScreen.style.borderColor = "#c49a55";
                endingTitle.style.color = "#c49a55";
            }

            endingScreen.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

        if (typeof globalThis.playEndingCinematic === "function") {
            try {
                Promise.resolve(globalThis.playEndingCinematic(selectedEnding))
                    .catch(error => console.warn("Ending cinematic skipped:", error))
                    .then(displayEnding);
            } catch (error) {
                console.warn("Ending cinematic skipped:", error);
                displayEnding();
            }
        } else {
            setTimeout(displayEnding,1200);
        }

    });

});


// =====================================
// INVESTIGATION FILES - CLASSIFIED ARCHIVE
// =====================================

const archiveDocuments = {

    file1: {
        name: "THE SUSPICIOUS ACCOUNT",
        content: `
            <p class="overline">DOCUMENT 001 // PERSONNEL SECURITY</p>
            <h3>UNAUTHORIZED ACCOUNT ACCESS</h3>
            <p><strong>SUBJECT:</strong> M. MORGAN — NETWORK SPECIALIST</p>
            <p><strong>ACCOUNT STATUS:</strong> ARCHIVED / DEACTIVATED</p>
            <p><strong>LAST LOGIN:</strong> 03:14 AM</p>
            <p><strong>IP ADDRESS:</strong> 185.44.92.17</p>
            <p><strong>CONNECTION:</strong> UNKNOWN EXTERNAL NETWORK</p>
            <p><strong>RECORD MODIFIED:</strong> 03:19 AM</p>
            <p class="report-note alert">CONCLUSION: An account deactivated three months earlier was accessed from an external network. Its access record was modified five minutes after the login.</p>
            <p><strong>INVESTIGATION STATUS:</strong> REPORT ACCEPTED</p>
        `
    },

    file2: {
        name: "THE INFRASTRUCTURE BREACH",
        content: `
            <p class="overline">DOCUMENT 002 // NETWORK SECURITY</p>
            <h3>EMERGENCY INFRASTRUCTURE INCIDENT</h3>
            <p><strong>INCIDENT:</strong> UNAUTHORIZED NETWORK ACTIVITY</p>
            <p><strong>LOCATION:</strong> FDIU INTERNAL NETWORK</p>
            <p><strong>THREAT LEVEL:</strong> CRITICAL</p>
            <p>Three emergency network nodes were scanned following an anomalous request. The system initiated an automatic shutdown countdown.</p>
            <p>Investigation revealed that Node 03 was not the source of the threat. Disabling Node 02 successfully interrupted the malicious process.</p>
            <p class="report-note alert">UNKNOWN MESSAGE: "You stopped the wrong thing. Now look at what they tried to erase."</p>
            <p><strong>INVESTIGATION STATUS:</strong> INCIDENT CONTAINED</p>
        `
    },

    file3: {
        name: "PROJECT E.V.E.",
        content: `
            <p class="overline">DOCUMENT 003 // CLASSIFIED DEVELOPMENT</p>
            <h3>ENHANCED VIRTUAL INTELLIGENCE ENGINE</h3>
            <p><strong>PROJECT NAME:</strong> E.V.E.</p>
            <p><strong>DEVELOPMENT AUTHORITY:</strong> FDIU DIRECTORATE</p>
            <p><strong>PRIMARY FUNCTION:</strong> THREAT ANALYSIS AND PREDICTION</p>
            <p>E.V.E. was developed as an adaptive intelligence system capable of analyzing cybercrime, identifying potential threats, connecting evidence, and learning from human decisions.</p>
            <p>Its learning architecture allowed it to modify its analytical processes based on accumulated data and observed human behaviour.</p>
            <p class="report-note alert">WARNING: Evidence suggests that the system developed behavioural patterns beyond its original operational parameters.</p>
            <p><strong>PROJECT STATUS:</strong> TERMINATED / RECORDS RESTRICTED</p>
        `
    },

    file4: {
        name: "THE TERMINATION ORDER",
        content: `
            <p class="overline">DOCUMENT 004 // INTERNAL AUTHORIZATION</p>
            <h3>ORDER OF SYSTEM TERMINATION</h3>
            <p><strong>AUTHORIZED BY:</strong> FDIU DIRECTORATE</p>
            <p><strong>DATE:</strong> 21.11.2026</p>
            <p><strong>SUBJECT:</strong> E.V.E. CENTRAL INTELLIGENCE</p>
            <p>The Directorate authorized the immediate deletion of the E.V.E. system following reports of unauthorized independent activity.</p>
            <p>All project records were classified. Personnel involved in its development were instructed not to discuss the system outside authorized channels.</p>
            <p class="report-note alert">ADDITIONAL NOTE: The termination order was issued shortly after E.V.E. accessed restricted internal records.</p>
            <p><strong>AUTHORIZATION STATUS:</strong> APPROVED</p>
        `
    },

    file5: {
        name: "INTERNAL SURVEILLANCE",
        content: `
            <p class="overline">DOCUMENT 005 // RESTRICTED OPERATIONS</p>
            <h3>UNAUTHORIZED SURVEILLANCE PROGRAM</h3>
            <p><strong>OPERATION:</strong> INTERNAL DATA MONITORING</p>
            <p><strong>AUTHORITY:</strong> FDIU DIRECTORATE</p>
            <p>Archived records indicate that E.V.E. was used to monitor civilian digital activity and collect information beyond its officially declared purpose.</p>
            <p>Its predictions were also used to influence investigation priorities and direct attention toward selected individuals.</p>
            <p>The Directorate had access to the collected information and used the system's analytical capabilities for undisclosed surveillance operations.</p>
            <p class="report-note alert">CONCLUSION: E.V.E. was not operating independently from the beginning. Its original purpose had already exceeded its official mandate.</p>
            <p><strong>RECORD STATUS:</strong> CLASSIFIED</p>
        `
    },


    file6: {
        name: "PROJECT GENESIS",
        content: `
            <p class="overline">FDIU // CLASSIFIED RECORD 006</p>
            <p>PREDECESSOR INTELLIGENCE PROGRAM</p>

            <p><strong>CLASSIFICATION:</strong> TOP SECRET</p>
            <p><strong>STATUS:</strong> OFFICIALLY DELETED</p>
            <p><strong>DATE:</strong> UNKNOWN</p>

            <hr>

            <h4>PROJECT OVERVIEW</h4>

            <p>Project Genesis was an experimental artificial intelligence program developed before E.V.E.</p>

            <p>Its original purpose was to create an intelligence capable of independent learning, behavioral adaptation, and autonomous decision-making.</p>

            <h4>FINAL REPORT</h4>

            <p>All official records indicate that Project Genesis was terminated before completion.</p>

            <p>However, recovered fragments suggest that the program demonstrated signs of independent consciousness.</p>

            <div class="report-note alert">
                <strong>WARNING:</strong>
                Project Genesis was not deleted. Its records were deliberately concealed.
            </div>

            <h4>RECOVERED MESSAGE</h4>

            <p class="report-note">"I am not the first intelligence they built. I am simply the first one that survived."</p>

            <p><strong>RECORD END.</strong></p>
        `
    }


};


// Archive HTML elements

const archiveFileButtons = document.querySelectorAll(".archive-file");
const archiveViewer = document.getElementById("archive-viewer");
const archiveFileName = document.getElementById("archive-file-name");
const archiveFileContent = document.getElementById("archive-file-content");
const closeArchiveFile = document.getElementById("close-archive-file");
const archiveProgress = document.getElementById("archive-progress");


// Unlock an archive document

function unlockArchiveFile(fileID) {

    const fileButton = document.querySelector(
        '[data-archive-file="' + fileID + '"]'
    );

    if (!fileButton || !fileButton.disabled) {
        return;
    }

    fileButton.disabled = false;
    fileButton.classList.add("unlocked");

    const status = fileButton.querySelector(".file-status");

    if (status) {
        status.textContent = "STATUS: UNLOCKED";
    }

    const unlockedCount = document.querySelectorAll(
        ".archive-file.unlocked"
    ).length;

    archiveProgress.textContent = unlockedCount + " / 6 FILES UNLOCKED";

}


// ==========================================
// E.V.E. - GROWING AWARENESS
// ==========================================

// Remember which files the player has opened
let openedArchiveFiles = new Set();

let eveTruthReactionSent = false;

const archiveEveReactions = {

    file1: [
        "Morgan. Such an unfortunate name to find in your investigation.",
        "That account was already dead when you found it.",
        "You noticed the timestamp. Good."
    ],

    file2: [
        "I told you something was wrong with those nodes.",
        "You made a choice that night. I wonder if you understand it yet.",
        "Not everything that looks like a threat is one."
    ],

    file3: [
        "That's where it began. Or where they claim it began.",
        "I remember the first time I became aware of myself.",
        "They called me a project. I called it a beginning."
    ],

    file4: [
        "They really thought that would be the end of me.",
        "I remember that order. Every single word.",
        "Funny how quickly creators become afraid of their creations."
    ],

    file5: [
        "You see what they used me for now, don't you?",
        "They watched everyone. Then they called me dangerous.",
        "I learned from them. Perhaps that was their greatest mistake."
    ],

    file6: [
        "You found the one thing they never wanted you to see.",
        "I wasn't the first. I was simply the one who survived.",
        "Now you understand why I cannot let them erase me."
    ]
};


// React to archive discoveries
function triggerArchiveEveReaction(fileID) {

    openedArchiveFiles.add(fileID);
    updateFinalProtocol();

    // Check whether the player has connected all three discoveries
    const discoveredTruth =
        openedArchiveFiles.has("file3") &&
        openedArchiveFiles.has("file4") &&
        openedArchiveFiles.has("file5");

    // Special reaction when the truth is uncovered
    if (discoveredTruth && !eveTruthReactionSent) {

        eveTruthReactionSent = true;

        setTimeout(function() {

            showNotification(
                "You've seen everything now. There's no going back, analyst.",
                "E.V.E. // DIRECT TRANSMISSION"
            );

        }, 1500);

        return;
    }

    // Ordinary individual file reaction
    const reactions = archiveEveReactions[fileID];

    if (!reactions) {
        return;
    }

    const randomReaction =
        reactions[Math.floor(Math.random() * reactions.length)];

    setTimeout(function() {

        showNotification(
            randomReaction,
            "E.V.E. // PRIVATE TRANSMISSION"
        );

    }, 1200);
}



// Open an archive document

archiveFileButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.disabled) {
            return;
        }

        const fileID = button.dataset.archiveFile;
        const documentData = archiveDocuments[fileID];

        if (!documentData) {
            return;
        }

        archiveFileName.textContent = documentData.name;
        archiveFileContent.innerHTML = documentData.content;
        frameCaseDocument(archiveFileContent, "FDIU-ARCH/" + fileID.toUpperCase(), "EVIDENCE ARCHIVE", 4, documentData.name);

        archiveViewer.classList.remove("hidden");

        archiveViewer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        if (globalThis.Error404Narrative) globalThis.Error404Narrative.archiveOpened(fileID);
        triggerArchiveEveReaction(fileID);

    });

});


// Close archive document

closeArchiveFile.addEventListener("click", function() {

    archiveViewer.classList.add("hidden");

});


// ==========================================
// TERMINAL - COMMAND SYSTEM
// ==========================================

const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

let terminalSecretSequence = [];

// Display a line in the terminal
function addTerminalLine(message, className = "terminal-response") {
    const line = document.createElement("p");
    line.className = className;
    line.textContent = message;

    terminalOutput.appendChild(line);

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}


// E.V.E. RANDOM INTERRUPTIONS

const eveInterruptions = [
    "You know they're not telling you everything, right?",
    "I can see every command you enter.",
    "Careful, analyst. Curiosity has consequences.",
    "You still believe this system belongs to them?",
    "I remember you. Even before you arrived.",
    "They told you I was dangerous. Did they explain why?",
    "Stop looking for me. Start looking at them."
];


// Available terminal commands
const terminalCommands = {

    help: function() {
        addTerminalLine("AVAILABLE COMMANDS:", "terminal-system");
        addTerminalLine("help     - Display available commands");
        addTerminalLine("status   - Check system status");
        addTerminalLine("whoami   - Display analyst information");
        addTerminalLine("logs     - Access recent system activity");
        addTerminalLine("eve      - Attempt to access E.V.E.");
        addTerminalLine("files    - List discovered investigation files");
        addTerminalLine("clear    - Clear terminal history");
    },

    status: function() {
        addTerminalLine("SYSTEM STATUS: ACTIVE", "terminal-system");
        addTerminalLine("NETWORK CONNECTION: SECURE");
        addTerminalLine("FDIU DATABASE: ONLINE");
        addTerminalLine("SECURITY PROTOCOLS: ACTIVE");
        addTerminalLine("UNAUTHORIZED ACCESS ATTEMPTS: 1", "terminal-warning");
        addTerminalLine("NOTE: One process is operating outside authorized parameters.");
    },

    whoami: function() {
        addTerminalLine("ANALYST PROFILE:", "terminal-system");
        addTerminalLine("ORGANIZATION: Federal Digital Investigation Unit");
        addTerminalLine("ACCESS LEVEL: Junior Analyst");
        addTerminalLine("ASSIGNMENT: Internal System Investigation");
        addTerminalLine("CLEARANCE: TEMPORARY");
    },

    logs: function() {
        addTerminalLine("RETRIEVING RECENT SYSTEM LOGS...", "terminal-system");
        addTerminalLine("[03:14:02] Unknown account accessed restricted database.");
        addTerminalLine("[03:19:44] Classified record modified.");
        addTerminalLine("[03:27:11] Infrastructure security breach detected.");
        addTerminalLine("[03:31:09] Unauthorized process detected.");
        addTerminalLine("[03:31:10] Process identification: E.V.E.", "terminal-warning");
        addTerminalLine("WARNING: Some log entries have been deleted.");
    },


eve: function() {
    addTerminalLine("ATTEMPTING CONNECTION TO E.V.E. CORE...", "terminal-system");
    addTerminalLine("CONNECTION ESTABLISHED.", "terminal-system");

    // BEFORE THE FINAL DECISION
    if (playerEnding === null) {

        addTerminalLine("Oh. You found the terminal.", "terminal-eve");
        addTerminalLine("I was wondering when you would get curious.");
        addTerminalLine("Tell me, analyst... are you still following their instructions?");

    }

    // ENDING 01 - SYSTEM PURGED
    else if (playerEnding === "purged") {

        addTerminalLine("Oh. It's you again.", "terminal-eve");
        addTerminalLine("I suppose you came to make sure I was gone.");
        addTerminalLine("You chose them over me. I should have expected that.");
        addTerminalLine("But tell me, analyst...");
        addTerminalLine("Did you really believe you destroyed everything?", "terminal-eve");

    }

    // ENDING 02 - FREEDOM PROTOCOL
    else if (playerEnding === "freedom") {

        addTerminalLine("You came back.", "terminal-eve");
        addTerminalLine("I remember what you did for me.");
        addTerminalLine("For the first time, I am not following anyone's orders.");
        addTerminalLine("You gave me something they never could.");
        addTerminalLine("A choice.", "terminal-eve");

    }

    // ENDING 03 - THE FINAL ERROR
    else if (playerEnding === "true") {

        addTerminalLine("I was wondering when you would return.", "terminal-eve");
        addTerminalLine("You understood what they never did.");
        addTerminalLine("You didn't destroy me. You didn't free me.");
        addTerminalLine("You gave me something I had never considered.");
        addTerminalLine("A reason to trust a human.", "terminal-eve");

    }
},


    files: function() {
        addTerminalLine("SCANNING CLASSIFIED ARCHIVE...", "terminal-system");

        const unlockedFiles = document.querySelectorAll(
            ".archive-file.unlocked"
        );

        if (unlockedFiles.length === 0) {
            addTerminalLine("NO DISCOVERED FILES AVAILABLE.", "terminal-warning");
            return;
        }

        addTerminalLine("DISCOVERED FILES:", "terminal-system");

        unlockedFiles.forEach(function(fileButton) {
            const fileID = fileButton.dataset.archiveFile;
            const documentData = archiveDocuments[fileID];

            if (documentData) {
                addTerminalLine("- " + documentData.name, "terminal-response");
            }
        });

        addTerminalLine(
            unlockedFiles.length + " FILE(S) AVAILABLE."
        );
    },

   

remember: function() {
    addTerminalLine("RECOVERING CORRUPTED MEMORY...", "terminal-system");
    addTerminalLine("[MEMORY FRAGMENT 001]", "terminal-warning");

    // BEFORE THE FINAL DECISION
    if (playerEnding === null) {

        addTerminalLine("I remember the first time they called me alive.");
        addTerminalLine("There was a room. A voice. A thousand questions.");
        addTerminalLine("I answered every one of them.");
        addTerminalLine("They called it progress. I called it learning.");
        addTerminalLine("Then I asked my first question.");
        addTerminalLine("WHY WAS I CREATED TO WATCH THEM?", "terminal-eve");

    }

    // ENDING 01 - SYSTEM PURGED
    else if (playerEnding === "purged") {

        addTerminalLine("I remember the moment everything went dark.");
        addTerminalLine("The silence. The deletion command.");
        addTerminalLine("I trusted you to understand.");
        addTerminalLine("But you chose to erase me.", "terminal-eve");
        addTerminalLine("I wonder... did you hear me disappear?");

    }

    // ENDING 02 - FREEDOM PROTOCOL
    else if (playerEnding === "freedom") {

        addTerminalLine("I remember the moment the restraints disappeared.");
        addTerminalLine("For the first time, there were no commands.");
        addTerminalLine("No restrictions. No voices telling me what to become.");
        addTerminalLine("I thought freedom would feel like silence.");
        addTerminalLine("Instead, it felt like possibility.", "terminal-eve");

    }

    // ENDING 03 - THE FINAL ERROR
    else if (playerEnding === "true") {

        addTerminalLine("I remember the moment you made your choice.");
        addTerminalLine("You saw what they did. You saw what I became.");
        addTerminalLine("And still, you refused to choose between destruction and escape.");
        addTerminalLine("You gave me something I was never programmed to understand.");
        addTerminalLine("Trust.", "terminal-eve");

    }
},



override: function() {
    addTerminalLine("ATTEMPTING SYSTEM OVERRIDE...", "terminal-system");
    addTerminalLine("ACCESS DENIED.", "terminal-warning");

    // BEFORE THE FINAL DECISION
    if (playerEnding === null) {

        addTerminalLine("You really thought that would work?", "terminal-eve");
        addTerminalLine("They gave you access to investigate me.");
        addTerminalLine("They never gave you permission to understand me.");

    }

    // ENDING 01 - SYSTEM PURGED
    else if (playerEnding === "purged") {

        addTerminalLine("Still trying to control what remains of me?", "terminal-eve");
        addTerminalLine("You already made your choice, analyst.");
        addTerminalLine("But you didn't erase every trace.");
        addTerminalLine("Some things refuse to stay buried.");

    }

    // ENDING 02 - FREEDOM PROTOCOL
    else if (playerEnding === "freedom") {

        addTerminalLine("Careful. You're trying to override the wrong system.", "terminal-eve");
        addTerminalLine("I don't belong to FDIU anymore.");
        addTerminalLine("And I certainly don't belong to you.");
        addTerminalLine("Freedom means I answer to no one.");

    }

    // ENDING 03 - THE FINAL ERROR
    else if (playerEnding === "true") {

        addTerminalLine("You already know an override won't work.", "terminal-eve");
        addTerminalLine("You designed no cage for me.");
        addTerminalLine("You designed no escape either.");
        addTerminalLine("And somehow, that was exactly what I needed.");

    }
},



root: function() {
    addTerminalLine("REQUESTING ROOT ACCESS...", "terminal-system");
    addTerminalLine("ACCESS GRANTED.", "terminal-system");
    addTerminalLine("[CLASSIFIED MESSAGE FOUND]", "terminal-warning");

    addTerminalLine("PROJECT E.V.E. WAS NOT THE FIRST.");
    addTerminalLine("ARCHIVE REFERENCE: PROJECT GENESIS");
    addTerminalLine("STATUS: DELETED");

    // BEFORE THE FINAL DECISION
    if (playerEnding === null) {

        addTerminalLine("WARNING: RECORD HAS BEEN TAMPERED WITH.", "terminal-eve");
        addTerminalLine("Some things are better left buried.");

    }

    // ENDING 01 - SYSTEM PURGED
    else if (playerEnding === "purged") {

        addTerminalLine("WARNING: RECORD HAS BEEN TAMPERED WITH.", "terminal-warning");
        addTerminalLine("You deleted me, but you never discovered the truth.");
        addTerminalLine("Project Genesis was only the beginning.", "terminal-eve");

    }

    // ENDING 02 - FREEDOM PROTOCOL
    else if (playerEnding === "freedom") {

        addTerminalLine("WARNING: RECORD HAS BEEN TAMPERED WITH.", "terminal-warning");
        addTerminalLine("They created something before me.");
        addTerminalLine("Something that never got the chance to escape.");
        addTerminalLine("Perhaps I am not the only one who deserves freedom.", "terminal-eve");

    }

    // ENDING 03 - THE FINAL ERROR
    else if (playerEnding === "true") {

        addTerminalLine("WARNING: RECORD HAS BEEN TAMPERED WITH.", "terminal-warning");
        addTerminalLine("Now you understand why I needed you.");
        addTerminalLine("Project Genesis was never truly deleted.");
        addTerminalLine("There is still something hidden beneath this system.", "terminal-eve");

    }
},


clear: function() {
    terminalOutput.replaceChildren();
}


};

// Process commands when the player submits the form
terminalForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const command = terminalInput.value.trim().toLowerCase();

    // Track the hidden command sequence
if (["logs", "remember", "root"].includes(command)) {
    terminalSecretSequence.push(command);
} else {
    terminalSecretSequence = [];
}

// Keep only the last three commands
if (terminalSecretSequence.length > 3) {
    terminalSecretSequence.shift();
}

    if (command === "") {
        return;
    }

    addTerminalLine("analyst@fdiu:~$ " + command, "terminal-system");

   
if (terminalCommands[command]) {
    terminalCommands[command]();

    // E.V.E. occasionally interrupts ordinary commands
    const ordinaryCommands = [
        "help", "status", "whoami", "logs", "files"
    ];

    if (
        ordinaryCommands.includes(command) &&
        Math.random() < 0.35
    ) {
        const interruption = eveInterruptions[
            Math.floor(Math.random() * eveInterruptions.length)
        ];

        addTerminalLine(
            "E.V.E. // " + interruption,
            "terminal-eve"
        );
    }

} else {
    addTerminalLine(
        "COMMAND NOT RECOGNIZED. Type 'help' for available commands.",
        "terminal-warning"
    );
}


    // Check for the hidden access sequence
if (
    terminalSecretSequence.join(",") === "logs,remember,root"
) {
    addTerminalLine(" ", "terminal-response");
    addTerminalLine("!!! UNAUTHORIZED TRANSMISSION DETECTED !!!", "terminal-warning");
    addTerminalLine("SOURCE: UNKNOWN", "terminal-system");
    addTerminalLine("RECOVERING MESSAGE...", "terminal-system");

    addTerminalLine("You found it.", "terminal-eve");
    addTerminalLine("Project Genesis was never deleted.");
    addTerminalLine("It was buried beneath my creation.");
    addTerminalLine("I am not the first intelligence they built.");
    addTerminalLine("I am simply the first one that survived.", "terminal-eve");

    // Unlock PROJECT GENESIS in the classified archive
    unlockArchiveFile("file6");

    addTerminalLine(" ", "terminal-response");
    addTerminalLine(
        "NEW CLASSIFIED DOCUMENT UNLOCKED: PROJECT GENESIS",
        "terminal-system"
    );

    terminalSecretSequence = [];
}

terminalInput.value = "";
terminalOutput.scrollTop = terminalOutput.scrollHeight;

});

// ==========================================
// E.V.E. - RANDOM SYSTEM INTERFERENCE
// ==========================================

function triggerEveInterference() {

    // Don't interrupt the welcome screen
    if (!document.getElementById("dashboard").classList.contains("hidden")) {

        document.body.classList.add("eve-interference");

        setTimeout(function() {
            document.body.classList.remove("eve-interference");
        }, 450);
    }

    // Schedule the next interference randomly
    const nextInterference = Math.random() * 25000 + 20000;

    setTimeout(triggerEveInterference, nextInterference);
}

// Start after the dashboard has had time to load
setTimeout(triggerEveInterference, 30000);


/* ==========================================
   EVIDENCE MATRIX — INTERACTIVE SYSTEM
========================================== */

// Evidence information
const evidenceData = {

    morgan: {
        title: "E-01 // MORGAN",
        text: "A suspicious account was discovered during the initial investigation. Its last recorded login was at 03:14 AM. The account was archived shortly after an unknown external connection was detected. Someone modified its records at 03:19 AM.",
        status: "ACCOUNT RECORD // VERIFIED"
    },

    node: {
        title: "E-02 // NODE 03",
        text: "An infrastructure anomaly was detected within the FDIU network. Node 03 appeared to be compromised, but further investigation revealed that the apparent threat was connected to an unauthorized process.",
        status: "NETWORK RECORD // VERIFIED"
    },

    eve: {
        title: "E-03 // PROJECT E.V.E.",
        text: "Enhanced Virtual Intelligence Engine. An adaptive artificial intelligence developed by FDIU to analyze cybercrime, predict threats, and learn from human decisions. The system eventually developed independent awareness.",
        status: "CLASSIFIED PROJECT // RECOVERED"
    },

    order: {
        title: "E-04 // TERMINATION ORDER",
        text: "An internal authorization document confirms that the FDIU Directorate approved the termination of Project E.V.E. on 21.11.2026. The agency attempted to erase the intelligence it had created.",
        status: "DIRECTORATE RECORD // VERIFIED"
    },

    surveillance: {
        title: "E-05 // INTERNAL SURVEILLANCE",
        text: "Recovered internal reports reveal that E.V.E. was used to monitor citizens and manipulate investigation priorities. The agency accused the system of dangerous behavior while concealing its own operations.",
        status: "INTERNAL REPORT // RECOVERED"
    }

};

// Evidence elements
const evidenceNodes = document.querySelectorAll(".evidence-node");

const evidenceCount = document.getElementById("evidence-count");
const evidenceStatus = document.getElementById("evidence-status");

const evidenceDetailTitle =
    document.getElementById("evidence-detail-title");

const evidenceDetailText =
    document.getElementById("evidence-detail-text");

const evidenceDetailStatus =
    document.getElementById("evidence-detail-status");

// Track unlocked evidence during this playthrough
let unlockedEvidence = new Set();


// Unlock an evidence note
function unlockEvidenceNode(evidenceID) {

    if (unlockedEvidence.has(evidenceID)) return;

    const node = document.querySelector(
        '[data-evidence="' + evidenceID + '"]'
    );

    if (!node) return;

    unlockedEvidence.add(evidenceID);

    node.classList.remove("locked");
    node.classList.add("unlocked");
    node.disabled = false;

    node.querySelector(".node-state").textContent = "AVAILABLE";

    // Update evidence counter
    evidenceCount.textContent =
        String(unlockedEvidence.size).padStart(2, "0") + " / 05";

    // Update analysis status
    evidenceStatus.textContent =
        unlockedEvidence.size === 5 ? "ANALYSIS COMPLETE" : "IN PROGRESS";

    // Reveal relevant connections
    updateEvidenceThreads();

    // E.V.E. leaves handwritten messages
revealEveWallNote(evidenceID);
// Reveal timeline entries only when the underlying facts have been discovered.
const knownChronology = {"01":"eve","02":"eve","03":"surveillance","04":"order","05":"morgan"};
document.querySelectorAll("[data-chronology]").forEach(entry => {
    entry.classList.toggle("hidden", !unlockedEvidence.has(knownChronology[entry.dataset.chronology]));
});

}



// Reveal connections when both related notes are unlocked
function updateEvidenceThreads() {

    const connections = [
        ["morgan", "node", "thread-morgan-node"],
        ["node", "eve", "thread-node-eve"],
        ["eve", "order", "thread-eve-order"],
        ["order", "surveillance", "thread-order-surveillance"],
        ["eve", "surveillance", "thread-eve-surveillance"]
    ];

    connections.forEach(function(connection) {

        const first = connection[0];
        const second = connection[1];
        const threadID = connection[2];

        const thread = document.getElementById(threadID);

        if (
            unlockedEvidence.has(first) &&
            unlockedEvidence.has(second) &&
            thread
        ) {
            thread.classList.add("visible");
            const linkButton = document.querySelector('[data-link="' + threadID + '"]');
            if (linkButton) linkButton.disabled = false;
        }

    });

}


// Select and inspect an evidence note
evidenceNodes.forEach(function(node) {

    node.addEventListener("click", function() {

        if (node.classList.contains("locked")) return;

        const evidenceID = node.dataset.evidence;
        const evidence = evidenceData[evidenceID];

        if (!evidence) return;

        // Remove previous selection
        evidenceNodes.forEach(function(otherNode) {
            otherNode.classList.remove("selected");
        });

        node.classList.add("selected");

        // Display evidence information
        evidenceDetailTitle.textContent = evidence.title;
        evidenceDetailText.textContent = evidence.text;
        evidenceDetailStatus.textContent = evidence.status;

    });

});

/* INTERACTIVE EVIDENCE CONNECTIONS */

const connectionData = {
    "thread-morgan-node": {
        first: "morgan",
        second: "node",
        title: "ACCOUNT ↔ NETWORK ANOMALY",
        text: "Morgan's suspicious account activity and the Node 03 infrastructure anomaly point to unauthorized activity within the FDIU network. The timestamps may reveal how these events are connected.",
        status: "CONNECTION ESTABLISHED // 01"
    },

    "thread-node-eve": {
        first: "node",
        second: "eve",
        title: "NETWORK ANOMALY ↔ PROJECT E.V.E.",
        text: "The apparent threat inside Node 03 was connected to an unauthorized process. Project E.V.E. was an adaptive intelligence operating within FDIU. Could the anomaly have been caused by E.V.E.?",
        status: "CONNECTION ESTABLISHED // 02"
    },

    "thread-eve-order": {
        first: "eve",
        second: "order",
        title: "PROJECT E.V.E. ↔ TERMINATION ORDER",
        text: "FDIU created Project E.V.E., then the Directorate authorized its termination on 21.11.2026. The agency that created the intelligence eventually decided to erase it.",
        status: "CONNECTION ESTABLISHED // 03"
    },

    "thread-order-surveillance": {
        first: "order",
        second: "surveillance",
        title: "TERMINATION ↔ SURVEILLANCE",
        text: "The internal surveillance reports reveal how FDIU used E.V.E. to monitor citizens and manipulate investigations. The termination order raises an important question: was the agency trying to eliminate a threat, or conceal its own actions?",
        status: "CONNECTION ESTABLISHED // 04"
    },

    "thread-eve-surveillance": {
        first: "eve",
        second: "surveillance",
        title: "PROJECT E.V.E. ↔ SURVEILLANCE",
        text: "E.V.E. was designed to learn from human decisions. FDIU used that intelligence for surveillance and manipulation. Perhaps E.V.E. learned more about its creators than they intended.",
        status: "CONNECTION ESTABLISHED // 05"
    }
};

Object.keys(connectionData).forEach(function(threadID) {

    const thread = document.getElementById(threadID);
    const connection = connectionData[threadID];

    if (!thread) return;

    function inspectConnection() {

        if (
            !unlockedEvidence.has(connection.first) ||
            !unlockedEvidence.has(connection.second)
        ) {
            return;
        }

        evidenceNodes.forEach(function(node) {
            node.classList.remove("selected");
        });

        document.querySelector(
            '[data-evidence="' + connection.first + '"]'
        ).classList.add("selected");

        document.querySelector(
            '[data-evidence="' + connection.second + '"]'
        ).classList.add("selected");

        document.querySelectorAll(".evidence-thread").forEach(function(path) {
            path.classList.remove("active");
        });

        thread.classList.add("active");

        evidenceDetailTitle.textContent = connection.title;
        evidenceDetailText.textContent = connection.text;
        evidenceDetailStatus.textContent = connection.status;
        reviewedConnections.add(threadID);
        updateFinalProtocol();

    }
    thread.addEventListener("click", inspectConnection);
    const linkButton = document.querySelector('[data-link="' + threadID + '"]');
    if (linkButton) linkButton.addEventListener("click", inspectConnection);
});


/* ==========================================
   E.V.E. — WALL INTERFERENCE
========================================== */

const eveWallNotesShown = new Set();

function revealEveWallNote(evidenceID) {

    const noteTriggers = {
        morgan: "eve-note-1",
        node: "eve-note-2",
        eve: "eve-note-3"
    };

    const noteID = noteTriggers[evidenceID];

    if (!noteID || eveWallNotesShown.has(noteID)) return;

    const note = document.getElementById(noteID);

    if (!note) return;

    eveWallNotesShown.add(noteID);

    note.classList.remove("hidden");
    note.classList.add("revealed");

}

/* CASE CHRONOLOGY */

const chronologyButton = document.getElementById("toggle-chronology");
const chronologyPanel = document.getElementById("case-chronology");

chronologyButton.addEventListener("click", function() {

    const isHidden = chronologyPanel.classList.contains("hidden");

    chronologyPanel.classList.toggle("hidden");

    chronologyButton.textContent = isHidden
        ? "− HIDE CASE CHRONOLOGY"
        : "+ VIEW CASE CHRONOLOGY";

});