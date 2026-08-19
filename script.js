// ===============================
// SUPABASE CONNECTION
// ===============================

const SUPABASE_URL =
    "https://gsbudwviohbpwdscmwsi.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_vavKn678IMMOInUoov_PAQ_dFnD2Tpg";

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );


// ===============================
// AUTH ELEMENTS
// ===============================

const authSection =
    document.getElementById("authSection");

const appContainer =
    document.getElementById("appContainer");

const authForm =
    document.getElementById("authForm");

const authEmail =
    document.getElementById("authEmail");

const authPassword =
    document.getElementById("authPassword");

const authTitle =
    document.getElementById("authTitle");

const authSubtitle =
    document.getElementById("authSubtitle");

const authButton =
    document.getElementById("authButton");

const authMessage =
    document.getElementById("authMessage");

const toggleAuth =
    document.getElementById("toggleAuth");

const logoutButton =
    document.getElementById("logoutButton");

const settingsLogoutButton =
    document.getElementById("settingsLogoutButton");


// ===============================
// APPLICATION ELEMENTS
// ===============================

const applicationForm =
    document.getElementById("applicationForm");

const companyInput =
    document.getElementById("company");

const roleInput =
    document.getElementById("role");

const dateInput =
    document.getElementById("date");

const statusInput =
    document.getElementById("status");

const notesInput =
    document.getElementById("notes");

const applicationList =
    document.getElementById("applicationList");

const recentApplications =
    document.getElementById("recentApplications");

const filterStatus =
    document.getElementById("filterStatus");

const searchInput =
    document.getElementById("searchInput");

const sortApplications =
    document.getElementById("sortApplications");

const exportCSV =
    document.getElementById("exportCSV");

const cancelEditButton =
    document.getElementById("cancelEditButton");

const scrollToFormButton =
    document.getElementById("scrollToFormButton");

const themeToggle =
    document.getElementById("themeToggle");

const settingsThemeButton =
    document.getElementById("settingsThemeButton");


// ===============================
// USER ELEMENTS
// ===============================

const sidebarUserEmail =
    document.getElementById("sidebarUserEmail");

const topbarUserEmail =
    document.getElementById("topbarUserEmail");

const profileEmail =
    document.getElementById("profileEmail");

const settingsEmail =
    document.getElementById("settingsEmail");

const memberSince =
    document.getElementById("memberSince");

const settingsUserId =
    document.getElementById("settingsUserId");

const copyUserIdButton =
    document.getElementById("copyUserIdButton");


// ===============================
// DATA & ACCOUNT ELEMENTS
// ===============================

const settingsExportButton =
    document.getElementById("settingsExportButton");

const deleteAllButton =
    document.getElementById("deleteAllButton");

const changePasswordButton =
    document.getElementById("changePasswordButton");


// ===============================
// DASHBOARD ELEMENTS
// ===============================

const totalApplications =
    document.getElementById("totalApplications");

const appliedCount =
    document.getElementById("appliedCount");

const interviewCount =
    document.getElementById("interviewCount");

const selectedCount =
    document.getElementById("selectedCount");

const successRate =
    document.getElementById("successRate");

const overviewApplied =
    document.getElementById("overviewApplied");

const overviewInterview =
    document.getElementById("overviewInterview");

const overviewSelected =
    document.getElementById("overviewSelected");

const appliedProgress =
    document.getElementById("appliedProgress");

const interviewProgress =
    document.getElementById("interviewProgress");

const selectedProgress =
    document.getElementById("selectedProgress");

const applicationCountLabel =
    document.getElementById("applicationCountLabel");


// ===============================
// ANALYTICS ELEMENTS
// ===============================

const analyticsApplied =
    document.getElementById("analyticsApplied");

const analyticsInterview =
    document.getElementById("analyticsInterview");

const analyticsSelected =
    document.getElementById("analyticsSelected");

const analyticsRejected =
    document.getElementById("analyticsRejected");

const analyticsSuccessRate =
    document.getElementById("analyticsSuccessRate");

const analyticsTotal =
    document.getElementById("analyticsTotal");

const interviewRate =
    document.getElementById("interviewRate");

const selectionRate =
    document.getElementById("selectionRate");

const rejectionRate =
    document.getElementById("rejectionRate");


// ===============================
// STATE
// ===============================

