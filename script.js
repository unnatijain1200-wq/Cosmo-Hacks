
// ==========================================
// COSMO UNIVERSITY - STUDENT DATA
// ==========================================

let student = {
    name: localStorage.getItem("cosmoName") || "",
    xp: Number(localStorage.getItem("cosmoXP")) || 0,
    completed: JSON.parse(localStorage.getItem("cosmoCompleted") || "[]")
};

let currentRoom = "welcome";
let currentSubject = "";
let currentMode = 1;
let currentTask = null;
let assignedTask = null;

// ==========================================
// TASK DATABASE
// Each laboratory has 3 difficulty modes.
// ==========================================

const tasks = {

    // MECHANICS - MODE 1
    machine1: {
        subject: "mechanics", mode: 1,
        title: "Identify Machine Components",
        description: "Which component transfers rotational motion between two shafts?",
        options: ["Gear", "Microscope", "Cell membrane"],
        answer: "Gear", points: 50
    },
    force1: {
        subject: "mechanics", mode: 1,
        title: "Understanding Forces",
        description: "What is the SI unit of force?",
        options: ["Watt", "Newton", "Joule"],
        answer: "Newton", points: 50
    },
    lever1: {
        subject: "mechanics", mode: 1,
        title: "Simple Machines",
        description: "Which simple machine uses a rigid bar that pivots around a point?",
        options: ["Lever", "Pulley", "Thermometer"],
        answer: "Lever", points: 50
    },

    // MECHANICS - MODE 2
    torque2: {
        subject: "mechanics", mode: 2,
        title: "Torque Challenge",
        description: "What happens to torque when the perpendicular distance from the pivot increases while force stays constant?",
        options: ["Torque increases", "Torque decreases", "Torque becomes zero"],
        answer: "Torque increases", points: 100
    },
    friction2: {
        subject: "mechanics", mode: 2,
        title: "Friction Investigation",
        description: "Which surface generally produces the greatest friction?",
        options: ["Smooth ice", "Polished glass", "Rough sandpaper"],
        answer: "Rough sandpaper", points: 100
    },
    energy2: {
        subject: "mechanics", mode: 2,
        title: "Mechanical Energy",
        description: "What type of energy does a moving object possess?",
        options: ["Kinetic energy", "Chemical energy", "Nuclear energy"],
        answer: "Kinetic energy", points: 100
    },

    // MECHANICS - MODE 3
    momentum3: {
        subject: "mechanics", mode: 3,
        title: "Momentum Analysis",
        description: "If an object's mass doubles while its velocity stays constant, what happens to its momentum?",
        options: ["It doubles", "It halves", "It remains unchanged"],
        answer: "It doubles", points: 150
    },
    equilibrium3: {
        subject: "mechanics", mode: 3,
        title: "Structural Equilibrium",
        description: "For a rigid body to be in static equilibrium, what must be true?",
        options: [
            "Net force and net torque are zero",
            "Only its mass must be zero",
            "Its velocity must increase"
        ],
        answer: "Net force and net torque are zero", points: 150
    },
    power3: {
        subject: "mechanics", mode: 3,
        title: "Power and Efficiency",
        description: "A machine performs 600 joules of work in 3 seconds. What is its power?",
        options: ["200 watts", "1800 watts", "20 watts"],
        answer: "200 watts", points: 150
    },

    // BIOLOGY - MODE 1
    cells1: {
        subject: "biology", mode: 1,
        title: "Identify Cell Structures",
        description: "Which part of the cell contains most of its genetic material?",
        options: ["Nucleus", "Cell membrane", "Cytoplasm"],
        answer: "Nucleus", points: 50
    },
    microscope1: {
        subject: "biology", mode: 1,
        title: "Microscope Exploration",
        description: "Which instrument is used to observe tiny cells?",
        options: ["Telescope", "Microscope", "Periscope"],
        answer: "Microscope", points: 50
    },
    life1: {
        subject: "biology", mode: 1,
        title: "The Basic Unit of Life",
        description: "What is the basic structural unit of life?",
        options: ["Atom", "Cell", "Organ"],
        answer: "Cell", points: 50
    },

    // BIOLOGY - MODE 2
    photosynthesis2: {
        subject: "biology", mode: 2,
        title: "Photosynthesis Investigation",
        description: "Which gas do plants absorb during photosynthesis?",
        options: ["Oxygen", "Carbon dioxide", "Nitrogen"],
        answer: "Carbon dioxide", points: 100
    },
    genetics2: {
        subject: "biology", mode: 2,
        title: "Genetics Challenge",
        description: "What molecule carries hereditary information in most living organisms?",
        options: ["DNA", "Glucose", "Water"],
        answer: "DNA", points: 100
    },
    respiration2: {
        subject: "biology", mode: 2,
        title: "Cellular Respiration",
        description: "Which organelle is primarily responsible for producing ATP during aerobic respiration?",
        options: ["Mitochondrion", "Ribosome", "Vacuole"],
        answer: "Mitochondrion", points: 100
    },

    // BIOLOGY - MODE 3
    osmosis3: {
        subject: "biology", mode: 3,
        title: "Osmosis Analysis",
        description: "A plant cell is placed in a hypotonic solution. What is most likely to happen?",
        options: [
            "Water enters the cell",
            "Water leaves the cell",
            "The cell immediately loses its nucleus"
        ],
        answer: "Water enters the cell", points: 150
    },
    enzymes3: {
        subject: "biology", mode: 3,
        title: "Enzyme Activity",
        description: "Why can very high temperatures reduce enzyme activity?",
        options: [
            "They can denature the enzyme",
            "They create more DNA",
            "They turn enzymes into minerals"
        ],
        answer: "They can denature the enzyme", points: 150
    },
    evolution3: {
        subject: "biology", mode: 3,
        title: "Evolutionary Biology",
        description: "Natural selection generally favours organisms that:",
        options: [
            "Have inherited traits that improve reproductive success",
            "Never experience genetic variation",
            "Always remain physically identical"
        ],
        answer: "Have inherited traits that improve reproductive success", points: 150
    },

    // MECHANICAL BIOLOGY - MODE 1
    joints1: {
        subject: "mechanicalBiology", mode: 1,
        title: "Understanding Human Joints",
        description: "Which joint allows the elbow to bend and straighten?",
        options: ["Hinge joint", "Ball-and-socket joint", "Fixed joint"],
        answer: "Hinge joint", points: 50
    },
    skeleton1: {
        subject: "mechanicalBiology", mode: 1,
        title: "The Human Skeleton",
        description: "What is one major mechanical function of the skeleton?",
        options: ["Supporting the body", "Producing sunlight", "Digesting food"],
        answer: "Supporting the body", points: 50
    },
    muscles1: {
        subject: "mechanicalBiology", mode: 1,
        title: "Muscle Movement",
        description: "What do muscles generally do to move bones?",
        options: ["Contract and pull", "Push bones apart directly", "Turn into cartilage"],
        answer: "Contract and pull", points: 50
    },

    // MECHANICAL BIOLOGY - MODE 2
    biomechanics2: {
        subject: "mechanicalBiology", mode: 2,
        title: "Biomechanics Challenge",
        description: "Why do longer limbs often require greater muscle torque to produce the same movement against a load?",
        options: [
            "The moment arm can be larger",
            "The bones become weightless",
            "Gravity disappears"
        ],
        answer: "The moment arm can be larger", points: 100
    },
    prosthetics2: {
        subject: "mechanicalBiology", mode: 2,
        title: "Prosthetic Design",
        description: "What is an important design goal of a lower-limb prosthesis?",
        options: [
            "Provide stable support and useful movement",
            "Prevent all joint movement",
            "Increase friction inside the socket"
        ],
        answer: "Provide stable support and useful movement", points: 100
    },
    tendons2: {
        subject: "mechanicalBiology", mode: 2,
        title: "Tendon Mechanics",
        description: "What connects a skeletal muscle to a bone?",
        options: ["Tendon", "Ligament", "Cartilage"],
        answer: "Tendon", points: 100
    },

    // MECHANICAL BIOLOGY - MODE 3
    gait3: {
        subject: "mechanicalBiology", mode: 3,
        title: "Gait Analysis",
        description: "When analysing walking, why are joint angles and ground reaction forces measured together?",
        options: [
            "To understand movement and the forces acting on the body",
            "To determine blood type",
            "To measure lung capacity only"
        ],
        answer: "To understand movement and the forces acting on the body",
        points: 150
    },
    artificial3: {
        subject: "mechanicalBiology", mode: 3,
        title: "Artificial Joint Engineering",
        description: "Why is wear resistance important in an artificial hip joint?",
        options: [
            "To reduce material damage and particle generation",
            "To prevent all movement",
            "To make the joint absorb oxygen"
        ],
        answer: "To reduce material damage and particle generation",
        points: 150
    },
    muscle3: {
        subject: "mechanicalBiology", mode: 3,
        title: "Muscle Force Analysis",
        description: "A muscle produces the same force but its moment arm increases. What happens to the torque it produces?",
        options: [
            "Torque increases",
            "Torque decreases",
            "Torque remains zero"
        ],
        answer: "Torque increases", points: 150
    }
};

