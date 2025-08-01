//Part 1: Fizz Buzz
function fizzBuzz() {
	let isDivisiable = false;
	for (let i = 1; i < 101; i++) {
		let s = ""
		if (i % 3 == 0) s += "Fizz "
		if (i % 5 == 0) s += "Buzz "
		
		if (s.length === 0) {
			console.log(i)
		} else {
			console.log(s)
		}

	}
}
console.log("Part 1")
fizzBuzz()



//Part 2: Primetime
function isPrime(i) {
	for (let j = i-1; j > 1; j--) {
		if (i % j === 0) {
			return false
		}
	}
	return true
}
function primeTime(x) {
	if (x < 1) return x
	for (let i = x + 1; true; i++) {
		if (isPrime(i)) return i
	}
}
console.log("\nPart 2")
console.log(primeTime(2477))



//Part 3: Feeling Loopy
let testString = `Index,Mass (kg),Spring 1 (m),Spring 2 (m)\n1,0.00,0.050,0.050\n2,0.49,0.066,0.066\n3,0.98,0.087,0.080\n4,1.47,0.116,0.108\n5,1.96,0.142,0.138\n6,2.45,0.166,0.158\n7,2.94,0.193,0.174\n8,3.43,0.204,0.192\n9,3.92,0.226,0.205\n10,4.41,0.238,0.232`
let rows = []
let row = []
let s = ""
for (const c of testString) {
	if (c == ',') {
		row.push(s)
		s = ""
	} else if (c == '\n') {
		row.push(s)
		rows.push(row)
		row = []
		s = ""
	} else {
		s += c
	}
}
row.push(s)
rows.push(row)

console.log("\nPart 3")
console.log(rows)
