import { numbers, users } from '../../../data/data.ts';

const filtered = numbers.filter((num: number) => num >= 5);

console.log('filtered', filtered)


const isActiveUsers = users.filter(user => user.isActive == true);

console.log("isActiveUsers : ", isActiveUsers);