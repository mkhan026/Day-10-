

// PART 1: FUNCTIONS
function trackMetrics(trackingNum, price, tax) {
    const finalPrice = price + (price * tax);
    return `Tracking: ${trackingNum}, Final Price: ${finalPrice}`;
}
console.log(trackMetrics("PK12345", 1000, 0.18));

// 2. Arrow Function
const calculateStatus = (score) => {
    if(score >= 80) return "Excellent";
    if(score >= 50) return "Good";
    return "Needs Work";
};
console.log("Status:", calculateStatus(85));

// 3. Scope Test
const status = "Global Status";

function scopeValidation() {
    const status = "Local Status";
    console.log("Inside Function:", status);
}
scopeValidation();
console.log("Outside Function:", status);

// PART 2: LOOPS
const taskRegistryQueue = [
    { title: "Build Login Page", difficulty: 3, isValid: true },
    { title: "API Integration", difficulty: 5, isValid: true },
    { title: "Deploy to Server", difficulty: 4, isValid: false }
];

function processTasks(taskArray) {
    let totalDifficulty = 0;
    let validTasks = 0;

    for(const task of taskArray) {
        console.log(`Task: ${task.title}, Difficulty: ${task.difficulty}`);
        totalDifficulty += task.difficulty;
        if(task.isValid) validTasks++;
    }

    const avgDifficulty = totalDifficulty / taskArray.length;
    return `Summary: Avg Difficulty = ${avgDifficulty.toFixed(2)}, Valid Tasks = ${validTasks}`;
}

const finalReport = processTasks(taskRegistryQueue);
console.log(finalReport);






