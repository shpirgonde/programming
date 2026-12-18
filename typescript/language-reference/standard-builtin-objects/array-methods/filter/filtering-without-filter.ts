import { numbers, users } from '../../../data/data.ts';

const isActiveUsers = [];

for (let i = 0; i < users.length; i++) {
    const item = users[i];
    if (item.isActive === true) {
        isActiveUsers.push(item);
    }
}

console.log("Active Users", isActiveUsers);

