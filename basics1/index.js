const accountId = 144553
let accountEmail = "hitesh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // not allowed


accountEmail = "hc@hc.com"
accountPassword = "21212121"
accountCity = "Bengaluru"
amount=null;
console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/

// console.table is used for printing js objects in table fashion with index and corresponding values
console.table([accountId, accountEmail, accountPassword, accountCity, accountState,amount])