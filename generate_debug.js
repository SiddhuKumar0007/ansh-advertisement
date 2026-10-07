const fs = require('fs');
const http = require('http');

// Inject overflow diagnostic script into index.html
const html = fs.readFileSync('index.html', 'utf8');

const debugScript = `
<script>
window.addEventListener('load', () => {
  const elements = document.querySelectorAll('*');
  const docWidth = document.documentElement.clientWidth;
  const overflows = [];
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.right > docWidth + 2) {
      overflows.push({
        tag: el.tagName,
        id: el.id,
        className: (el.className || '').toString().substring(0, 80),
        width: rect.width,
        right: rect.right,
        docWidth: docWidth
      });
    }
  });
  console.log('OVERFLOW_REPORT:' + JSON.stringify(overflows.slice(0, 15)));
});
</script>
`;

fs.writeFileSync('index_debug.html', html.replace('</body>', debugScript + '</body>'));
console.log('Created index_debug.html');
