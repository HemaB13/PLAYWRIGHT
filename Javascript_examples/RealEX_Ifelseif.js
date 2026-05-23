let isLoggedIn = true;
let userRole = "editor";
if (isLoggedIn) {
    if (userRole === "admin") {
        console.log("Welcome, Admin can do all the things!");
    } else if (userRole === "editor") {
        console.log("Welcome, Editor- Edit access granted!");
    } else if (userRole === "viewer") {
        console.log("Welcome, Viewer- Read access granted!");
    } else {
        console.log("Welcome, Guest User!");
    }
} else {
    console.log("Please log in to access the site.");
}

// If let isLoggedIn is false then the output will be "Please log in to access the site." regardless of the userRole value.