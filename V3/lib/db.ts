import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";

if (!MONGODB_URI) {
  throw new Error("Please add your MongoDB URI to .env.local");
}

let isConnected = false;

export const connectToDB = async () => {
  if (isConnected) {
    console.log("Using existing MongoDB connection ✅");
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: "pixie-talk",
    });

    isConnected = true;
    console.log("Connected to MongoDB Atlas ✅");
  } catch (error) {
    console.error("MongoDB connection failed ❌", error);
    throw new Error("MongoDB connection failed");
  }
};

// new navbar
// import mongoose from "mongoose";

// const MONGODB_URI = process.env.MONGODB_URI || "";

// if (!MONGODB_URI) {
//   throw new Error("Please add your MongoDB URI to .env.local");
// }

// let isConnected = false;

// export const connectToDB = async () => {
//   if (isConnected) {
//     console.log("Using existing MongoDB connection ✅");
//     return;
//   }

//   try {
//     const connection = await mongoose.connect(MONGODB_URI, {
//       dbName: "pixie-talk",
//     });

//     isConnected = true;
//     console.log("Connected to MongoDB Atlas ✅");
    
//     // Ensure db exists before passing to createIndexes
//     if (!connection.connection.db) {
//       throw new Error("MongoDB database instance not available");
//     }
    
//     await createIndexes(connection.connection.db);
//   } catch (error) {
//     console.error("MongoDB connection failed ❌", error);
//     throw new Error("MongoDB connection failed");
//   }
// };

// async function createIndexes(db: mongoose.mongo.Db) {
//   try {
//     // Create index for faster video queries by user
//     await db.collection("users").createIndex(
//       { "videos.createdAt": -1 },
//       { background: true }
//     );
    
//     // Create text index for video prompts search
//     await db.collection("users").createIndex(
//       { "videos.textPrompt": "text" },
//       { background: true }
//     );
    
//     console.log("Database indexes created/verified ✅");
//   } catch (error) {
//     console.error("Index creation failed:", error);
//   }
// }