// ==========================================
// SUBJECT AND MODE SELECTION
// ==========================================

function chooseSubject(subject) {
    currentSubject = subject;

    const titles = {
        mechanics: "⚙️ Mechanics Lab",
        biology: "🧬 Biology Lab",
        mechanicalBiology: "🦾 Mechanical Biology Lab"
    };

    document.getElementById("modeSubjectTitle").textContent =
        titles[subject] + " – Choose Your Mode";

    showRoom("modeSelect");
}

function selectMode(mode) {
    currentMode = mode;
    assignedTask = null;

    const subjectScreens = {
        mechanics: "Mechanics Lab",
        biology: "Biology Lab",
        mechanicalBiology: "Mechanical Biology Lab"
    };

    document.getElementById(currentSubject + "Mode").textContent =
        "Selected Difficulty: Mode " + mode +
        " – " + ["", "Basic", "Intermediate", "Advanced"][mode];

    showRoom(currentSubject);
    if (
    currentSubject === "mechanics" &&
    typeof window.enterMechanicsRoom === "function"
) {
    window.enterMechanicsRoom();
}
}

// ==========================================
// TASK ASSIGNMENT
// ==========================================

function getAvailableTasks() {
    return Object.keys(tasks).filter(id =>
        tasks[id].subject === currentSubject &&
        tasks[id].mode === currentMode &&
        !student.completed.includes(id)
    );
}