let isLoginMode = true;

let applications = [];

let editingId = null;


// ===============================
// AUTH TOGGLE
// ===============================

toggleAuth.addEventListener(
    "click",
    function () {

        isLoginMode =
            !isLoginMode;

        authMessage.textContent =
            "";

        if (isLoginMode) {

            authTitle.textContent =
                "Login";

            authSubtitle.textContent =
                "Login to access your job application tracker.";

            authButton.textContent =
                "Login";

            toggleAuth.textContent =
                "Don't have an account? Sign Up";

        } else {

            authTitle.textContent =
                "Create Account";

            authSubtitle.textContent =
                "Create an account to start tracking your applications.";

            authButton.textContent =
                "Sign Up";

            toggleAuth.textContent =
                "Already have an account? Login";

        }

    }
);


// ===============================
// LOGIN / SIGNUP
// ===============================

authForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        const email =
            authEmail.value.trim();

        const password =
            authPassword.value;


        authMessage.textContent =
            "Please wait...";


        if (!isLoginMode) {

            const {
                error
            } =
                await supabaseClient.auth.signUp({

                    email,
                    password

                });


            if (error) {

                authMessage.textContent =
                    error.message;

                return;
            }


            authMessage.textContent =
                "Account created successfully. You can now log in.";

            return;
        }


        const {
            error
        } =
            await supabaseClient.auth.signInWithPassword({

                email,
                password

            });


        if (error) {

            authMessage.textContent =
                error.message;

            return;
        }


        authMessage.textContent =
            "";

        await showApplication();

    }
);


// ===============================
// SHOW APPLICATION
// ===============================

async function showApplication() {

    authSection.style.display =
        "none";

    appContainer.style.display =
        "flex";


    await loadApplications();

    await updateUserInformation();

}


// ===============================
// HIDE APPLICATION
// ===============================

function hideApplication() {

    authSection.style.display =
        "flex";

    appContainer.style.display =
        "none";

}


// ===============================
// CURRENT USER
// ===============================

async function getCurrentUser() {

    const {
        data,
        error
    } =
        await supabaseClient.auth.getUser();


    if (error) {

        console.error(
            "Unable to get user:",
            error
        );

        return null;
    }


    return data.user;

}


// ===============================
// USER INFORMATION
// ===============================

async function updateUserInformation() {

    const user =
        await getCurrentUser();


    if (!user) {

        return;
    }


    const email =
        user.email ||
        "User";


    sidebarUserEmail.textContent =
        email;

    topbarUserEmail.textContent =
        email;

    profileEmail.textContent =
        email;

    settingsEmail.textContent =
        email;


    settingsUserId.textContent =
        user.id;


    const createdDate =
        new Date(
            user.created_at
        );


    memberSince.textContent =
        createdDate.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

}


// ===============================
// SESSION
// ===============================

async function checkSession() {

    const {
        data
    } =
        await supabaseClient.auth.getSession();


    if (data.session) {

        await showApplication();

    } else {

        hideApplication();

    }

}


checkSession();


// ===============================
// AUTH STATE
// ===============================

supabaseClient.auth.onAuthStateChange(
    async function (event, session) {

        if (
            event === "SIGNED_IN" &&
            session
        ) {

            await showApplication();
        }


        if (
            event === "SIGNED_OUT"
        ) {

            applications = [];

            hideApplication();

        }

    }
);


// ===============================
// NAVIGATION
// ===============================

const navItems =
    document.querySelectorAll(".nav-item");

const pages =
    document.querySelectorAll(".page");

const pageTitle =
    document.getElementById("pageTitle");


function switchPage(pageId) {

    pages.forEach(
        function (page) {

            page.classList.remove(
                "active-page"
            );

        }
    );


    navItems.forEach(
        function (item) {

            item.classList.remove(
                "active"
            );

        }
    );


    const selectedPage =
        document.getElementById(pageId);


    if (selectedPage) {

        selectedPage.classList.add(
            "active-page"
        );

    }


    const selectedNav =
        document.querySelector(
            `.nav-item[data-page="${pageId}"]`
        );


    if (selectedNav) {

        selectedNav.classList.add(
            "active"
        );

    }


    const titles = {

        dashboardPage:
            "Dashboard",

        applicationsPage:
            "Applications",

        analyticsPage:
            "Analytics",

        settingsPage:
            "Settings"

    };


    pageTitle.textContent =
        titles[pageId] ||
        "Dashboard";


    window.scrollTo(
        {
            top: 0,
            behavior: "smooth"
        }
    );

}


