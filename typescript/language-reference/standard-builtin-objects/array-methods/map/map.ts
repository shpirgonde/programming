import { numbers, users } from "../../../data/data.ts";

const mapped = numbers.map((x) => x * 2);
console.log('mapped: ', mapped)

const appraisedUsers = users.map(user => {
    if (user.name === 'Alice') {
        return {
            ...user,  // Copy all existing fields (id, name, role, isActive)
            salary: Math.round(user.salary * 1.10) // Override just the salary with the new amount
        }
    }
    return user;
});

console.log("--- Appraised Payroll ---");
console.log(appraisedUsers);

