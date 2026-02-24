// ブロックスコープ
{
  const value = "Hello, world!";
}
console.log(`value: ${value}`);

function hello () {
  console.log(`value: ${value}`);
}
hello();
