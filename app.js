// 11. User Login
async function userLogin(username, password) {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  const data = await response.json();
  if (data.token) {
    sessionStorage.setItem("sessionToken", data.token);
    return { status: "success", token: data.token };
  }
  return { status: "failure", message: "Invalid credentials" };
}

// 12. Fetch User Data
async function fetchUserData(apiKey) {
  const response = await fetch("/api/user", {
    headers: { "Authorization": `Bearer ${apiKey}` }
  });
  const data = await response.json();
  document.getElementById("userData").innerText = JSON.stringify(data, null, 2);
}

// 13. Display User Comment
function postComment() {
  const comment = document.getElementById("commentInput").value;
  const commentBox = document.createElement("p");
  commentBox.textContent = comment;
  document.getElementById("commentsSection").appendChild(commentBox);
}

// 14. User Registration
async function userRegister(username, email, password) {
  const response = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password })
  });
  return await response.json();
}

// 15. File Upload
async function uploadFile(file, apiKey) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/upload", {
    method: "POST",
    headers: { "Authorization": `Bearer ${apiKey}` },
    body: formData
  });
  return await response.json();
}

// 16. Search Records
async function searchRecords(query) {
  const response = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
  const results = await response.json();
  document.getElementById("results").innerText = JSON.stringify(results, null, 2);
}

// 17. Store Auth Token
function storeAuthToken(token) {
  localStorage.setItem("authToken", token);
}

async function apiRequest(endpoint) {
  const token = localStorage.getItem("authToken");
  const response = await fetch(endpoint, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  return await response.json();
}

// 18. Admin Dashboard
async function fetchAllUsers() {
  const response = await fetch("/api/admin/users");
  const users = await response.json();
  document.getElementById("adminUsers").innerText = JSON.stringify(users, null, 2);
}

// 19. Payment Processing
async function processPayment(amount) {
  const apiKey = "HARDCODED_API_KEY";
  const response = await fetch("/api/pay", {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({ amount })
  });
  return await response.json();
}

// 20. Redirect After Login
async function loginAndRedirect(username, password, redirectUrl) {
  const result = await userLogin(username, password);
  if (result.status === "success") {
    window.location.href = redirectUrl;
  } else {
    alert("Login failed");
  }
}
