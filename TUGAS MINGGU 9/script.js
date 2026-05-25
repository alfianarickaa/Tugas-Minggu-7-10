// ========== DATA ==========
const buah = [
    { nama: "Apel", harga: 5000, stok: 100 },
    { nama: "Jeruk", harga: 3000, stok: 200 },
    { nama: "Mangga", harga: 8000, stok: 50 },
    { nama: "Pisang", harga: 2000, stok: 300 },
    { nama: "Anggur", harga: 15000, stok: 30 },
    { nama: "Semangka", harga: 12000, stok: 25 },
    { nama: "Melon", harga: 10000, stok: 40 },
    { nama: "Durian", harga: 25000, stok: 15 }
];

// ========== TAMPILKAN BUAH ==========
function tampilkanBuah() {
    let html = '';
    buah.forEach(b => {
        html += `<div class="fruit-item"> <strong>${b.nama}</strong> - Rp${b.harga.toLocaleString()} (${b.stok}kg)</div>`;
    });
    document.getElementById('fruitList').innerHTML = html;
}

// ========== MAP() ==========
function showMap() {
    let html = '<div class="output"><div class="output-title">📌 map() - Diskon 10%</div>';
    buah.forEach(b => {
        let diskon = b.harga * 0.9;
        html += `<div class="output-item">${b.nama}: Rp${b.harga.toLocaleString()} → <span class="price-new">Rp${Math.round(diskon).toLocaleString()}</span></div>`;
    });
    html += `<div class="output-code">💡 map() mengubah setiap harga jadi diskon 10%</div></div>`;
    document.getElementById('result').innerHTML = html;
}

// ========== FILTER() ==========
function showFilter() {
    const murah = buah.filter(b => b.harga < 5000);
    const mahal = buah.filter(b => b.harga > 10000);
    
    let html = '<div class="output"><div class="output-title">✅ filter() - Filter Harga</div>';
    html += `<div class="output-item"><span class="badge badge-green">Murah (&lt;5rb)</span> ${murah.map(b => b.nama).join(', ') || '-'}</div>`;
    html += `<div class="output-item"><span class="badge badge-red">Mahal (&gt;10rb)</span> ${mahal.map(b => b.nama).join(', ') || '-'}</div>`;
    html += `<div class="output-code">💡 filter() menyaring data berdasarkan kondisi</div></div>`;
    document.getElementById('result').innerHTML = html;
}

// ========== REDUCE() ==========
function showReduce() {
    const totalStok = buah.reduce((t, b) => t + b.stok, 0);
    const totalNilai = buah.reduce((t, b) => t + (b.harga * b.stok), 0);
    
    let html = '<div class="output"><div class="output-title">💰 reduce() - Total Stok</div>';
    html += `<div class="output-item">📦 Total Stok: <span class="stat-number">${totalStok}</span> kg</div>`;
    html += `<div class="output-item">💵 Total Nilai: <span class="stat-number">Rp${totalNilai.toLocaleString()}</span></div>`;
    html += `<div class="output-code">💡 reduce() menggabungkan semua elemen jadi satu nilai</div></div>`;
    document.getElementById('result').innerHTML = html;
}

// ========== METHOD CHAINING ==========
function showChain() {
    const total = buah
        .filter(b => b.harga > 10000)
        .map(b => b.harga * 0.85)
        .reduce((a,b) => a + b, 0);
    
    let html = '<div class="output"><div class="output-title">🔗 Method Chaining</div>';
    html += `<div class="output-item">🎯 Total nilai buah mahal setelah diskon 15%: <span class="stat-number">Rp${Math.round(total).toLocaleString()}</span></div>`;
    html += `<div class="output-code">💡 filter() → map() → reduce() digabung jadi satu</div></div>`;
    document.getElementById('result').innerHTML = html;
}

// ========== RESET ==========
function resetResult() {
    document.getElementById('result').innerHTML = '<div class="placeholder">✨ Klik tombol di atas</div>';
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', function() {
    tampilkanBuah();
    document.getElementById('btnMap').addEventListener('click', showMap);
    document.getElementById('btnFilter').addEventListener('click', showFilter);
    document.getElementById('btnReduce').addEventListener('click', showReduce);
    document.getElementById('btnChain').addEventListener('click', showChain);
    document.getElementById('btnReset').addEventListener('click', resetResult);
});