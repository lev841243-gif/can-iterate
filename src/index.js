import canIterate from './js/canIterate.js';

for (const value of [new Map(), new Set(), null, 10, 'Netology']) {
  console.log(value, canIterate(value));
}
