const qrInput = document.getElementById('qr-input');
const generateBtn = document.getElementById('generate-btn');
const qrCodeDiv = document.getElementById('qr-code');
const downloadBtn = document.getElementById('download-btn');
const messageDiv = document.getElementById('message');

const qrCanvas = document.createElement('canvas');
const qr = new QRious({
  element: qrCanvas,
  size: 200,
});

function isValidInput(input) {
  return input.trim().length > 0;
}

function showMessage(msg, color = 'red') {
  messageDiv.textContent = msg;
  messageDiv.style.color = color;
  setTimeout(() => {
    messageDiv.textContent = '';
  }, 2000);
}

generateBtn.addEventListener('click', () => {
  let value = qrInput.value.trim();
  if (!isValidInput(value)) {
    qrCodeDiv.innerHTML = '';
    downloadBtn.style.display = 'none';
    showMessage('Please enter a valid URL or text', 'red');
    return;
  }

  if (!/^https?:\/\//i.test(value)) {
    value = 'http://' + value;
  }

  qr.value = value;
  qrCodeDiv.innerHTML = '';

  const link = document.createElement('a');
  link.href = value;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  link.appendChild(qrCanvas);
  qrCodeDiv.appendChild(link);

  downloadBtn.style.display = 'inline-block';
  document.getElementById("qr-sound").play();
  showMessage('QR code generated successfully!', 'green');
});

downloadBtn.addEventListener('click', () => {
  const imgURL = qrCanvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = imgURL;
  link.download = 'qr-code.png';
  showMessage('QR code downloaded successfully!', 'green');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
