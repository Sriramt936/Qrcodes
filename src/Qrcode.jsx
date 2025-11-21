

import React, { useState } from 'react';

export const Qrcode = () => {

  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState("sriram");
  const [qrSize, setQRsize] = useState("150");

  async function handleGenerate() {
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
      setImg(url);
    } catch (error) {
      console.error("Error Generating QR Code", error);
    } finally {
      setLoading(false);
    }
  }

  function downloadimg() {
    fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }).catch((error)=>console.error("Error Downloading QR code", error));
  }

  return (
    <div className="app-container">
      <h1>QR Code Generator</h1>

      {img && <img src={img} className="qr-code-image" alt="QR Code" />}
      {loading && <p>Please wait ...</p>}

      <div>
        <label htmlFor="dataInput" className="input-label">
          Data For QR Code:
        </label>
        <input
          type="text"
          value={qrData}
          id="dataInput"
          className="input-box"
          placeholder="Enter data for QR Code"
          onChange={(e) => setQrData(e.target.value)}
        />

        <label htmlFor="sizeInput" className="input-label">
          Image size (e.g., 150):
        </label>
        <input
          type="text"
          value={qrSize}
          id="sizeInput"
          className="input-box"
          placeholder="Enter size"
          onChange={(e) => setQRsize(e.target.value)}
        />

        <br />

        <button
          className="generate-button"
          disabled={loading}
          onClick={handleGenerate}
        >
          Generate QR Code
        </button>

        <button className="download-button" onClick={downloadimg}>
          Download QR Code
        </button>
      </div>

      <p className="footer">Design By Sriram</p>
    </div>
  );
};





// export const Qrcode = () => {
   
//   const [img,setImg]= useState("")
//  const [loading,setLoading]=useState(false)
//   const[qrData,setQrData]=useState("sriram")
//   const[qrSize,setQRsize]=useState("150")
//  async function handleGenerate(){
//       // setImg("./Public/qr-code.jpg")
//       setLoading(true);
//       try {
//     const url =`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
//       setImg(url); 
//       }catch(error){
//          console.error("Error Generating QR Code",error)
//       }finally{
//         setLoading(false);
//       }
      
//     }
//     function downloadimg(){
//   fetch (img).then((response)=>response.blob())
//  .then((blob)={
//             const link=document.createElement("a")
//             link.href=URL.createObjectURL(blob)
//           link.download="qrcode.png"
//           document.body.appendChild(link)
//           link.click()
//           document.body.removeChild(link)

//           });
//     }

//   return <div className="app-container">
//     <h1>QR Code Generator</h1>
//   {/* <img src={img} alt="" className='qr-code-image'/> */}
//   {img && <img src={img} className="qr-code-image" />}
//   {  loading && <p>Please wait ...</p>}

//   <div>
//   <label htmlFor="dataInput" className='input-label'>
//     Data For QR Code:
//   </label>
//     <input type="text" value={qrData} id="dataInput" className='input-box' placeholder='Enter data for QR Code' onChange={(e)=>setQrData(e.target.value)}/>
//   <label htmlFor="sizeInput" className='input-label'>Image size(e.g.,150): </label>
//   <input type="text"value={qrSize} id="sizeInput" className='input-box' placeholder='Enter size' onChange={(e)=>setQRsize(e.target.value)}/>
//  <br />
//    <button className='generate-button'disabled={loading} onClick={handleGenerate}>Generate QR Code</button>
//    <button className='download-button' onClick={downloadimg}>Download QR Code</button> 
//   </div>
//   <p className='footer'>Desing By Sriram </p>
//   </div>
// }
// {()=>alert("Hi")}
// onMouseEnter={downloadQRcode("what is worng")}
// function downloadQRcode(name){
//         alert("hi wellcome"+name)
//     }onClick={()=>downloadQRcode("Sriram")}













