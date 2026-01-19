import { Asset } from "expo-asset";
import * as FileSystem from "expo-file-system/legacy";
import { ID } from "react-native-appwrite";
import { appwriteConfig, databases, storage } from "./appwrite";
import dummyData from "./mydata";

interface Category {
  name: string;
  description: string;
}

interface Customization {
  name: string;
  price: number;
  type: "addons" | "extra" | "size" | string; // extend as needed
}

interface MenuItem {
  name: string;
  description: string;
  image_url: any;
  price: number;
  rating: number;
  calories: number;
  protein: number;
  category_name: string;
  customizations: string[]; // list of customization names
}

interface DummyData {
  categories: Category[];
  customizations: Customization[];
  menu: MenuItem[];
}

// ensure dummyData has correct shape
const data = dummyData as DummyData;

async function clearAll(collectionId: string): Promise<void> {
  const list = await databases.listDocuments(
    appwriteConfig.databaseId,
    collectionId,
  );

  await Promise.all(
    list.documents.map((doc) =>
      databases.deleteDocument(
        appwriteConfig.databaseId,
        collectionId,
        doc.$id,
      ),
    ),
  );
}

async function clearStorage(): Promise<void> {
  const list = await storage.listFiles(appwriteConfig.assetsBucketId);

  await Promise.all(
    list.files.map((file) =>
      storage.deleteFile(appwriteConfig.assetsBucketId, file.$id),
    ),
  );
}

async function uploadLocalAsset(assetSource: any, fileName: string) {
  try {
    // 1. Load the asset from the bundle
    const asset = Asset.fromModule(assetSource);

    // 2. Ensure it's downloaded/accessible in the cache
    await asset.downloadAsync();

    if (!asset.localUri) {
      throw new Error("Failed to resolve local asset URI");
    }

    // 3. Get file info
    const fileInfo = await FileSystem.getInfoAsync(asset.localUri);

    if (!fileInfo.exists) {
      throw new Error("File does not exist at path: " + asset.localUri);
    }

    // 4. Create File Object for Appwrite
    const fileObj = {
      name: `${fileName}.jpg`, // We generate a clean name based on the item
      type: "image/jpeg",
      size: fileInfo.size,
      uri: asset.localUri,
    };

    // 5. Upload
    const file = await storage.createFile(
      appwriteConfig.assetsBucketId,
      ID.unique(),
      fileObj,
    );

    return storage.getFileViewURL(appwriteConfig.assetsBucketId, file.$id);
  } catch (error) {
    console.error("Error uploading asset:", fileName, error);
    throw error;
  }
}

async function seed(): Promise<void> {
  console.log("🌱 Starting Seed...");
  // 1. Clear all
  await clearAll(appwriteConfig.categoriesCollectionId);
  await clearAll(appwriteConfig.customizationCollectionId);
  await clearAll(appwriteConfig.menuCollectionId);
  await clearAll(appwriteConfig.menuCustomizationCollectionId);
  await clearStorage();

  // 2. Create Categories
  const categoryMap: Record<string, string> = {};
  for (const cat of data.categories) {
    const doc = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.categoriesCollectionId,
      ID.unique(),
      cat,
    );
    categoryMap[cat.name] = doc.$id;
  }

  // 3. Create Customizations
  const customizationMap: Record<string, string> = {};
  for (const cus of data.customizations) {
    const doc = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.customizationCollectionId,
      ID.unique(),
      {
        name: cus.name,
        price: cus.price,
        type: cus.type,
      },
    );
    customizationMap[cus.name] = doc.$id;
  }

  // 4. Create Menu Items
  const menuMap: Record<string, string> = {};
  for (const item of data.menu) {
    const uploadedImage = await uploadLocalAsset(item.image_url, item.name);

    const doc = await databases.createDocument(
      appwriteConfig.databaseId,
      appwriteConfig.menuCollectionId,
      ID.unique(),
      {
        name: item.name,
        description: item.description,
        image_url: uploadedImage,
        price: item.price,
        rating: item.rating,
        calories: item.calories,
        protein: item.protein,
        categories: categoryMap[item.category_name],
      },
    );

    menuMap[item.name] = doc.$id;

    // 5. Create menu_customizations
    for (const cusName of item.customizations) {
      await databases.createDocument(
        appwriteConfig.databaseId,
        appwriteConfig.menuCustomizationCollectionId,
        ID.unique(),
        {
          menu: doc.$id,
          customization: customizationMap[cusName],
        },
      );
    }
  }

  console.log("✅ Seeding complete.");
}

export default seed;
