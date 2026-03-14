const { MongoClient } = require("mongodb");
const fs = require("fs");

const url = "mongodb://localhost:27017";
const dbName = "amazekart_db";

async function seedProducts() {

  const client = new MongoClient(url);

  try {

    await client.connect();

    const db = client.db(dbName);

    const productsCollection = db.collection("products");

    const products = JSON.parse(
      fs.readFileSync("megaProducts.json")
    );

    await productsCollection.deleteMany({});

    await productsCollection.insertMany(products);

    console.log("1000 products inserted");

  } catch (err) {

    console.error(err);

  } finally {

    await client.close();

  }
}

seedProducts();