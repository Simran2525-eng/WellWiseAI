function login() {
    const u = document.getElementById("username").value;
    const p = document.getElementById("password").value;
    localStorage.setItem("loggedInUser", u);
    if (localStorage.getItem("userProfile")) window.location.href = "home.html";
    else window.location.href = "profile.html";
}

function signup() { login(); }
function logout() { localStorage.removeItem("loggedInUser"); window.location.href = "index.html"; }
function goTo(page) { window.location.href = page; }

function saveProfile() {
    const data = {
        weight: document.getElementById("weight").value,
        height: document.getElementById("height").value,
        condition: document.getElementById("condition").value,
        goal: document.getElementById("goal").value,
        dietPreference: document.getElementById("dietPreference").value
    };
    if (!data.weight || !data.height || !data.goal || !data.dietPreference) { alert("Fill all fields"); return; }
    localStorage.setItem("userProfile", JSON.stringify(data));
    window.location.href = "home.html";
}
function updateProfile() { saveProfile(); }

function loadHome() {
    const user = localStorage.getItem("loggedInUser");
    const profile = JSON.parse(localStorage.getItem("userProfile"));
    if (!user || !profile) { window.location.href = "index.html"; return; }

    document.getElementById("userName").innerText = user;
    document.getElementById("goalInfo").innerText = profile.goal;
    document.getElementById("weightInfo").innerText = profile.weight;
    document.getElementById("heightInfo").innerText = profile.height;
    document.getElementById("dietInfo").innerText = profile.dietPreference;

    const waterGoalMl = profile.weight * 35;
    document.getElementById("waterGoal").innerText = waterGoalMl;

    if (!localStorage.getItem("waterCount")) localStorage.setItem("waterCount", 0);
    document.getElementById("waterCount").innerText = localStorage.getItem("waterCount") + " ml";
}

function addWater() {
    let count = parseInt(localStorage.getItem("waterCount") || 0);
    count += 250;
    localStorage.setItem("waterCount", count);
    document.getElementById("waterCount").innerText = count + " ml";

    const profile = JSON.parse(localStorage.getItem("userProfile"));
    const goal = profile.weight * 35;
    if (count >= goal) alert("🎉 You reached your daily water goal of " + goal + " ml!");
}

function removeWater() {
    let count = parseInt(localStorage.getItem("waterCount") || 0);
    count -= 250;
    if (count < 0) count = 0;
    localStorage.setItem("waterCount", count);
    document.getElementById("waterCount").innerText = count + " ml";
}


function sendMessage() {
    const inputEl = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");
    const msg = inputEl.value.trim().toLowerCase();
    if (!msg) return;

    chatBox.innerHTML += `<p><b>You:</b> ${inputEl.value}</p>`;
    const profile = JSON.parse(localStorage.getItem("userProfile"));
    const goal = profile.goal.toLowerCase();
    const diet = profile.dietPreference.toLowerCase();

    let reply = "";

    if (msg.includes("breakfast")) {
        if (goal.includes("weight loss")) reply ="veg"?"Oatmeal, fruits, milk":"Oatmeal, eggs, fruits";
        else if (goal.includes("weight gain")) reply = "veg"?"Peanut butter toast, smoothie, nuts":"Eggs, peanut butter toast, smoothie";
        else if (goal.includes("height")) reply = "veg"?"Milk, nuts, smoothie":"Milk, eggs, nuts";
        else reply = "veg"?"Balanced breakfast: oats, fruits, milk":"Balanced breakfast: eggs, fruits, oats";
    } 
    else if (msg.includes("lunch")) {
        if (goal.includes("weight loss")) reply ="veg"?"Salad, dal, brown rice":"Grilled chicken, salad, brown rice";
        else if (goal.includes("weight gain")) reply ="veg"?"Rice, paneer, veggies":"Rice, chicken, paneer, veggies";
        else if (goal.includes("height")) reply = "veg"?"Protein-rich: dal, veggies, rice":"Protein-rich: chicken, veggies, rice";
        else reply = "veg"?"Balanced lunch: rice, dal, veggies":"Balanced lunch: rice, chicken, veggies";
    } 
    else if (msg.includes("snacks")) {
        if (goal.includes("weight loss")) reply = "veg"?"Fruits, nuts, yogurt":"Boiled eggs, nuts, fruits";
        else if (goal.includes("weight gain")) reply = "veg"?"Peanut butter sandwich, nuts":"Egg sandwich, nuts";
        else reply = "veg"?"Healthy snacks: fruits, nuts, smoothies":"Healthy snacks: eggs, fruits, nuts, protein shakes";
    } 
    else if (msg.includes("dinner")) {
        if (goal.includes("weight loss")) reply = "veg"?"Soup, salad, dal":"Grilled chicken, soup, salad";
        else if (goal.includes("weight gain")) reply ="veg"?"Rice, dal, paneer, veggies":"Rice, chicken, dal, veggies";
        else if (goal.includes("height")) reply = "veg"?"Protein-rich dinner: dal, veggies, rice":"Protein-rich dinner: chicken, veggies, rice";
        else reply = "veg"?"Dinner: light and balanced":"Dinner: protein and veggies";
    } 
    else if (msg.includes("drink") || msg.includes("health drink")) {
        if (goal.includes("weight loss")) reply ="veg"?"Green tea, protein shakes":"Green tea, protein shakes, milk shakes";
        else if (goal.includes("weight gain")) reply = "veg"?"Milkshakes, banana smoothie":"Milkshakes, protein shakes, egg shakes";
        else if (goal.includes("height")) reply = "veg"?"Milk, smoothies, protein shakes":"Milk, eggs, smoothies, protein shakes";
        else reply = "veg"?"Water, milk, smoothies":"Water, milk, protein shakes";
    } 
    else if (msg.includes("exercise") || msg.includes("workout")) {
        if (goal.includes("weight loss")) reply = "Try cardio, HIIT, bodyweight exercises daily";
        else if (goal.includes("weight gain")) reply = "Strength training and weight lifting";
        else if (goal.includes("height")) reply = "Stretching, hanging, swimming exercises";
        else reply = "Regular exercise keeps you fit";
    } 
    else if (msg.includes("yoga")) {
        if (goal.includes("weight loss")) reply = "Surya Namaskar, Vrikshasana, warrior poses";
        else if (goal.includes("weight gain")) reply = "Yoga helps flexibility and digestion";
        else if (goal.includes("height")) reply = "Tadasana, Bhujangasana, stretching for posture";
        else reply = "Yoga improves flexibility, strength, and wellbeing";
    } 
    else if (msg.includes("water")) reply = "Drink at least 35 ml per kg of your body weight daily";
    else if (msg.includes("sleep")) reply = "Aim for 7-8 hours of sleep every night";
    else reply = "I can give tips on meals, exercise, yoga, water, or sleep";

    chatBox.innerHTML += `<p><b>AI:</b> ${reply}</p>`;
    chatBox.scrollTop = chatBox.scrollHeight;
    inputEl.value = "";
}