const consecutiveInt = (x) => x + 1;
const even = (x) => x + 2;
const powerOfThree = (x) => x ** 3;
const square = (x) => x ** 2;

const sequenceGenerator = function (initial, fn) {
  let state = initial;

  return function () {
    const oldState = state;
    state = fn(state);
    return oldState;
  };
};

const sequence = sequenceGenerator(2, consecutiveInt);

console.log(sequence());
console.log(sequence());
console.log(sequence());
console.log(sequence());
console.log(sequence());
