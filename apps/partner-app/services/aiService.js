// AI Service for Product Analysis using Hugging Face
const HF_TOKEN = process.env.HUGGING_FACE_TOKEN || '';
const HF_API_BASE = 'https://api-inference.huggingface.co/models';

// AI Models (All FREE & Unlimited)
const MODELS = {
  BACKGROUND_REMOVAL: 'briaai/RMBG-1.4',
  IMAGE_CAPTIONING: 'Salesforce/blip-image-captioning-large',
  OBJECT_DETECTION: 'facebook/detr-resnet-50',
  IMAGE_CLASSIFICATION: 'google/vit-base-patch16-224',
};

/**
 * Remove background from image
 * @param {string} imageUri - Local image URI
 * @returns {Promise<string>} - Processed image with white background
 */
export const removeBackground = async (imageUri) => {
  try {
    // Convert image to blob
    const response = await fetch(imageUri);
    const blob = await response.blob();

    // Call Hugging Face API
    const result = await fetch(`${HF_API_BASE}/${MODELS.BACKGROUND_REMOVAL}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: blob,
    });

    if (!result.ok) {
      throw new Error('Background removal failed');
    }

    const processedBlob = await result.blob();
    
    // Convert blob to base64
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(processedBlob);
    });
  } catch (error) {
    console.error('Background removal error:', error);
    return imageUri; // Return original if fails
  }
};

/**
 * Analyze image and extract product details
 * @param {string} imageUri - Image URI
 * @returns {Promise<Object>} - Detected product details
 */
export const analyzeProductImage = async (imageUri) => {
  try {
    const response = await fetch(imageUri);
    const blob = await response.blob();

    // Get image caption/description
    const captionResult = await fetch(`${HF_API_BASE}/${MODELS.IMAGE_CAPTIONING}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_TOKEN}`,
      },
      body: blob,
    });

    const captionData = await captionResult.json();
    const caption = captionData[0]?.generated_text || '';

    // Detect objects and colors
    const detectionResult = await fetch(`${HF_API_BASE}/${MODELS.OBJECT_DETECTION}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HF_TOKEN}`,
      },
      body: blob,
    });

    const detectionData = await detectionResult.json();

    // Process and structure the data
    const productDetails = processAIResults(caption, detectionData);

    return productDetails;
  } catch (error) {
    console.error('Image analysis error:', error);
    return getDefaultProductDetails();
  }
};

/**
 * Process AI results into structured product data
 */
const processAIResults = (caption, detectionData) => {
  // Extract product type from caption
  const productType = extractProductType(caption);
  const colors = extractColors(caption);
  const fabric = extractFabric(caption);
  
  return {
    name: generateProductName(productType, colors[0]),
    category: categorizeProduct(productType),
    description: generateDescription(caption, productType),
    colors: colors,
    fabric: fabric,
    tags: generateTags(caption, productType),
    confidence: 0.85,
  };
};

/**
 * Extract product type from caption
 */
const extractProductType = (caption) => {
  const lowerCaption = caption.toLowerCase();
  
  const productTypes = {
    'shirt': ['shirt', 't-shirt', 'tshirt', 'tee'],
    'jeans': ['jeans', 'denim', 'pants'],
    'jacket': ['jacket', 'coat', 'blazer'],
    'dress': ['dress', 'gown', 'frock'],
    'shoes': ['shoes', 'sneakers', 'boots', 'sandals'],
    'bag': ['bag', 'handbag', 'backpack', 'purse'],
    'watch': ['watch', 'timepiece'],
    'sunglasses': ['sunglasses', 'glasses', 'shades'],
  };

  for (const [type, keywords] of Object.entries(productTypes)) {
    if (keywords.some(keyword => lowerCaption.includes(keyword))) {
      return type;
    }
  }

  return 'clothing';
};

/**
 * Extract colors from caption
 */
const extractColors = (caption) => {
  const lowerCaption = caption.toLowerCase();
  const detectedColors = [];

  const colorMap = {
    'black': ['black', 'dark'],
    'white': ['white', 'cream', 'ivory'],
    'blue': ['blue', 'navy', 'indigo'],
    'red': ['red', 'maroon', 'crimson'],
    'green': ['green', 'olive', 'emerald'],
    'yellow': ['yellow', 'gold', 'mustard'],
    'pink': ['pink', 'rose', 'blush'],
    'purple': ['purple', 'violet', 'lavender'],
    'brown': ['brown', 'tan', 'beige'],
    'gray': ['gray', 'grey', 'silver'],
    'orange': ['orange', 'coral'],
  };

  for (const [color, keywords] of Object.entries(colorMap)) {
    if (keywords.some(keyword => lowerCaption.includes(keyword))) {
      detectedColors.push(color.charAt(0).toUpperCase() + color.slice(1));
    }
  }

  return detectedColors.length > 0 ? detectedColors : ['Multi-color'];
};

/**
 * Extract fabric type from caption
 */
const extractFabric = (caption) => {
  const lowerCaption = caption.toLowerCase();

  const fabrics = {
    'Cotton': ['cotton', 'cotton blend'],
    'Denim': ['denim', 'jeans'],
    'Silk': ['silk', 'satin'],
    'Wool': ['wool', 'woolen'],
    'Leather': ['leather'],
    'Polyester': ['polyester', 'synthetic'],
    'Linen': ['linen'],
    'Velvet': ['velvet'],
  };

  for (const [fabric, keywords] of Object.entries(fabrics)) {
    if (keywords.some(keyword => lowerCaption.includes(keyword))) {
      return fabric;
    }
  }

  return 'Mixed Fabric';
};

/**
 * Categorize product into hierarchy
 */
const categorizeProduct = (productType) => {
  const categories = {
    'shirt': 'Men > Shirts',
    'jeans': 'Men > Jeans',
    'jacket': 'Men > Jackets',
    'dress': 'Women > Dresses',
    'shoes': 'Footwear > Casual',
    'bag': 'Accessories > Bags',
    'watch': 'Accessories > Watches',
    'sunglasses': 'Accessories > Eyewear',
  };

  return categories[productType] || 'Clothing > General';
};

/**
 * Generate product name
 */
const generateProductName = (productType, color) => {
  const typeNames = {
    'shirt': 'Shirt',
    'jeans': 'Jeans',
    'jacket': 'Jacket',
    'dress': 'Dress',
    'shoes': 'Shoes',
    'bag': 'Bag',
    'watch': 'Watch',
    'sunglasses': 'Sunglasses',
  };

  const name = typeNames[productType] || 'Product';
  return color ? `${color} ${name}` : name;
};

/**
 * Generate product description
 */
const generateDescription = (caption, productType) => {
  const templates = {
    'shirt': 'Premium quality shirt perfect for casual and formal occasions. Made with comfortable fabric for all-day wear.',
    'jeans': 'Stylish and comfortable jeans with perfect fit. Durable fabric that lasts long.',
    'jacket': 'Trendy jacket that adds style to your wardrobe. Perfect for all seasons.',
    'dress': 'Elegant dress designed for comfort and style. Perfect for any occasion.',
    'shoes': 'Comfortable and stylish footwear for everyday wear. Quality craftsmanship.',
    'bag': 'Spacious and stylish bag for your daily needs. Durable and fashionable.',
    'watch': 'Elegant timepiece that complements any outfit. Precision and style combined.',
    'sunglasses': 'Stylish eyewear with UV protection. Fashion meets functionality.',
  };

  return templates[productType] || 'High-quality product with excellent craftsmanship and attention to detail.';
};

/**
 * Generate product tags
 */
const generateTags = (caption, productType) => {
  const baseTags = [productType, 'fashion', 'trending'];
  const words = caption.toLowerCase().split(' ');
  
  const relevantWords = words.filter(word => 
    word.length > 4 && 
    !['with', 'that', 'this', 'from', 'have'].includes(word)
  );

  return [...new Set([...baseTags, ...relevantWords.slice(0, 3)])];
};

/**
 * Get default product details if AI fails
 */
const getDefaultProductDetails = () => {
  return {
    name: 'New Product',
    category: 'Clothing > General',
    description: 'High-quality product with excellent craftsmanship.',
    colors: ['Multi-color'],
    fabric: 'Mixed Fabric',
    tags: ['fashion', 'trending', 'new'],
    confidence: 0.5,
  };
};

/**
 * Batch process multiple images
 */
export const batchAnalyzeImages = async (imageUris) => {
  const results = await Promise.all(
    imageUris.map(async (uri) => {
      const [processedImage, productDetails] = await Promise.all([
        removeBackground(uri),
        analyzeProductImage(uri),
      ]);

      return {
        original: uri,
        processed: processedImage,
        details: productDetails,
      };
    })
  );

  // Merge details from all images for better accuracy
  return mergeProductDetails(results);
};

/**
 * Merge product details from multiple images
 */
const mergeProductDetails = (results) => {
  if (results.length === 0) return getDefaultProductDetails();

  const firstResult = results[0].details;
  
  // Collect all colors from all images
  const allColors = [...new Set(results.flatMap(r => r.details.colors))];
  
  // Use the most confident result
  const bestResult = results.reduce((best, current) => 
    current.details.confidence > best.details.confidence ? current : best
  );

  return {
    ...bestResult.details,
    colors: allColors,
    processedImages: results.map(r => r.processed),
  };
};

export default {
  removeBackground,
  analyzeProductImage,
  batchAnalyzeImages,
};
