
import { useState } from "react"





const QrCode = () => {
    const[Load,setLoad]=useState(false);
const [img,setImg]=useState("");
const[QrCode,setQrCode]=useState("joes");
const [QrSize,setQrSize]=useState("150")

async function genqr(){
        setLoad(true);
        try{
            const url=`https://api.qrserver.com/v1/create-qr-code/?size=${QrSize}x${QrSize}&data=${QrCode}`;
            setImg(url);

        }catch(error){
            console.error("Err on Generateing QR",error);

        }finally{
            setLoad(false);
        }

    }
    function downloadqr(){
        fetch (img).then((response)=>response.blob()).then((blob)=>{
            const link =document.createElement("a")
            link.href=URL.createObjectURL(blob);
            link.download="Qr.png";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        })
    }
    return (
        <div className="appContainer">
            <p>QR Code Generator</p>
            {img && <img src={img} className="qr-img"  alt="" />}
            {Load&&<p>Please hold...</p>}
            <div>

                <label htmlFor="dataInput" className="input-label">URL for QR</label>
                <input type="text" value={QrCode} className="text" id="dataInput" placeholder="Enter your URL" onChange={(e)=>setQrCode(e.target.value)}/>

                 <label htmlFor="sizeInput" className="input-label">Enter your size (i.e 150)</label>
                <input type="number" value={QrSize} className="size" id="sizeInput" placeholder="Enter your size (i.e 150)"  onChange={(e)=>setQrSize(e.target.value)}/>

                <button className="genbtn" onClick={genqr}>Generate QR code</button>
                <button className="downloadbtn" disabled={Load} onClick={downloadqr}>Download QR code</button>

            </div>
        </div>
    )
}

export default QrCode
