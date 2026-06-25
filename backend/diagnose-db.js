const net = require('net');

function checkPort(port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    socket.setTimeout(2000);
    socket.on('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.on('error', () => {
      resolve(false);
    });
    socket.on('timeout', () => {
      resolve(false);
    });
    socket.connect(port, '127.0.0.1');
  });
}

async function run() {
  console.log('Checking database ports on 127.0.0.1...');
  const port5432 = await checkPort(5432);
  const port5433 = await checkPort(5433);
  
  console.log('--------------------------------------------------');
  if (port5432) {
    console.log(' ✅ Port 5432: ONLINE (Something is listening)');
  } else {
    console.log(' ❌ Port 5432: OFFLINE (Nothing is listening)');
  }
  
  if (port5433) {
    console.log(' ✅ Port 5433: ONLINE (Something is listening)');
  } else {
    console.log(' ❌ Port 5433: OFFLINE (Nothing is listening)');
  }
  console.log('--------------------------------------------------');
  
  if (!port5432 && !port5433) {
    console.log('\n[!] Both database ports are offline. This means your PostgreSQL server is stopped.');
    console.log('Please follow these steps to start it:');
    console.log('1. Press the Windows Key + R, type "services.msc", and press Enter.');
    console.log('2. Search for a service starting with "postgresql" (e.g., "postgresql-x64-16").');
    console.log('3. Right-click the service and select "Start" (or "Restart").');
  } else if (port5433 && !port5432) {
    console.log('\n[!] PostgreSQL seems to be running on port 5433 instead of 5432.');
    console.log('Please update the port in your backend/.env file from :5432 to :5433.');
  } else {
    console.log('\n[+] PostgreSQL is running! Please run the Prisma setup commands:');
    console.log('  npx prisma migrate dev --name init_auth');
    console.log('  npx prisma db seed');
  }
}

run();
