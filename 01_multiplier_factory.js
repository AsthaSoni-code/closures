const makeMultiplier = function (num1) {
  return function (num2) {
    return num2 * num1;
  };
};

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
