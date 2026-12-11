const jsonText = '{"items":[{"id":1,"qty":3},{"id":2,"qty":5}],"ok":true}';

const data = JSON.parse(jsonText); // text -> object
console.log("Parsed:", data);
console.log("First qty:", data.items[0].qty);

data.items.push({ id: 3, qty: 2 });
const back = JSON.stringify(data, null, 2); // object -> text
console.log("Stringified:\n" + back);
