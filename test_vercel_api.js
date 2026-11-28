const https = require('node:https');

function testPost(url, data) {
  const payload = JSON.stringify(data);
  const parsedUrl = new URL(url);
  const options = {
    hostname: parsedUrl.hostname,
    port: parsedUrl.port || 443,
    path: parsedUrl.pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  };

  console.log(`Testing POST ${url}`);
  const req = https.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    console.log('Headers:', res.headers);
    let responseData = '';
    res.on('data', (chunk) => responseData += chunk);
    res.on('end', () => {
      console.log('Body:', responseData.slice(0, 500));
      console.log('----------------------------------------');
    });
  });

  req.on('error', (err) => {
    console.error(`Error for ${url}:`, err.message);
    console.log('----------------------------------------');
  });

  req.write(payload);
  req.end();
}

const payload = { email: 'test@example.com', password: 'password123' };

testPost('https://safe-handz-5bi1.vercel.app/api/auth/login', payload);
