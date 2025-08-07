const btn = document.getElementById("Btn");
const sayi = document.getElementById("sayi");
const pr = document.getElementById("pragraf");

const normalDiv = document.getElementById("normalDiv");
const alertDiv = document.getElementById("alertDiv");

const alertBtn = document.getElementById("alertBtn");
btn.addEventListener("click", () => {
    const text = document.getElementById("textInput").value.trim();
    if(text.length == 0){
        normalDiv.style.display = "none";
        alertDiv.style.display = "block";
        alertBtn.addEventListener("click",()=>{
            normalDiv.style.display = "block";
            alertDiv.style.display = "none";
        })
    }
    else{
        sayi.textContent = text.length;
        pr.style.display = "block";

    }
});

