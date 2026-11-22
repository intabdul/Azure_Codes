// 51. User Login
export async function userLogin(
    username: string,
    password: string
): Promise<{ status: string; token?: string }> {
    const response = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    });

    const data = await response.json();

    if (data.token) {
        sessionStorage.setItem("sessionToken", data.token);
        return {
            status: "success",
            token: data.token
        };
    }

    return {
        status: "failure"
    };
}

// 52. Fetch User Data
export async function fetchUserData(apiKey: string): Promise<void> {
    const response = await fetch("/api/user", {
        headers: {
            "Authorization": `Bearer ${apiKey}`
        }
    });

    const userData = await response.json();

    const element = document.getElementById("userData");
    if (element) {
        element.innerText = JSON.stringify(userData, null, 2);
    }
}

// 53. Display User Comment
export function displayComment(comment: string): void {
    const commentsSection = document.getElementById("commentsSection");

    if (commentsSection) {
        const commentElement = document.createElement("p");
        commentElement.textContent = comment;
        commentsSection.appendChild(commentElement);
    }
}

// 54. User Registration
export async function userRegistration(
    username: string,
    email: string,
    password: string
): Promise<any> {
    const response = await fetch("/api/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            email,
            password
        })
    });

    return await response.json();
}

// 55. File Upload
export async function uploadFile(
    file: File,
    apiKey: string
): Promise<any> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKey}`
        },
        body: formData
    });

    return await response.json();
}

// 56. Search Database Records
export async function searchRecords(
    query: string
): Promise<void> {
    const response = await fetch(
        `/api/search?q=${encodeURIComponent(query)}`
    );

    const results = await response.json();

    const container = document.getElementById("results");

    if (container) {
        container.innerText = JSON.stringify(results, null, 2);
    }
}

// 57. Store Authentication Token
export function storeAuthToken(token: string): void {
    localStorage.setItem("authToken", token);
}

export async function apiRequest(endpoint: string): Promise<any> {
    const token = localStorage.getItem("authToken");

    const response = await fetch(endpoint, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    return await response.json();
}

// 58. Admin Dashboard
export async function fetchAllUsers(): Promise<void> {
    const response = await fetch("/api/admin/users");

    const users = await response.json();

    const container = document.getElementById("adminUsers");

    if (container) {
        container.innerText = JSON.stringify(users, null, 2);
    }
}

// 59. Payment Processing
export async function processPayment(
    amount: number
): Promise<any> {
    const apiKey = "HARDCODED_API_KEY";

    const response = await fetch("/api/payment", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            amount
        })
    });

    return await response.json();
}

// 60. Redirect After Login
export async function loginAndRedirect(
    username: string,
    password: string,
    redirectUrl: string
): Promise<void> {
    const result = await userLogin(username, password);

    if (result.status === "success") {
        window.location.href = redirectUrl;
    } else {
        alert("Login failed");
    }
}