import mongoose from 'mongoose';
import dns from 'dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);
// Configure DNS servers to prevent querySrv ECONNREFUSED issues with MongoDB Atlas SRV records
try {
  if (process.env.CUSTOM_DNS_SERVERS) {
    const servers = process.env.CUSTOM_DNS_SERVERS.split(',').map((s) => s.trim()).filter(Boolean);
    if (servers.length > 0) {
      dns.setServers(servers);
    }
  } else {
    // Default reliable public DNS resolvers (Google & Cloudflare) for SRV resolution
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
} catch (dnsErr) {
  console.warn('[DNS Warning] Failed to configure DNS servers:', dnsErr.message);
}

let cachedConnection = null;

export const connectDB = async () => {
  // If already connected, return existing connection
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // If connection is in progress, await it
  if (cachedConnection) {
    return cachedConnection;
  }

  const primaryUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/interviewcoach';
  const localUri = 'mongodb://127.0.0.1:27017/interviewcoach';
  const isProd = (process.env.NODE_ENV || 'development') === 'production';

  const connectionOptions = {
    serverSelectionTimeoutMS: 8000, // 8-second timeout prevents indefinite startup hang
    connectTimeoutMS: 10000,
  };

  cachedConnection = (async () => {
    try {
      const conn = await mongoose.connect(primaryUri, connectionOptions);
      console.log(`[MongoDB] Connected to database: ${conn.connection.host}/${conn.connection.name}`);
      return conn;
    } catch (primaryError) {
      console.error(`[MongoDB Error] Primary connection failed: ${primaryError.message}`);

      if (isProd) {
        cachedConnection = null;
        console.error('[MongoDB Fatal] In production, local MongoDB fallback is disabled. Please check your MONGODB_URI and MongoDB Atlas Network Access / IP Whitelist (0.0.0.0/0 or AWS NAT IP).');
        // Do not call process.exit(1) in serverless environments (Vercel / AWS Lambda) to allow proper error responses
        if (!process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
          process.exit(1);
        }
        throw primaryError;
      }

      console.warn('[MongoDB Warning] Attempting local MongoDB fallback for development...');
      try {
        const conn = await mongoose.connect(localUri, connectionOptions);
        console.log(`[MongoDB] Connected to local database: ${conn.connection.host}/${conn.connection.name}`);
        return conn;
      } catch (localError) {
        cachedConnection = null;
        console.error(`[MongoDB Error] Both primary and local connection failed: ${localError.message}`);
        if (!process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
          process.exit(1);
        }
        throw localError;
      }
    }
  })();

  return cachedConnection;
};


