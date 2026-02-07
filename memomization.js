function createAccount(initiateBalance) {
   let balance = initiateBalance;

   return {
    depsoit(amount) {
      balance += amount; 
      return balance;
    },

    withdraw(amount) {
      
    }
   }
}


function Memomization(fn) {
  const cache = {};
  return function (x) {
    if (cache[x]) return cache[x];
    const result = fn(x);
    cache[x] = result;
    return result;
  };
}

const calculate = (n) => {
  return n * n;
};

const addValue = Memomization(calculate)
console.log(addValue(5))
console.log(addValue(5))