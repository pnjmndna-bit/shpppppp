const withdrawBtn = document.getElementById("withdrawBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

// KLIK TARIK DANA
withdrawBtn.addEventListener("click", function () {

    // Tampilkan popup
    popup.style.display = "flex";

    // Ubah tombol menjadi abu-abu
    withdrawBtn.classList.add("withdraw-disabled");

});

// KLIK OK
closePopup.addEventListener("click", function () {

    // Tutup popup
    popup.style.display = "none";

    // Kembalikan tombol menjadi orange
    withdrawBtn.classList.remove("withdraw-disabled");

});
