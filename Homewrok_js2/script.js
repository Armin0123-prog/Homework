let input = prompt("Enter a year:");
let year = parseInt(input);

if (isNaN(year)) {
  console.log("Please enter a valid year (a whole number).");
  alert("Please enter a valid year (a whole number).");
} else {
  let remainder = (((year - 4) % 12) + 12) % 12;
  let sign;

  if (remainder === 0) {
    sign = "Rat";
  } else if (remainder === 1) {
    sign = "Ox";
  } else if (remainder === 2) {
    sign = "Tiger";
  } else if (remainder === 3) {
    sign = "Rabbit";
  } else if (remainder === 4) {
    sign = "Dragon";
  } else if (remainder === 5) {
    sign = "Snake";
  } else if (remainder === 6) {
    sign = "Horse";
  } else if (remainder === 7) {
    sign = "Goat";
  } else if (remainder === 8) {
    sign = "Monkey";
  } else if (remainder === 9) {
    sign = "Rooster";
  } else if (remainder === 10) {
    sign = "Dog";
  } else {
    sign = "Pig";
  }

  let message = "The Chinese Zodiac for " + year + " is the " + sign + ".";
  console.log(message);
  alert(message);
}