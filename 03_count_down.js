const makeCountdown = function (number) {
  let initial = number;

  return function () {
    return initial !== 0 ? initial-- : 0;
  };
};

const countDown = makeCountdown(5);

console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
console.log(countDown());
