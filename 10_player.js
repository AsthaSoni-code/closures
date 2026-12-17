const movePlayer = function () {
  let x = 0;
  let y = 0;

  return {
    moveDown: function () {
      y--;
    },
    moveUp: function () {
      y++;
    },

    moveLeft: function () {
      x++;
    },
    moveRight: function () {
      x--;
    },
    getPosition: function () {
      return { x: x, y: y };
    },
  };
};

const player = movePlayer();

console.log(player.moveDown());
console.log(player.moveLeft());
console.log(player.moveRight());
console.log(player.moveUp());
console.log(player.getPosition());