navItems.forEach(
    function (item) {

        item.addEventListener(
            "click",
            function () {

                switchPage(
                    item.dataset.page
                );

            }
        );

    }
);


document.querySelectorAll(
    "[data-go-page]"
).forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                switchPage(
                    button.dataset.goPage
                );

            }
        );

    }
);


// ===============================
// LOAD APPLICATIONS
// ===============================

async function loadApplications() {

    applicationList.innerHTML =
        `
        <div class="empty-state">
            Loading applications...
        </div>
        `;


    const {
        data,
        error
    } =
        await supabaseClient
            .from("applications")
            .select("*")
            .order(
                "date",
                {
                    ascending: false
                }
            );


    if (error) {

        console.error(
            "Error loading applications:",
            error
        );


        applicationList.innerHTML =
            `
            <div class="empty-state">
                Unable to load applications.
            </div>
            `;

        return;
    }


    applications =
        data || [];


    refreshUI();

}


// ===============================
// ADD APPLICATION
// ===============================

async function addApplication() {

    const user =
        await getCurrentUser();


    if (!user) {

        alert(
            "Please log in again."
        );

        return;
    }


    const newApplication = {

        user_id:
            user.id,

        company:
            companyInput.value.trim(),

        role:
            roleInput.value.trim(),

        date:
            dateInput.value,

        status:
            statusInput.value,

        notes:
            notesInput.value.trim()

    };


    const {
        data,
        error
    } =
        await supabaseClient
            .from("applications")
            .insert([
                newApplication
            ])
            .select()
            .single();


    if (error) {

        console.error(
            "Error adding application:",
            error
        );


        alert(
            "Could not add application: " +
            error.message
        );

        return;
    }


    applications.push(
        data
    );


    resetApplicationForm();

    refreshUI();

}


// ===============================
// UPDATE APPLICATION
// ===============================

async function updateApplication() {

    const updatedApplication = {

        company:
            companyInput.value.trim(),

        role:
            roleInput.value.trim(),

        date:
            dateInput.value,

        status:
            statusInput.value,

        notes:
            notesInput.value.trim()

    };


    const {
        data,
        error
    } =
        await supabaseClient
            .from("applications")
            .update(
                updatedApplication
            )
            .eq(
                "id",
                editingId
            )
            .select()
            .single();


    if (error) {

        console.error(
            "Error updating application:",
            error
        );


        alert(
            "Could not update application: " +
            error.message
        );

        return;
    }


    applications =
        applications.map(
            function (application) {

                if (
                    application.id ===
                    editingId
                ) {

                    return data;

                }

                return application;

            }
        );


    resetApplicationForm();

    refreshUI();

}


// ===============================
// FORM SUBMISSION
// ===============================

applicationForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        if (editingId !== null) {

            await updateApplication();

        } else {

            await addApplication();

        }

    }
);


// ===============================
// DISPLAY APPLICATIONS
// ===============================

