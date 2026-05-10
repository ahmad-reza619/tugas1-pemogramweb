dataBahanAjar = dataBahanAjar || [];

function goBack() {
    window.location.href = 'dashboard.html';
}

function renderStock() {
    const stockGrid = document.getElementById('stockGrid');
    stockGrid.innerHTML = '';
    
    dataBahanAjar.forEach((item, index) => {
        const stockCard = document.createElement('div');
        stockCard.className = 'stock-card';
        stockCard.innerHTML = `
            <img src="${item.cover}" alt="${item.namaBarang}" class="stock-cover" onerror="this.src='img/default.jpg'">
            <div class="stock-header">
                <div>
                    <div class="stock-code">${item.kodeBarang} | ${item.kodeLokasi}</div>
                    <div class="stock-name">${item.namaBarang}</div>
                </div>
                <span class="stock-type">${item.jenisBarang}</span>
            </div>
            <div class="stock-info">
                <div class="stock-info-row">
                    <span class="stock-info-label">Edisi</span>
                    <span class="stock-info-value">${item.edisi}</span>
                </div>
                <div class="stock-info-row">
                    <span class="stock-info-label">Stok Tersedia</span>
                    <span class="stock-count">${item.stok}</span>
                </div>
            </div>
        `;
        stockGrid.appendChild(stockCard);
    });
}

document.getElementById('addStockForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const kodeLokasi = document.getElementById('kodeLokasi').value.toUpperCase().trim();
    const kodeBarang = document.getElementById('kodeBarang').value.toUpperCase().trim();
    const namaBarang = document.getElementById('namaBarang').value.trim();
    const jenisBarang = document.getElementById('jenisBarang').value;
    const edisi = document.getElementById('edisi').value.trim();
    const stok = parseInt(document.getElementById('stok').value);
    
    const existingIndex = dataBahanAjar.findIndex(item => item.kodeBarang === kodeBarang);
    
    if (existingIndex >= 0) {
        dataBahanAjar[existingIndex].stok += stok;
        dataBahanAjar[existingIndex].kodeLokasi = kodeLokasi;
        showMessage('Stok berhasil diperbarui!', 'success');
    } else {
        const newStock = {
            kodeLokasi: kodeLokasi,
            kodeBarang: kodeBarang,
            namaBarang: namaBarang,
            jenisBarang: jenisBarang,
            edisi: edisi,
            stok: stok,
            cover: 'img/default.jpg'
        };
        dataBahanAjar.push(newStock);
        showMessage('Bahan ajar baru berhasil ditambahkan!', 'success');
    }
    
    renderStock();
    
    setTimeout(() => {
        closeModal('addStockModal');
    }, 1500);
});

function showMessage(text, type) {
    const message = document.getElementById('modalMessage');
    message.textContent = text;
    message.className = 'modal-message ' + type;
}

document.addEventListener('DOMContentLoaded', function() {
    renderStock();
});
