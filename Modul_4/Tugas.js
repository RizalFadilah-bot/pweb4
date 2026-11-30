
// Mengambil elemen input pencarian
const searchInput = document.getElementById("searchInput");

// Mengambil semua kartu alumni
const alumni = document.getElementsByClassName("alumni-card");

// Mengambil elemen hasil pencarian
const hasil = document.getElementById("hasilPencarian");

// Membuat fungsi pencarian alumni
function cariAlumni() {

    // Mengambil kata yang diketik pengguna
    let input = searchInput.value.toLowerCase().trim();

    // Variabel untuk menghitung hasil
    let jumlah = 0;

    // Melakukan perulangan pada setiap kartu alumni
    for (let i = 0; i < alumni.length; i++) {

        // Mengambil teks dari kartu alumni
        let dataAlumni = alumni[i].innerText.toLowerCase();

        // Memeriksa apakah teks sesuai pencarian
        if (dataAlumni.includes(input)) {

            // Menampilkan kartu alumni
            alumni[i].style.display = "block";

            // Menambah jumlah hasil
            jumlah++;

        } else {

            // Menyembunyikan kartu yang tidak sesuai
            alumni[i].style.display = "none";

        }
    }

    // Menampilkan informasi hasil pencarian
    if (input === "") {

        hasil.innerHTML = "";

    } else if (jumlah > 0) {

        hasil.innerHTML = "Ditemukan " + jumlah + " alumni.";

    } else {

        hasil.innerHTML = "Alumni tidak ditemukan.";

    }

}

// Menjalankan pencarian setiap kali pengguna mengetik
searchInput.addEventListener("input", cariAlumni);
