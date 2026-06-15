import { MongoClient, ServerApiVersion } from 'mongodb'
import dns from 'dns'

// Fixes the querySrv ECONNREFUSED error by forcing global DNS
dns.setServers(['8.8.8.8', '1.1.1.1'])

const connectDB = async () => {
  // Pulls the URI safely from your .env file
  const uri = process.env.MONGO_URI

  if (!uri) {
    console.error("Error: MONGO_URI is missing in your .env file")
    process.exit(1)
  }

  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    }
  })

  try {
    console.log("Connecting to MongoDB Atlas...")
    await client.connect()
    await client.db("admin").command({ ping: 1 })
    console.log("Success! MongoDB connected.")
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`)
    process.exit(1) // Stop the server if the database fails
  }
}

export default connectDB
