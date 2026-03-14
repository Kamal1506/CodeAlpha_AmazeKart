const { MongoClient } = require('mongodb');

// STABLE fallback images by category
const fallbackImages = {
  "Women Ethnic": "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Western Wear": "https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Men Clothing": "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Electronics": "https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Home": "https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Beauty": "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600"
};

async function fixImages() {
  const uri = "mongodb://localhost:27017";
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");
    
    const db = client.db("amazekart");
    const productsCollection = db.collection("products");
    
    // Get all products
    const products = await productsCollection.find({}).toArray();
    console.log(`📦 Found ${products.length} products to check`);
    
    let updatedCount = 0;
    
    for (const product of products) {
      const needsUpdate = !product.images || 
                         product.images.length === 0 || 
                         (product.images[0] && product.images[0].includes('source.unsplash.com'));
      
      if (needsUpdate) {
        const category = product.category || "Men Clothing";
        const fallbackImage = fallbackImages[category] || fallbackImages["Men Clothing"];
        
        await productsCollection.updateOne(
          { _id: product._id },
          { $set: { images: [fallbackImage] } }
        );
        updatedCount++;
        console.log(`✅ Updated product ${product.title} with category ${category}`);
      }
    }
    
    console.log(`\n✨ Fixed ${updatedCount} products with broken images`);
    
  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
  }
}

fixImages();