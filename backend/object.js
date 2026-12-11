const user = { name: "Ada", role: "engineer", city: "London" };

console.log("Keys:   ", Object.keys(user));
console.log("Values: ", Object.values(user));
console.log("Entries:", Object.entries(user));

const { name, ...rest } = user; // destructuring + rest
console.log("name:", name, "| rest:", rest);

const updated = { ...user, role: "lead" }; // spread to copy + override
console.log("Updated:", updated);
