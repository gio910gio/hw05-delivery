# დავალება 5

Delivery fee calculator.

**Rules:** free for members or for orders of 50 GEL and more; otherwise 3 GEL + 0.5 GEL per km.

Run: `node delivery.js <orderTotal> <distanceKm> <isMember>`

## Test cases

| Case | Data | Expected (by hand) | Program printed |
|---|---|---|---|
| Member | order 42 GEL, 6 km, member true | FREE (member) | Order 42 GEL, 6 km, member: true -> delivery FREE (you are a member), total to pay: 42 GEL |
| Big order | order 60 GEL, 10 km, member false | FREE (50 GEL or more) | Order 60 GEL, 10 km, member: false -> delivery FREE (the order is 50 GEL or more), total to pay: 60 GEL |
| Small order, far away | order 20 GEL, 12 km, member false | 3 + 0.5 x 12 = 9 GEL | Order 20 GEL, 12 km, member: false -> delivery 9 GEL (3 GEL + 0.5 GEL x 12 km), total to pay: 29 GEL |

## Terminal output

```
$ node delivery.js 42 6 true
Order 42 GEL, 6 km, member: true -> delivery FREE (you are a member), total to pay: 42 GEL
$ node delivery.js 60 10 false
Order 60 GEL, 10 km, member: false -> delivery FREE (the order is 50 GEL or more), total to pay: 60 GEL
$ node delivery.js 20 12 false
Order 20 GEL, 12 km, member: false -> delivery 9 GEL (3 GEL + 0.5 GEL x 12 km), total to pay: 29 GEL
```

## An error I ran into

**SyntaxError** — in the browser Console I typed text without quotes:

```
hello, I am Gio
Uncaught SyntaxError: Unexpected identifier 'am'
```

JavaScript read the words as code (variable names) and did not understand `am`.
**Fix:** text must be inside quotes — `"hello, I am Gio"` works.
