const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    const useMockDB = process.env.USE_MOCK_DB === 'true';
    
    if (!mongoUri) {
      console.warn('⚠️ MONGODB_URI no configurado. Corriendo en modo sin BD.');
      return false;
    }

    await mongoose.connect(mongoUri, {
      retryWrites: true,
      w: 'majority',
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log('✅ Conectado a MongoDB Atlas');
    return true;
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error.message);
    
    if (process.env.USE_MOCK_DB === 'true') {
      console.warn('📝 Usando mock database para desarrollo local');
      console.warn('💡 La red corporativa bloquea MongoDB Atlas. Usa Google DNS o VPN.');
      return true; // Retorna true pero sin conexión real
    }
    
    console.warn('💡 Para usar MongoDB Atlas:');
    console.warn('   1. En PowerShell como admin: Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ServerAddresses ("8.8.8.8","8.8.4.4")');
    console.warn('   2. O usa MongoDB localmente: https://www.mongodb.com/try/download/community');
    return false;
  }
};

module.exports = connectDB;
