import { users } from "../../../data/data.ts";

const appraisedUsers = [];

for (let i = 0; i < users.length; i++) {
    const item = users[i];
    if (item.name == "Alice") {
        appraisedUsers.push(
            {
                ...item,
                salary: Math.round(item.salary * 1.10)
            }
        )
    }
    else {
        appraisedUsers.push(item);
    }
}

console.log("--- Appraised Payroll ---");
console.log(appraisedUsers);