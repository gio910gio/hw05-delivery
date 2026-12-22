// delivery.js - works out the delivery fee for an order and says whether delivery is free
// Rules: delivery is free for members OR for orders of 50 GEL and more;
//        otherwise the fee is 3 GEL plus 0.5 GEL for every kilometre
// Run: node delivery.js <orderTotal> <distanceKm> <isMember>   e.g. node delivery.js 42 6 false

// data
const orderTotal = process.argv[2] === undefined ? 42 : Number(process.argv[2]);
const distanceKm = process.argv[3] === undefined ? 6 : Number(process.argv[3]);
const isMember = process.argv[4] === "true";

const baseFee = 3;
const pricePerKm = 0.5;
const freeFrom = 50;

// calculation
const normalFee = baseFee + pricePerKm * distanceKm;

// decision
let fee;
let reason;
if (isMember || orderTotal >= freeFrom) {
  fee = 0;
  reason = isMember ? "you are a member" : `the order is ${freeFrom} GEL or more`;
} else {
  fee = normalFee;
  reason = `${baseFee} GEL + ${pricePerKm} GEL x ${distanceKm} km`;
}
const total = orderTotal + fee;

// result
console.log(
  `Order ${orderTotal} GEL, ${distanceKm} km, member: ${isMember} -> delivery ${fee === 0 ? "FREE" : fee + " GEL"} (${reason}), total to pay: ${total} GEL`
);
