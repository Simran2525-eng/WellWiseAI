let currentWater = 0;
let dailyGoal = 2000;
let streak = parseInt(localStorage.getItem("streak")) || 0;

function goTo(page) { window.location.href = page; }

function setGoal() {
    const weight = document.getElementById("weightInput").value;
    const lifestyle = document.getElementById("lifestyle").value;

    if (!weight) {
        alert("Please enter your weight");
        return;
    }

    dailyGoal = weight * 33; // 33 ml per kg 

    if (lifestyle === "office") dailyGoal += 300;
    if (lifestyle === "outdoor") dailyGoal += 600;

    document.getElementById("goalAmount").textContent = (dailyGoal / 1000).toFixed(1);
    updateDisplay();
    aiCoach();
}

function addWater() {
    currentWater += 250;
    if (currentWater > dailyGoal) currentWater = dailyGoal;

    updateDisplay();
    aiCoach();

    if (currentWater >= dailyGoal) {
        streak++;
        localStorage.setItem("streak", streak);
        alert("🎉 AI says: Great job! You are well hydrated today!");
    }
}

function updateDisplay() {
    let percent = Math.round((currentWater / dailyGoal) * 100);
    document.getElementById("progressPercent").textContent = percent;
    document.getElementById("progressFill").style.width = percent + "%";
    document.getElementById("waterLevel").style.height = percent + "%";
    document.getElementById("streak").textContent = streak;
}

function aiCoach() {
    let percent = (currentWater / dailyGoal) * 100;
    let hour = new Date().getHours();
    let tip = "";

    if (percent < 25) {
        tip = "⚠️ AI Alert: You are dehydrated. Drink water now!";
    } else if (percent < 60) {
        tip = "💡 AI Tip: Drink a glass before meals for better digestion.";
    } else if (percent < 90) {
        tip = "👍 AI Says: You're doing well. Keep sipping regularly.";
    } else {
        tip = "🎉 AI Coach: Perfect hydration! Your body thanks you.";
    }

    if (hour >= 11 && hour <= 16) {
        tip += " 🌞 It's hot hours. AI recommends extra water.";
    }

    document.getElementById("aiTip").textContent = tip;
}

function resetDay() {
    currentWater = 0;
    updateDisplay();
    document.getElementById("aiTip").textContent = "New day started. AI is ready!";
}

function enableReminders() {
    if (Notification.permission === "granted") {
        startReminders();
    } else {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") startReminders();
        });
    }
}

function startReminders() {
    setInterval(() => {
        new Notification("💧 HydraTrack AI", {
            body: "AI Reminder: Time to drink water for better health!",
        });
    }, 7200000); // every 2 hrs
}