function displayApplications() {

    applicationList.innerHTML =
        "";


    const selectedFilter =
        filterStatus.value;


    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    let filteredApplications =
        applications.filter(
            function (application) {


                const statusMatch =
                    selectedFilter ===
                    "All" ||
                    application.status ===
                    selectedFilter;


                const companyMatch =
                    (
                        application.company ||
                        ""
                    )
                        .toLowerCase()
                        .includes(
                            searchText
                        );


                const roleMatch =
                    (
                        application.role ||
                        ""
                    )
                        .toLowerCase()
                        .includes(
                            searchText
                        );


                return (
                    statusMatch &&
                    (
                        companyMatch ||
                        roleMatch
                    )
                );

            }
        );


    filteredApplications.sort(
        function (a, b) {

            const dateA =
                new Date(a.date);

            const dateB =
                new Date(b.date);


            if (
                sortApplications.value ===
                "newest"
            ) {

                return dateB - dateA;

            }


            return dateA - dateB;

        }
    );


    applicationCountLabel.textContent =
        `
        ${filteredApplications.length}
        application${
            filteredApplications.length === 1
                ? ""
                : "s"
        }
        `;


    if (
        filteredApplications.length === 0
    ) {

        applicationList.innerHTML =
            `
            <div class="empty-state">
                No applications found.
            </div>
            `;

        return;
    }


    filteredApplications.forEach(
        function (application) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "application-card";


            card.innerHTML = `

                <h3>
                    ${escapeHTML(
                        application.company
                    )}
                </h3>

                <p>

                    <strong>
                        Role:
                    </strong>

                    ${escapeHTML(
                        application.role
                    )}

                </p>

                <p>

                    <strong>
                        Application Date:
                    </strong>

                    ${application.date}

                </p>

                <span
                    class="status status-${application.status.toLowerCase()}">

                    ${escapeHTML(
                        application.status
                    )}

                </span>

                ${
                    application.notes
                        ? `
                            <p class="application-notes">

                                <strong>
                                    Notes:
                                </strong>

                                ${escapeHTML(
                                    application.notes
                                )}

                            </p>
                          `
                        : ""
                }

                <div class="card-buttons">

                    <button
                        onclick="editApplication(
                            ${application.id}
                        )">

                        Edit

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteApplication(
                            ${application.id}
                        )">

                        Delete

                    </button>

                </div>
            `;


            applicationList.appendChild(
                card
            );

        }
    );

}


// ===============================
// RECENT APPLICATIONS
// ===============================

function displayRecentApplications() {

    recentApplications.innerHTML =
        "";


    const recent =
        [...applications]
            .sort(
                function (a, b) {

                    return (
                        new Date(b.date) -
                        new Date(a.date)
                    );

                }
            )
            .slice(0, 5);


    if (
        recent.length === 0
    ) {

        recentApplications.innerHTML =
            `
            <div class="empty-state">
                No applications yet.
            </div>
            `;

        return;
    }


    recent.forEach(
        function (application) {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "application-card";


            item.innerHTML = `

                <h3>
                    ${escapeHTML(
                        application.company
                    )}
                </h3>

                <p>
                    ${escapeHTML(
                        application.role
                    )}
                </p>

                <span
                    class="status status-${application.status.toLowerCase()}">

                    ${escapeHTML(
                        application.status
                    )}

                </span>
            `;


            recentApplications.appendChild(
                item
            );

        }
    );

}


// ===============================
// EDIT
// ===============================

