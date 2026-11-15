// EMAILJS INITIALISATION
emailjs.init({
    publicKey: "CEWzTQyazSdEhX1B3"
});
// ACADEMIC PLANNER FUNCTIONALITY

const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskDate = document.getElementById("task-date");
const taskStart = document.getElementById("task-start");
const taskEnd = document.getElementById("task-end");
const taskPriority = document.getElementById("task-priority");
const taskList = document.getElementById("tasks");
const taskCount = document.getElementById("task-count");

let academicTasks = [];

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
if (taskEnd.value <= taskStart.value) {
    alert("End time must be later than start time.");
    return;
}
    const task = {
    title: taskTitle.value.trim(),
    date: taskDate.value,
    start: taskStart.value,
    end: taskEnd.value,
    priority: taskPriority.value,
    completed: false
};
    academicTasks.push(task);

    displayTasks();

    taskForm.reset();
});

function displayTasks() {
    taskList.innerHTML = "";

    academicTasks.forEach(function(task, index) {
        const listItem = document.createElement("li");
const taskDetails = document.createElement("span");
       taskDetails.textContent =
    task.title +
    " | Due: " + task.date +
    " | Time: " + formatTime(task.start) +
    " to " + formatTime(task.end) +
    " | Priority: " + task.priority;
        if (task.completed) {
            taskDetails.style.textDecoration = "line-through";
        }

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            displayTasks();
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            academicTasks.splice(index, 1);
            displayTasks();
        });

        listItem.appendChild(taskDetails);
        listItem.appendChild(completeButton);
        listItem.appendChild(deleteButton);

        taskList.appendChild(listItem);
    });

    const completedTasks = academicTasks.filter(function(task) {
        return task.completed;
    }).length;

    taskCount.textContent =
        academicTasks.length + " task(s) added. " +
        completedTasks + " completed.";
}
function formatTime(time) {
   if (!time) return "Not set";
    const [hours, minutes] = time.split(":");
    const hour = Number(hours);
    const period = hour >= 12 ? "pm" : "am";
    const formattedHour = hour % 12 || 12;

    return formattedHour + ":" + minutes + " " + period;
}
// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please complete all fields before submitting.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }
emailjs.send("service_gp481qt", "template_9nx73mj", {
    name: name, 
    email: email,
    subject: subject,
    message: message
})
.then(function(response) {
    alert("Thank you, " + name + ". Your message has been sent successfully.");
    contactForm.reset();
})
.catch(function(error) {
    alert("Message could not be sent. Please try again.");
    console.log("EmailJS Error:", error);
});
});

/* =====================================
   RESPONSIVE SIDE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const closeMenu = document.getElementById("closeMenu");
const navOverlay = document.getElementById("navOverlay");

function openNavigation() {
    mainNav.classList.add("open");
    navOverlay.classList.add("show");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function closeNavigation() {
    mainNav.classList.remove("open");
    navOverlay.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

menuToggle.addEventListener("click", openNavigation);

closeMenu.addEventListener("click", closeNavigation);

navOverlay.addEventListener("click", closeNavigation);

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function() {
        mainNav.querySelectorAll("a").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
        closeNavigation();
    });
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeNavigation();
    }
});

// TECHNOLOGY SHOWCASE AUTOMATIC SLIDESHOW

const showcaseSlides = document.querySelectorAll(".showcase-slide");

let currentShowcaseSlide = 0;

function showNextShowcaseSlide() {

    showcaseSlides[currentShowcaseSlide].classList.remove("active");

    currentShowcaseSlide++;

    if (currentShowcaseSlide >= showcaseSlides.length) {
        currentShowcaseSlide = 0;
    }

    showcaseSlides[currentShowcaseSlide].classList.add("active");
}

// Change slide every 5 seconds
if (showcaseSlides.length > 1) {
    setInterval(showNextShowcaseSlide, 5000);
}
