const makeRangeValidator = function (x, y) {
  return function (number) {
    return number > x && number < y;
  };
};

const isWithInRange = makeRangeValidator(1, 10);

console.log(isWithInRange(2));
