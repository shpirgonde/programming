import { users } from '../../data/data.ts';


let str ="ali";

const result = users.filter((user) => user.name.trim().toLowerCase().startsWith(str));

console.log("result",result[0]?.name);