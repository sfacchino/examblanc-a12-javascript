function isString(myString) {
  if (typeof myString === "string") {
    return true;
  }
  return false;
}

console.log(isString("Marc")); 
console.log(isString(2)); 