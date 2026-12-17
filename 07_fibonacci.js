const fibonacciGenerator = function () {
  let previous = 0;
  let next = 1;

  return function () {
    const currentState = next + previous;
    next = previous;
    previous = currentState;
    return currentState;
  };
};

const fibonacci = fibonacciGenerator(1);

console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
