const _ = require("lodash");

const fruits = [
  { name: "apple", type: "pome", price: 30 },
  { name: "pear", type: "pome", price: 40 },
  { name: "cherry", type: "stone", price: 90 },
  { name: "peach", type: "stone", price: 60 },
  { name: "kiwi", type: "berry", price: 50 },
];

// console.log("Grouped by type:", _.groupBy(fruits, "type"));
// console.log(
//   "Cheapest first: ",
//   _.sortBy(fruits, "price").map((f) => f.name),
// );
// console.log("Total price:    ", _.sumBy(fruits, "price"));
// console.log("Names in pairs: ", _.chunk(_.map(fruits, "name"), 2));

const products = [
  {
    id: 101,
    name: "Laptop",
    category: "Electronics",
    price: 55000,
    stock: 12,
    rating: 4.5,
  },
  {
    id: 102,
    name: "Mobile",
    category: "Electronics",
    price: 25000,
    stock: 25,
    rating: 4.2,
  },
  {
    id: 103,
    name: "Keyboard",
    category: "Accessories",
    price: 1500,
    stock: 40,
    rating: 4.0,
  },
  {
    id: 104,
    name: "Mouse",
    category: "Accessories",
    price: 800,
    stock: 60,
    rating: 3.8,
  },
  {
    id: 105,
    name: "Monitor",
    category: "Electronics",
    price: 12000,
    stock: 8,
    rating: 4.6,
  },
  {
    id: 106,
    name: "Headphones",
    category: "Accessories",
    price: 3000,
    stock: 15,
    rating: 4.3,
  },
  {
    id: 107,
    name: "Tablet",
    category: "Electronics",
    price: 18000,
    stock: 10,
    rating: 4.1,
  },
  {
    id: 108,
    name: "USB Cable",
    category: "Accessories",
    price: 300,
    stock: 100,
    rating: 3.5,
  },
  {
    id: 109,
    name: "Smart Watch",
    category: "Wearables",
    price: 7000,
    stock: 20,
    rating: 4.4,
  },
  {
    id: 110,
    name: "Fitness Band",
    category: "Wearables",
    price: 2500,
    stock: 35,
    rating: 4.0,
  },
];

console.log("group products by category", _.groupBy(products, "category"));

console.log("extract all product names", _.map(products, "name"));

console.log("sort products by price", _.sortBy(products, "price"));

console.log("calclate total price", _.sumBy(products, "price"));

console.log(
  "find product",
  _.filter(products, (product) => product.stock > 20),
);

console.log("avg product price", _.meanBy(products, "price"));

console.log(
  "count the no.of products in each category",
  _.countBy(products, "category"),
);

console.log(
  "sort products rating in descnding order",
  _.orderBy(products, ["rating"], ["desc"]),
);

console.log("remove duplicate products", _.uniqBy(products, "category"));

console.log(
  "divide all product names into groups of 3",
  _.chunk(_.map(products, "name"), 3),
);

console.log(
  "electronic products",
  _.filter(products, (p) => p.category === "Electronics" && p.price > 15000),
);
