function checkLogin() {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}

function getJobs() {
    return JSON.parse(localStorage.getItem("jobs")) || [];
}

function saveJobs(jobs) {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

function addJob(e) {

    e.preventDefault();

    const jobs = getJobs();

    jobs.push({
        id: Date.now(),
        company: document.getElementById("company").value,
        position: document.getElementById("position").value,
        date: document.getElementById("date").value,
        status: document.getElementById("status").value,
        notes: document.getElementById("notes").value
    });

    saveJobs(jobs);

    alert("Job Added");

    location.href = "application-list.html";
}

function displayJobs() {

    const jobs = getJobs();

    const keyword =
        document.getElementById("search")?.value.toLowerCase() || "";

    const filter =
        document.getElementById("filterStatus")?.value || "";

    let html = "";

    jobs.forEach(job => {

        if (
            job.company.toLowerCase().includes(keyword) &&
            (filter === "" || job.status === filter)
        ) {

            html += `
            <tr>
                <td>${job.company}</td>
                <td>${job.position}</td>
                <td>${job.date}</td>
                <td>${job.status}</td>
                <td>
                    <button
                    class="btn btn-warning btn-sm"
                    onclick="editJob(${job.id})">
                    Edit
                    </button>

                    <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteJob(${job.id})">
                    Delete
                    </button>
                </td>
            </tr>`;
        }
    });

    if (html === "") {
        html = `
        <tr>
            <td colspan="5" class="text-center">
                No Applications Found
            </td>
        </tr>`;
    }

    document.getElementById("jobTable").innerHTML = html;
}

function deleteJob(id) {

    if (!confirm("Delete this application?")) return;

    let jobs = getJobs();

    jobs = jobs.filter(job => job.id !== id);

    saveJobs(jobs);

    displayJobs();
}

function editJob(id) {

    localStorage.setItem("editId", id);

    location.href = "edit-application.html";
}

function loadJob() {

    const id = Number(localStorage.getItem("editId"));

    const jobs = getJobs();

    const job = jobs.find(j => j.id === id);

    if (!job) {
        alert("Job not found");
        location.href = "application-list.html";
        return;
    }

    document.getElementById("company").value = job.company;
    document.getElementById("position").value = job.position;
    document.getElementById("date").value = job.date;
    document.getElementById("status").value = job.status;
    document.getElementById("notes").value = job.notes;
}

function updateJob(e) {

    e.preventDefault();

    const id = Number(localStorage.getItem("editId"));

    let jobs = getJobs();

    jobs = jobs.map(job => {

        if (job.id === id) {

            job.company =
                document.getElementById("company").value;

            job.position =
                document.getElementById("position").value;

            job.date =
                document.getElementById("date").value;

            job.status =
                document.getElementById("status").value;

            job.notes =
                document.getElementById("notes").value;
        }

        return job;
    });

    saveJobs(jobs);

    alert("Updated Successfully");

    location.href = "application-list.html";
}

function dashboardStats() {

    const jobs = getJobs();

    document.getElementById("totalJobs").innerText =
        jobs.length;

    document.getElementById("pendingJobs").innerText =
        jobs.filter(j => j.status === "Pending").length;

    document.getElementById("offerJobs").innerText =
        jobs.filter(j => j.status === "Offer").length;

    document.getElementById("rejectedJobs").innerText =
        jobs.filter(j => j.status === "Rejected").length;
}

function logout() {

    localStorage.removeItem("loggedIn");

    location.href = "login.html";
}