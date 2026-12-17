const boudedCounter = function (min, max) {
  return {
    decrement: function () {
      return max === min ? min : max--;
    },

    increment: function () {
      return min === max ? max : min++;
    },
  };
};

const count = boudedCounter(11, 15);
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
