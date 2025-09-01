// ==========================
// PetiteFit Application Example - Full Inventory
// ==========================

// Skill: Values, Data Types, and Operations + readline-sync
const readline = require("readline-sync");

// Ask user for their name, size, and budget
let userName = readline.question("Enter your name: "); 
let petiteSize = parseInt(readline.question("Enter your petite size (0,2,4,6,8,10,12): ")); 
let maxBudget = parseInt(readline.question("Choose your maximum budget (10,20,30,...,100): ")); 

console.log(`\nHello, ${userName}!\nYour size: ${petiteSize}\nMax Budget Option: $${maxBudget}\n`);

// ==========================
// Skill: Stringing Characters Together
let greeting = "Welcome to PetiteFit, " + userName + "!";
let message = `${greeting}\n\tExplore our curated petite-friendly collection within your budget of $${maxBudget}.`;
console.log(message);

// ==========================
// Skill: Creating and Using Objects (OOP)
class ClothingItem {
    constructor(name, size, price, brand) {
        this.name = name;
        this.size = size;
        this.price = price;
        this.brand = brand;
    }

    displayInfo() {
        console.log(`\nItem: ${this.name}\n\tSize: ${this.size}\n\tPrice: $${this.price}\n\tBrand: ${this.brand}\n`);
    }
}

// Full inventory for all sizes and multiple budgets
let inventory = [
    new ClothingItem("Petite Dress", 0, 10, "FashionCo"),
    new ClothingItem("Petite Dress", 2, 20, "FashionCo"),
    new ClothingItem("Petite Dress", 4, 30, "FashionCo"),
    new ClothingItem("Petite Dress", 6, 40, "FashionCo"),
    new ClothingItem("Petite Dress", 8, 50, "FashionCo"),
    new ClothingItem("Petite Dress", 10, 60, "FashionCo"),
    new ClothingItem("Petite Dress", 12, 70, "FashionCo"),

    new ClothingItem("Petite Jeans", 0, 15, "JeanBrand"),
    new ClothingItem("Petite Jeans", 2, 25, "JeanBrand"),
    new ClothingItem("Petite Jeans", 4, 35, "JeanBrand"),
    new ClothingItem("Petite Jeans", 6, 45, "JeanBrand"),
    new ClothingItem("Petite Jeans", 8, 55, "JeanBrand"),
    new ClothingItem("Petite Jeans", 10, 65, "JeanBrand"),
    new ClothingItem("Petite Jeans", 12, 75, "JeanBrand"),

    new ClothingItem("Petite Jacket", 0, 20, "JacketCorp"),
    new ClothingItem("Petite Jacket", 2, 30, "JacketCorp"),
    new ClothingItem("Petite Jacket", 4, 40, "JacketCorp"),
    new ClothingItem("Petite Jacket", 6, 50, "JacketCorp"),
    new ClothingItem("Petite Jacket", 8, 60, "JacketCorp"),
    new ClothingItem("Petite Jacket", 10, 70, "JacketCorp"),
    new ClothingItem("Petite Jacket", 12, 80, "JacketCorp"),

    new ClothingItem("Petite Skirt", 0, 10, "SkirtStudio"),
    new ClothingItem("Petite Skirt", 2, 20, "SkirtStudio"),
    new ClothingItem("Petite Skirt", 4, 30, "SkirtStudio"),
    new ClothingItem("Petite Skirt", 6, 40, "SkirtStudio"),
    new ClothingItem("Petite Skirt", 8, 50, "SkirtStudio"),
    new ClothingItem("Petite Skirt", 10, 60, "SkirtStudio"),
    new ClothingItem("Petite Skirt", 12, 70, "SkirtStudio")
];

// ==========================
// Skill: Building Arrays
let budgetRanges = {
    10: [0, 10],
    20: [10, 20],
    30: [20, 30],
    40: [30, 40],
    50: [40, 50],
    60: [50, 60],
    70: [60, 70],
    80: [70, 80],
    90: [80, 90],
    100: [90, 100]
};

// ==========================
// Skill: Using Arrays
let minBudget = budgetRanges[maxBudget][0];
let maxBudgetValue = budgetRanges[maxBudget][1];

// Filter inventory for matching size and budget
let matchingItems = inventory.filter(
    item => item.size === petiteSize && item.price <= maxBudget
);


// ==========================
// Skill: Control Structures and Logic
if (matchingItems.length > 0) {
    console.log("\nMatching items for you:");
    matchingItems.forEach(item => item.displayInfo());
} else {
    console.log("\nNo items match your size and budget. Try adjusting your size or budget.\n");
}
