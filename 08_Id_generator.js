const makeIdGenerator = function () {
  let x = 1;
  return function () {
    return x++;
  };
};

const first = makeIdGenerator();
const second = makeIdGenerator();

console.log(first());
console.log(first());
console.log(second());
console.log(first());
console.log(second());
console.log(second());
