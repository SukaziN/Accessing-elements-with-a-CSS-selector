let title = document.querySelector(".title");
console.log(title); //outputs the first occurrence of the class of title
//console.log(title[2]); //outputs undefined
//console.log(title.item(2)); //returns an error

//10.6 Using querySelectorAll()
let selector = document.querySelectorAll(".title");
console.log(selector);
console.log(selector[0]); //now this outputs the first element with the class of title
console.log(selector.item(1));
console.log(selector[2]);
console.log(selector.item(3)); //this outputs the fourth element with the class of title
//the individual selection using the indexOf works with querySelectorAll because it returns an array of all the elements with that class, unlike querySelector
