const data = [
  { name: "vishal", age: 15, role: "admin" },
  { name: "vishal", age: 20, role: "user" },
  { name: "amit",   age: 25, role: "user" },
  { name: "vishal", age: 22, role: "admin" },
  { name: "devesh", age: 23, role: "user" },
];

const groupMethod = function (key, callback) {
  return this.reduce((acc, item) => {
    if (callback && !callback(item)) {
      return acc;
    }
    const groupValue = String(item[key]);
    if (!acc[groupValue]) acc[groupValue] = [];
    acc[groupValue].push(item);
    return acc;
  }, {});
};

Array.prototype.group = groupMethod;

console.log(data.group("role", (item) => {
    return item.age > 20;
}));
