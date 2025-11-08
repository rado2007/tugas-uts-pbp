/*
 * ==========================================
 * SOAL 1: MANAJEMEN LAHAN PERKEBUNAN CERDAS
 * ==========================================
 */

/**
 * Fungsi untuk mengoptimalkan manajemen lahan perkebunan.
 * @param {string[][]} lahan - Array 2D yang merepresentasikan kondisi lahan.
 * @param {object} cuaca - Object literal yang berisi data cuaca.
 */
function manajemenLahan(lahan, cuaca) {
    console.log("Kondisi awal lahan:");
    console.table(lahan);
    console.log("------------------------------------");


    for (let i = 0; i < lahan.length; i++) {
        let baris = lahan[i];
        let jumlahSubur = 0;


        for (let j = 0; j < baris.length; j++) {
            if (baris[j] === 'subur') {
                jumlahSubur++;
            }
        }


        if (jumlahSubur < baris.length / 2) {
            console.log(`Baris ${i + 1} tidak memenuhi syarat (hanya ${jumlahSubur}/${baris.length} petak subur). Mengubah semua menjadi 'kering'.`);
            for (let j = 0; j < baris.length; j++) {
                lahan[i][j] = 'kering';
            }
        }
    }

    console.log("\nKondisi lahan setelah modifikasi baris:");
    console.table(lahan);
    console.log("------------------------------------");


    let totalPetakSubur = 0;
    for (let i = 0; i < lahan.length; i++) {
        for (let j = 0; j < lahan[i].length; j++) {
            if (lahan[i][j] === 'subur') {
                totalPetakSubur++;
            }
        }
    }


    let cuacaCocok = true;
    if (cuaca.suhu < 20 || cuaca.suhu > 30) {
        cuacaCocok = false;
    }
    if (cuaca.kelembapan <= 50) {
        cuacaCocok = false;
    }
    if (cuaca.kecepatanAngin >= 15) {
        cuacaCocok = false;
    }


    let totalPetakDitanami = 0;
    if (cuacaCocok) {
        totalPetakDitanami = totalPetakSubur;
    } else {
        console.log("PERINGATAN: Cuaca tidak cocok untuk bercocok tanam.");
    }

    console.log("\n--- HASIL AKHIR ---");
    console.log(`Total petak subur: ${totalPetakSubur}`);
    console.log(`Total petak yang ditanami: ${totalPetakDitanami}`);
}



const lahanPerkebunan = [
    ["subur", "kering", "subur", "subur"],
    ["kering", "subur", "kering", "kering"],
    ["tandus", "subur", "subur", "subur"],
    ["kering", "tandus", "kering", "kering"]
];

const dataCuaca = {
    suhu: 25,
    kelembapan: 65,
    kecepatanAngin: 10
};


manajemenLahan(lahanPerkebunan, dataCuaca);

console.log("\n========================================\n");


const dataCuacaBuruk = {
    suhu: 35,
    kelembapan: 40,
    kecepatanAngin: 20
};

manajemenLahan(lahanPerkebunan, dataCuacaBuruk);

/*
 * ==========================================
 * SOAL 2: PEMERIKSAAN SKAK RAJA OLEH BENTENG
 * ==========================================
 */

/**
 * Fungsi untuk memeriksa apakah Raja terkena skak oleh Benteng.
 * @param {string[][]} papanCatur - Array 2D 8x8 yang merepresentasikan papan catur.
 */
function cekSkakRook(papanCatur) {
    let posisiK = { baris: -1, kolom: -1 };
    let posisiR = { baris: -1, kolom: -1 };


    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            if (papanCatur[i][j] === 'K') {
                posisiK = { baris: i, kolom: j };
            } else if (papanCatur[i][j] === 'R') {
                posisiR = { baris: i, kolom: j };
            }
        }
    }


    if (posisiK.baris === -1 || posisiR.baris === -1) {
        console.log("Papan catur tidak valid, Raja atau Benteng tidak ditemukan.");
        return;
    }

    console.log("Posisi Raja (K):", posisiK);
    console.log("Posisi Benteng (R):", posisiR);


    const sejajarBaris = posisiK.baris === posisiR.baris;
    const sejajarKolom = posisiK.kolom === posisiR.kolom;

    if (!sejajarBaris && !sejajarKolom) {
        console.log("Aman");
        return;
    }

    let adaHalangan = false;


    if (sejajarBaris) {

        const kolomAwal = Math.min(posisiK.kolom, posisiR.kolom) + 1;
        const kolomAkhir = Math.max(posisiK.kolom, posisiR.kolom);


        for (let j = kolomAwal; j < kolomAkhir; j++) {
            if (papanCatur[posisiK.baris][j] !== '.') {
                adaHalangan = true;
                break;
            }
        }
    } else if (sejajarKolom) {

        const barisAwal = Math.min(posisiK.baris, posisiR.baris) + 1;
        const barisAkhir = Math.max(posisiK.baris, posisiR.baris);

        for (let i = barisAwal; i < barisAkhir; i++) {
            if (papanCatur[i][posisiK.kolom] !== '.') {
                adaHalangan = true;
                break;
            }
        }
    }


    if (adaHalangan) {
        console.log("Aman");
    } else {
        console.log("SKAK!");
    }
}


const papanCatur1 = [
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", "R", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", "K", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."]
];

console.log("--- CONTOH 1 ---");
cekSkakRook(papanCatur1);

console.log("\n========================================\n");


const papanCatur2 = [
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", "R", ".", ".", ".", "K", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."]
];

console.log("--- CONTOH 2 (SKAK Horizontal) ---");
cekSkakRook(papanCatur2);

console.log("\n========================================\n");


const papanCatur3 = [
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", "K", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", "R", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."],
    [".", ".", ".", ".", ".", ".", ".", "."]
];

console.log("--- CONTOH 3 (Aman, ada halangan) ---");
cekSkakRook(papanCatur3);