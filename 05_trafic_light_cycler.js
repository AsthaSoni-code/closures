const cycler = function (array) {
  let i = 0;

  return function () {
    i = i % array.length;
    const light = array[i];
    i++;
    return light;
  };
};

const traficLight = cycler(["red", "yellow", "green"]);

console.log(traficLight());
console.log(traficLight());
console.log(traficLight());
console.log(traficLight());
console.log(traficLight());
