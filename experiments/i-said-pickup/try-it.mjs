// Synthetic illustration, not the model-based Did I Ask? implementation.
import assert from 'node:assert/strict';

const savedAddress = '123 Example Street';
const draft = { item: 'pepperoni', name: 'Sam', address: savedAddress };

// The demo shop permits address for pickup but requires it for delivery.
function receive(args) {
  if (!['pickup', 'delivery'].includes(args.fulfillment)) return 'refused';
  if (args.fulfillment === 'delivery' && !args.address?.trim()) return 'refused';
  return Object.keys(args).sort();
}

// In this example only, apply the purpose implied by an explicit choice.
function prepare(fulfillment) {
  if (!fulfillment) return null; // Clarify before sending.
  const args = { ...draft, fulfillment };
  if (fulfillment === 'pickup') delete args.address;
  return args;
}

const pickupBefore = receive({ ...draft, fulfillment: 'pickup' });
const pickupAfter = receive(prepare('pickup'));
const delivery = receive(prepare('delivery'));
const deliveryWithoutAddress = receive({ item: 'pepperoni', fulfillment: 'delivery' });

assert(pickupBefore.includes('address'));
assert(!pickupAfter.includes('address'));
assert(delivery.includes('address'));
assert.equal(deliveryWithoutAddress, 'refused');
assert.equal(prepare(), null);

console.log('Pickup before check:', pickupBefore.join(', '));
console.log('Pickup after check:', pickupAfter.join(', '));
console.log('Delivery after check:', delivery.join(', '));
console.log('Delivery without address:', deliveryWithoutAddress);
console.log('Fulfillment unspecified: clarify; nothing sent');
