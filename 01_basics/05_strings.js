const name = "sriii"
const repoCount = 50

//console.log(name + repoCount + " Value");
console.log('Hello my name is  ${name} nad myrepo count is ${repoCount} ');

const gameName = new String('sriiiiiiii');
console.log(gameName[0]);
console.log(gameName.__proto___);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('s'));

const newString = gameName.substring(0, 4)
console.log(newString);

const anotherString = gameName.slice(-8, 4)
console.log(anotherString);

const newStringOne ="  sriiiiiii  "
console.log(newString);
console.log(newStringOne.trim());

const url = "https://sriiiii.com/srijiii%25patraaaa"

console.log(url.replace('%25', '06'))

console.log(url.includes('srijiii'))

console.log(gameName.split('-'))

