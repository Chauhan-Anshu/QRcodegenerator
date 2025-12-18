import { useEffect, useState } from 'react';
import './App.css';
 
function App() {
  const [temp, setTemp] = useState("");
  const [word, setWord] = useState("");
  const [size, setSize] = useState(200);
  const [bgColor, setBgColor] = useState("ffffff");
  const [qrCode, setQrCode] = useState("");

  useEffect(() => {
    if (word) { 
      setQrCode(
        `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
          word
        )}&size=${size}x${size}&bgcolor=${bgColor}
      `);
    }
  }, [word, size, bgColor]);
 
  function handleClick() {
    setWord(temp);
  }

    const handleDownload = async () => {
    if (!qrCode) return;

    try {
      const response = await fetch(qrCode);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "QRCode.png"; // ✅ Force download as PNG
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download failed", err);
    }
  };
 
  return (
    <div className="App">
      <h1>QR Code Generator</h1>
      <div className="input-box">
        <div className="gen">
          <input
            type="text"
            onChange={(e) => setTemp(e.target.value)}
            placeholder="Enter text to encode"
          />
          <button className="button" onClick={handleClick}>
            Generate
          </button>
        </div>
        <div className="extra">
          <h5>Background Color:</h5>
          <input
            type="color"
            onChange={(e) => setBgColor(e.target.value.substring(1))}
          />
          <h5>Dimension:</h5>
          <input
            type="range"
            min="100"
            max="300"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
        </div>
      </div>
      
       <div className="output-box">
        {qrCode && <img src={qrCode} alt="Generated QR Code" />}
        <br />
        {qrCode && (
          <button type="button" onClick={handleDownload}>
            Download
          </button>
        )}
      </div>
    </div>
  );
}
 
export default App;