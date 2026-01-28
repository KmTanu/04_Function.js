// swap two numbers without using third variable

function swap(a, b) {
  a = a + b;
  b = a - b;
  a = a - b;

  console.log("After sweeping");

  console.log("a=", a);
  console.log("b=", b);

} swap(3, 4);
