const makeAccount = function () {
  let balance = 0;

  return {
    deposit: function (amount) {
      balance += amount;
    },
    withdraw: function (amount) {
      balance = balance > amount ? balance - amount : balance;
    },
    getBalance: function () {
      return balance;
    },
  };
};

const account = makeAccount();

account.deposit(2000);
account.deposit(2000);
account.withdraw(2000);
account.withdraw(2500);
console.log(account.getBalance());
