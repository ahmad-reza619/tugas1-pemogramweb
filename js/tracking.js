
function getStatusInfo(status) {
    switch(status.toLowerCase()) {
        case 'dikirim':
        case 'terkirim':
            return { class: 'delivered', progress: 100, text: 'Terkirim' };
        case 'dalam perjalanan':
            return { class: 'in-transit', progress: 60, text: 'Dalam Perjalanan' };
        default:
            return { class: 'processing', progress: 20, text: status };
    }
}

function goBack() {
    window.location.href = 'dashboard.html';
}

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const doNumber = document.getElementById('deliveryOrder').value.trim();
    const resultCard = document.getElementById('resultCard');
    const errorMessage = document.getElementById('errorMessage');
    
    errorMessage.style.display = 'none';
    
    if (dataTracking && dataTracking[doNumber]) {
        const data = dataTracking[doNumber];
        const statusInfo = getStatusInfo(data.status);
        
        document.getElementById('studentName').textContent = data.nama;
        document.getElementById('ekspedisi').textContent = data.ekspedisi;
        document.getElementById('tanggalKirim').textContent = data.tanggalKirim;
        document.getElementById('jenisPaket').textContent = data.paket;
        document.getElementById('totalPembayaran').textContent = data.total;
        
        document.getElementById('statusDescription').textContent = statusInfo.text;
        const progressFill = document.getElementById('progressFill');
        progressFill.style.width = statusInfo.progress + '%';
        progressFill.className = 'progress-fill ' + statusInfo.class;
        
        const statusBadge = document.getElementById('statusBadge');
        statusBadge.textContent = statusInfo.text;
        statusBadge.className = 'status-badge ' + statusInfo.class;
        
        const timeline = document.getElementById('timeline');
        timeline.innerHTML = '';
        if (data.perjalanan && data.perjalanan.length > 0) {
            data.perjalanan.forEach((item, index) => {
                const timelineItem = document.createElement('div');
                const isCompleted = index === data.perjalanan.length - 1;
                timelineItem.className = 'timeline-item' + (isCompleted ? ' completed' : '');
                timelineItem.innerHTML = `
                    <div class="timeline-content">
                        <div class="timeline-date">${item.waktu}</div>
                        <div class="timeline-status">${item.keterangan}</div>
                    </div>
                `;
                timeline.appendChild(timelineItem);
            });
        }
        
        resultCard.classList.add('active');
    } else {
        resultCard.classList.remove('active');
        errorMessage.style.display = 'block';
    }
});
