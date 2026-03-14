const { MongoClient } = require('mongodb');

// Pexels CDN images - STABLE and PERMANENT
const stableImages = [
  "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600"
];

async function quickFix() {
  const uri = "mongodb://localhost:27017";
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    const db = client.db("amazekart");
    const products = db.collection("products");
    
    // Update ALL products with stable images
    const result = await products.updateMany(
      {}, // empty filter = all documents
      { 
        $set: { 
          images: [stableImages[Math.floor(Math.random() * stableImages.length)]]
        } 
      }
    );
    
    console.log(`✅ Fixed ${result.modifiedCount} products with stable Pexels images`);
    console.log("🎉 All products now have working images!");
    
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await client.close();
  }
}

quickFix();