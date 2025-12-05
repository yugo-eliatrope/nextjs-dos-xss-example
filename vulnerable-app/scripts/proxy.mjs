import http from 'http';
import httpProxy from 'http-proxy';

const NEXTJS_URL = 'http://localhost:3000';
const PROXY_PORT = 8000;

const customHeaders = { 'x-now-route-matches': 1 };

if (process.env.PROXY_HEADERS) {
  process.env.PROXY_HEADERS.split(',').forEach(header => {
    const [key, value] = header.split(':');
    if (key && value) {
      customHeaders[key.trim()] = value.trim();
    }
  });
}

const proxy = httpProxy.createProxyServer({});

proxy.on('error', (err, _, res) => {
  console.error('Proxy error:', err);
  res.writeHead(500, { 'Content-Type': 'text/plain' });
  res.end('Proxy error: ' + err.message);
});

proxy.on('proxyRes', (proxyRes) => {
  console.log('Response status:', proxyRes.statusCode);
  console.log('Response headers:', JSON.stringify(proxyRes.headers, null, 2));
  console.log('---');
});

const server = http.createServer((req, res) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  console.log('Request headers:', JSON.stringify(req.headers, null, 2));

  const proxyOptions = { 
    target: NEXTJS_URL,
    headers: customHeaders
  };

  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      if (body) {
        try {
          const jsonBody = JSON.parse(body);
          console.log('Request body:', JSON.stringify(jsonBody, null, 2));
        } catch (e) {
          console.log('Request body:', body);
        }
      }
      proxy.web(req, res, proxyOptions);
    });
  } else {
    proxy.web(req, res, proxyOptions);
  }
});

server.listen(PROXY_PORT, () => {
  console.log(`Proxy server listening on port ${PROXY_PORT}`);
  console.log(`Proxying requests to ${NEXTJS_URL}`);
  console.log(`Access your app at http://localhost:${PROXY_PORT}`);
  
  if (Object.keys(customHeaders).length > 0) {
    console.log('Adding custom headers to requests:', JSON.stringify(customHeaders, null, 2));
  }
});