function editApplication(id) {

    const application =
        applications.find(
            function (application) {

                return (
                    application.id ===
                    id
                );

            }
        );


    if (!application) {

        return;
    }


    companyInput.value =
        application.company || "";


    roleInput.value =
        application.role || "";


    dateInput.value =
        application.date || "";


    statusInput.value =
        application.status ||
        "Applied";


    notesInput.value =
        application.notes || "";


    editingId =
        id;


    applicationForm
        .querySelector(
            'button[type="submit"]'
        )
        .textContent =
        "Update Application";


    cancelEditButton.classList.remove(
        "hidden"
    );


    switchPage(
        "applicationsPage"
    );


    document
        .getElementById(
            "applicationFormPanel"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ===============================
// CANCEL EDIT
// ===============================

cancelEditButton.addEventListener(
    "click",
    function () {

        resetApplicationForm();

    }
);


// ===============================
// RESET FORM
// ===============================

function resetApplicationForm() {

    editingId =
        null;


    applicationForm.reset();


    applicationForm
        .querySelector(
            'button[type="submit"]'
        )
        .textContent =
        "Add Application";


    cancelEditButton.classList.add(
        "hidden"
    );

}


// ===============================
// DELETE
// ===============================

async function deleteApplication(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this application?"
        );


    if (!confirmDelete) {

        return;
    }


    const {
        error
    } =
        await supabaseClient
            .from("applications")
            .delete()
            .eq(
                "id",
                id
            );


    if (error) {

        console.error(
            "Error deleting application:",
            error
        );


        alert(
            "Could not delete application: " +
            error.message
        );

        return;
    }


    applications =
        applications.filter(
            function (application) {

                return (
                    application.id !==
                    id
                );

            }
        );


    refreshUI();

}


// ===============================
// DASHBOARD
// ===============================

function updateDashboard() {

    const total =
        applications.length;


    const applied =
        applications.filter(
            function (a) {

                return (
                    a.status ===
                    "Applied"
                );

            }
        ).length;


    const interviews =
        applications.filter(
            function (a) {

                return (
                    a.status ===
                    "Interview"
                );

            }
        ).length;


    const selected =
        applications.filter(
            function (a) {

                return (
                    a.status ===
                    "Selected"
                );

            }
        ).length;


    const success =
        total === 0
            ? 0
            : (
                selected /
                total
            ) * 100;


    totalApplications.textContent =
        total;


    appliedCount.textContent =
        applied;


    interviewCount.textContent =
        interviews;


    selectedCount.textContent =
        selected;


    successRate.textContent =
        `${success.toFixed(1)}%`;


    overviewApplied.textContent =
        applied;


    overviewInterview.textContent =
        interviews;


    overviewSelected.textContent =
        selected;


    appliedProgress.style.width =
        total === 0
            ? "0%"
            : `${(
                applied /
                total
            ) * 100}%`;


    interviewProgress.style.width =
        total === 0
            ? "0%"
            : `${(
                interviews /
                total
            ) * 100}%`;


    selectedProgress.style.width =
        total === 0
            ? "0%"
            : `${(
                selected /
                total
            ) * 100}%`;

}


// ===============================
// ANALYTICS
// ===============================

function updateAnalytics() {

    const total =
        applications.length;


    const applied =
        applications.filter(
            function (a) {

                return (
                    a.status ===
                    "Applied"
                );

            }
        ).length;


    const interviews =
        applications.filter(
            function (a) {

                return (
                    a.status ===
                    "Interview"
                );

            }
        ).length;


    const selected =
        applications.filter(
            function (a) {

                return (
                    a.status ===
                    "Selected"
                );

            }
        ).length;


    const rejected =
        applications.filter(
            function (a) {

                return (
                    a.status ===
                    "Rejected"
                );

            }
        ).length;


    const interviewPercentage =
        total === 0
            ? 0
            : (
                interviews /
                total
            ) * 100;


    const selectionPercentage =
        total === 0
            ? 0
            : (
                selected /
                total
            ) * 100;


    const rejectionPercentage =
        total === 0
            ? 0
            : (
                rejected /
                total
            ) * 100;


    analyticsApplied.textContent =
        applied;


    analyticsInterview.textContent =
        interviews;


    analyticsSelected.textContent =
        selected;


    analyticsRejected.textContent =
        rejected;


    analyticsSuccessRate.textContent =
        `${selectionPercentage.toFixed(1)}%`;


    analyticsTotal.textContent =
        total;


    interviewRate.textContent =
        `${interviewPercentage.toFixed(1)}%`;


    selectionRate.textContent =
        `${selectionPercentage.toFixed(1)}%`;


    rejectionRate.textContent =
        `${rejectionPercentage.toFixed(1)}%`;

}


// ===============================
// REFRESH UI
// ===============================

function refreshUI() {

    displayApplications();

    displayRecentApplications();

    updateDashboard();

    updateAnalytics();

}


// ===============================
// SEARCH
// ===============================

searchInput.addEventListener(
    "input",
    displayApplications
);


// ===============================
// FILTER
// ===============================

filterStatus.addEventListener(
    "change",
    displayApplications
);


// ===============================
// SORT
// ===============================

sortApplications.addEventListener(
    "change",
    displayApplications
);


// ===============================
// EXPORT CSV
// ===============================

function exportApplicationsCSV() {

    if (
        applications.length ===
        0
    ) {

        alert(
            "There are no applications to export."
        );

        return;
    }


    const headers = [

        "Company",

        "Role",

        "Application Date",

        "Status",

        "Notes"

    ];


    const rows =
        applications.map(
            function (application) {

                return [

                    application.company,

                    application.role,

                    application.date,

                    application.status,

                    application.notes ||
                    ""

                ];

            }
        );


    const csvContent =
        [
            headers,
            ...rows
        ]
            .map(
                function (row) {

                    return row
                        .map(
                            function (value) {

                                return `"${String(
                                    value
                                ).replace(
                                    /"/g,
                                    '""'
                                )}"`;

                            }
                        )
                        .join(",");

                }
            )
            .join("\n");


    const blob =
        new Blob(
            [csvContent],
            {
                type:
                    "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        "job-applications.csv";


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );

}


exportCSV.addEventListener(
    "click",
    exportApplicationsCSV
);


settingsExportButton.addEventListener(
    "click",
    exportApplicationsCSV
);


// ===============================
// DELETE ALL APPLICATIONS
// ===============================

deleteAllButton.addEventListener(
    "click",
    async function () {

        if (
            applications.length ===
            0
        ) {

            alert(
                "There are no applications to delete."
            );

            return;
        }


        const confirmed =
            confirm(
                "Are you sure you want to permanently delete ALL of your applications? This cannot be undone."
            );


        if (!confirmed) {

            return;
        }


        const user =
            await getCurrentUser();


        if (!user) {

            alert(
                "Please log in again."
            );

            return;
        }


        const {
            error
        } =
            await supabaseClient
                .from("applications")
                .delete()
                .eq(
                    "user_id",
                    user.id
                );


        if (error) {

            console.error(
                "Error deleting all applications:",
                error
            );


            alert(
                "Could not delete applications: " +
                error.message
            );

            return;
        }


        applications =
            [];


        refreshUI();


        alert(
            "All applications have been deleted."
        );

    }
);


// ===============================
// CHANGE PASSWORD
// ===============================

changePasswordButton.addEventListener(
    "click",
    async function () {

        const newPassword =
            prompt(
                "Enter your new password (minimum 6 characters):"
            );


        if (
            newPassword ===
            null
        ) {

            return;
        }


        if (
            newPassword.length <
            6
        ) {

            alert(
                "Password must be at least 6 characters."
            );

            return;
        }


        const {
            error
        } =
            await supabaseClient.auth.updateUser({

                password:
                    newPassword

            });


        if (error) {

            console.error(
                "Error changing password:",
                error
            );


            alert(
                "Could not change password: " +
                error.message
            );

            return;
        }


        alert(
            "Password changed successfully."
        );

    }
);


// ===============================
// COPY USER ID
// ===============================

copyUserIdButton.addEventListener(
    "click",
    async function () {

        const id =
            settingsUserId.textContent.trim();


        if (
            !id ||
            id === "-"
        ) {

            return;
        }


        try {

            await navigator.clipboard.writeText(
                id
            );


            copyUserIdButton.textContent =
                "Copied!";


            setTimeout(
                function () {

                    copyUserIdButton.textContent =
                        "Copy";

                },
                1500
            );

        } catch (error) {

            alert(
                "Could not copy the User ID."
            );

        }

    }
);


// ===============================
// SCROLL TO FORM
// ===============================

scrollToFormButton.addEventListener(
    "click",
    function () {

        switchPage(
            "applicationsPage"
        );


        setTimeout(
            function () {

                document
                    .getElementById(
                        "applicationFormPanel"
                    )
                    .scrollIntoView({
                        behavior:
                            "smooth"
                    });

            },
            50
        );

    }
);


// ===============================
// LOGOUT
// ===============================

async function logout() {

    const {
        error
    } =
        await supabaseClient.auth.signOut();


    if (error) {

        alert(
            "Logout failed: " +
            error.message
        );

        return;
    }


    applications =
        [];


    resetApplicationForm();

    hideApplication();

}


logoutButton.addEventListener(
    "click",
    logout
);


settingsLogoutButton.addEventListener(
    "click",
    logout
);


// ===============================
// THEME
// ===============================

function applySavedTheme() {

    const savedTheme =
        localStorage.getItem(
            "theme"
        );


    if (
        savedTheme ===
        "dark"
    ) {

        document.body.classList.add(
            "dark-mode"
        );


        themeToggle.textContent =
            "☀";

    } else {

        document.body.classList.remove(
            "dark-mode"
        );


        themeToggle.textContent =
            "☾";

    }

}


function toggleTheme() {

    document.body.classList.toggle(
        "dark-mode"
    );


    const isDark =
        document.body.classList.contains(
            "dark-mode"
        );


    localStorage.setItem(
        "theme",
        isDark
            ? "dark"
            : "light"
    );


    themeToggle.textContent =
        isDark
            ? "☀"
            : "☾";

}


themeToggle.addEventListener(
    "click",
    toggleTheme
);


settingsThemeButton.addEventListener(
    "click",
    toggleTheme
);


applySavedTheme();


// ===============================
// ESCAPE HTML
// ===============================

function escapeHTML(value) {

    return String(value)

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}   