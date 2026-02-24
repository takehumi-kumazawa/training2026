try {
  // Hoisting (巻き上げ)
  console.log(`value: ${value}`);
} catch (e) {
  console.log(`Error: ${e.message}`);
}

// 宣言 (初期化)
const value = "Hello, world!";
console.log(`value: ${value}`);

// 再宣言
// const value = "Bonjour le monde!";
// console.log(`value: ${value}`);

// 再代入
value = "こんにちは世界！";
console.log(`value: ${value}`);
