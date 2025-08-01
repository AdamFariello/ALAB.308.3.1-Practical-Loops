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
//fizzBuzz()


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
console.log(primeTime(2477))