function assignTask(excludeCurrent = false) {
    const output = document.getElementById(
        currentSubject + "AssignedTask"
    );

    if (!output) return;

    let available = getAvailableTasks();

    if (excludeCurrent && available.length > 1) {
        available = available.filter(id => id !== assignedTask);
    }

    if (available.length === 0) {
        assignedTask = null;
        output.innerHTML =
            "<h3>Congratulations!</h3>" +
            "<p>You have completed all tasks in this mode.</p>";
        return;
    }

    assignedTask =
        available[Math.floor(Math.random() * available.length)];

    const task = tasks[assignedTask];

    output.innerHTML =
        "<h3>" + task.title + "</h3>" +
        "<p>A new challenge is waiting for you.</p>" +
        "<p>Difficulty: Mode " + task.mode + "</p>" +
        "<p>Reward: ⭐ " + task.points + " XP</p>";
}

function changeTask() {
    if (!currentSubject) return;

    if (!assignedTask) {
        assignTask();
        return;
    }

    assignTask(true);
}

function startAssignedTask() {
    if (!assignedTask) {
        alert("No available tasks in this mode!");
        return;
    }

    openTask(assignedTask);
}

// ==========================================
// SAVE PROGRESS
// ==========================================

function saveProgress() {
    localStorage.setItem("cosmoName", student.name);
    localStorage.setItem("cosmoXP", student.xp);
    localStorage.setItem(
        "cosmoCompleted",
        JSON.stringify(student.completed)
    );
}

// ==========================================
// STUDENT INFORMATION
// ==========================================

function updateStudentInfo() {
    document.getElementById("studentName").textContent =
        student.name || "Student";

    document.getElementById("studentXP").textContent =
        "⭐ " + student.xp + " XP";

    document.getElementById("libraryStudentName").textContent =
        student.name || "Student";
}

