const withdrawBtn = document.getElementById("withdrawBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

// KLIK TARIK DANA
withdrawBtn.addEventListener("click", function () {

    // Animasi tombol menjadi abu-abu
    withdrawBtn.classList.add("withdraw-disabled");

    // Tampilkan popup dengan animasi
    popup.classList.add("show");

});

// KLIK OK
closePopup.addEventListener("click", function () {

    // Hilangkan popup dengan animasi
    popup.classList.remove("show");

    // Kembalikan warna tombol setelah popup tertutup
    setTimeout(() => {
        withdrawBtn.classList.remove("withdraw-disabled");
    }, 300);

});
