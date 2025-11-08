const qrInput = document.getElementById("qrInput");
const generateBtn = document.getElementById("generateBtn");
const qrImage = document.getElementById("qrImage");

generateBtn.addEventListener("click",()=>{
    const inputValue =  qrInput.value.trim()

    if(inputValue === ""){
        alert("Please enter some text or URL!")
        return
    }

    const qrAPI = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(inputValue)}`
    qrImage.src = qrAPI
    qrImage.style.display = "block"
})