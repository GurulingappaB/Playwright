// Case 1: Creating an array using the Array constructor
let arr = new Array(10, 20, 30, 40);
console.log(arr.toString());

// Case 2: Creating an array using the Array literal syntax
let arr1 = [10, 20, 30, 40];
console.log(arr1.toString());   

//case 3: The length property returns the number of elements in an array.
let arr4 = [10, 20, 30, 40];
console.log(arr4.length); 

//case 4: The toString() method converts an array into a comma-separated string
let arr5 = [10, 20, 30, 40];
console.log(arr5.toString());

// case 5: The join() method joins all elements of an array into a string.
let arr6 = [10, 20, 30, 40];
console.log(arr6.join(" - "));  

// case 6: The push() method adds one or more elements to the end of an array and returns its new length
let arr7 = [10, 20];
arr7.push(30);
console.log(arr7);


// case 7: The pop() method removes and returns the last element of an array.
let arr8 = [10, 20, 30];
console.log(arr8.pop()); 
console.log(arr8);

//case 8: The unshift() method adds one or more elements to the beginning of an array.

let arr9 = [20, 30];
arr9.unshift(10);
console.log(arr9);

//case 9: The shift() method removes and returns the first element of an array.
let arr10 = [10, 20, 30];
console.log(arr10.shift());
console.log(arr10);

// case 10:The concat() method combines two or more arrays and returns a new array.
let arr11 = [10, 20];
let arr12 = [30, 40];
let arr13 = arr11.concat(arr12);
console.log(arr13); 

// case 11: The slice() method returns a shallow copy of a selected portion of an array without modifying the original array.
let arr14= [10, 20, 30, 40];
console.log(arr14.slice(1, 3));

//case 12: The splice() method adds, removes, or replaces elements in an array and modifies the original array.
let arr15 = [10, 20, 30];
arr15.splice(1, 1, 25);
console.log(arr15);

// case 13 :The flat() method creates a new array by flattening nested arrays to the specified depth. Its default depth is 1.
let arr16 = [1, [2, [3, 4]]];
console.log(arr16.flat(2));

// case 14: The flatMap() method maps each element and flattens the result by one level.
let arr17= [1, 2, 3];
console.log(arr17.flatMap(x => [x, x * 2]));

//case 15: The map() method creates a new array by applying a callback function to every element.
let arr18 = [1, 2, 3];
console.log(arr18.map(x => x * 2));

//case 16: The forEach() method executes a callback function for each array element. It does not return a new array.
let arr19 = [10, 20, 30];
arr19.forEach(x => console.log(x));

// case 17: The filter() method creates a new array containing elements that satisfy a specified condition.
let arr20 = [10, 15, 20, 25];
console.log(arr20.filter(x => x > 15));

// case 18: The includes() method checks whether an array contains a specified value and returns true or false.
let arr21 = [10, 20, 30];
console.log(arr21.includes(20));

// case 19: The find() method returns the first element that satisfies a condition. It returns undefined if no element matches.
let arr22 = [10, 20, 30, 40];
console.log(arr22.find(x => x > 20));

// case 20: The findIndex() method returns the index of the first element that satisfies a condition, or -1 if none matches.
let arr23 = [10, 20, 30, 40];
console.log(arr23.findIndex(x => x > 20));

// case 21: The some() method checks whether at least one array element satisfies a condition.
let arr24 = [10, 20, 30];
console.log(arr24.some(x => x > 25));

// case 22: The every() method checks whether all array elements satisfy a condition.
let arr25 = [10, 20, 30];
console.log(arr25.every(x => x > 5));

// case 22: The reduce() method processes array elements to produce a single accumulated result.
let arr26 = [10, 20, 30];
console.log(arr26.reduce((sum, x) => sum + x, 0));

// case 23: The fill() method replaces array elements with a specified value within a selected range. It modifies the original array.
let arr27 = [1, 2, 3, 4];
arr27.fill(0, 1, 3);
console.log(arr27);

//case 24:The sort() method sorts array elements in place. Use a comparison function to sort numbers numerically.
let arr28 = [30, 5, 20, 10];
arr.sort((a, b) => a - b);
console.log(arr28);

// case 25: The reverse() method reverses the order of elements in an array and modifies the original array.
let arr29 = [10, 20, 30];
arr29.reverse();
console.log(arr29);

// case 26: The values() method returns an iterator containing the array's element values.
let arr30 = ["HTML", "CSS", "JavaScript"];
console.log([...arr30.values()]);

/* case 27: The delete operator is a JavaScript operator, not an array method. It removes an 
object's property, but using it on an array element leaves a hole without changing the array's 
length. */
let arr31 = [10, 20, 30];
delete arr31[1];
console.log(arr31); 
console.log(arr31.length);