// ==========================================
// ENTER UNIVERSITY
// ==========================================

function enterUniversity() {
    const name = document.getElementById("nameInput").value.trim();

    if (!name) {
        alert("Please enter your student name!");
        return;
    }

    student.name = name;
    saveProgress();
    updateStudentInfo();
    showRoom("library");
}

// ==========================================
// ROOM NAVIGATION
// ==========================================

function showRoom(room) {
    const target = document.getElementById(room);

    if (!target) return;

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    target.classList.add("active");
    currentRoom = room;

    if (room === "mechanics" ||
        room === "biology" ||
        room === "mechanicalBiology") {

        const assignedStillAvailable =
            assignedTask &&
            tasks[assignedTask] &&
            !student.completed.includes(assignedTask);

        if (!assignedStillAvailable) {
            assignedTask = null;
            assignTask();
        }
    }

    if (room === "dashboard") {
        updateDashboard();
    }

    updateStudentInfo();
}

// ==========================================
// OPEN TASK ROOM
// ==========================================

function openTask(taskID) {
    if (!tasks[taskID]) return;

    currentTask = taskID;

    const task = tasks[taskID];

    document.getElementById("taskTitle").textContent = task.title;
    document.getElementById("taskDescription").textContent =
        task.description;

    document.getElementById("taskMode").textContent =
        "Mode " + task.mode + " | " +
        task.subject + " | Reward: " + task.points + " XP";

    const content = document.getElementById("taskContent");
    content.innerHTML = "";

    task.options.forEach(option => {
        const label = document.createElement("label");

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "taskAnswer";
        radio.value = option;

        label.appendChild(radio);
        label.appendChild(document.createTextNode(option));

        content.appendChild(label);
    });

    document.getElementById("taskFeedback").textContent = "";

    const submitButton = document.getElementById("completeTaskBtn");
    submitButton.disabled = false;
    submitButton.textContent = "Submit Answer";

    if (student.completed.includes(taskID)) {
        document.getElementById("taskFeedback").textContent =
            "You have already completed this task.";
        submitButton.disabled = true;
    }

    showRoom("taskRoom");
}

// ==========================================
// RETURN TO LAB
// ==========================================

function returnToLab() {
    showRoom(currentSubject);
}

// ==========================================
// CHECK TASK ANSWER
// ==========================================

function completeTask() {
    if (!currentTask) return;

    const selected = document.querySelector(
        'input[name="taskAnswer"]:checked'
    );

    const feedback = document.getElementById("taskFeedback");

    if (!selected) {
        feedback.textContent = "Please select an answer first!";
        return;
    }

    const task = tasks[currentTask];

    if (selected.value === task.answer) {

        if (student.completed.includes(currentTask)) {
            feedback.textContent =
                "Correct! You have already earned points for this task.";
            return;
        }

        student.xp += task.points;
        student.completed.push(currentTask);

        saveProgress();
        updateStudentInfo();
        updateDashboard();

        feedback.textContent =
            "Correct! You earned " + task.points + " XP! 🎉";

        document.getElementById("completeTaskBtn").disabled = true;

    } else {
        feedback.textContent = "Not quite! Try again.";
    }
}

// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard() {
    document.getElementById("dashboardXP").textContent =
        student.xp;

    document.getElementById("dashboardTasks").textContent =
        student.completed.length;

    document.getElementById("dashboardLevel").textContent =
        Math.floor(student.xp / 200) + 1;

    const list = document.getElementById("completedList");
    list.innerHTML = "";

    if (student.completed.length === 0) {
        list.innerHTML =
            "<li>No completed tasks yet. Start exploring!</li>";
        return;
    }

    student.completed.forEach(taskID => {
        const item = document.createElement("li");

        if (tasks[taskID]) {
            const task = tasks[taskID];

            item.textContent =
                task.title + " – " +
                task.subject + " – Mode " + task.mode;
        }

        list.appendChild(item);
    });
}

// ==========================================
// RESTORE SAVED STUDENT INFORMATION
// ==========================================

if (student.name) {
    document.getElementById("nameInput").value = student.name;
    updateStudentInfo();
}

