document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('umlForm');
    
    // TAMBAHKAN BARIS INI AGAR FORM SELALU BERSIH SAAT REFRESH
    form.reset(); 
    // ==========================================
    // SUBMIT FORM LOGIC (Step 2)
    // ==========================================
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        let isValid = true;
        const step2Inputs = document.querySelectorAll('#step2 [required]:not(:disabled)');
        
        step2Inputs.forEach(input => {
            let isEmpty = false;
            if (input.type === 'file') {
                isEmpty = input.files.length === 0;
            } else {
                isEmpty = input.value.trim() === '';
            }

            if (isEmpty) {
                input.classList.add('input-error');
                isValid = false;
            } else {
                input.classList.remove('input-error');
            }
        });

        const step2Files = document.querySelectorAll('.step2-file');
        step2Files.forEach(fileInput => {
            if (fileInput.files.length > 0 && fileInput.files[0].size > 10000000) {
                fileInput.classList.add('input-error');
                fileInput.closest('.custom-file-upload-new')?.classList.add('input-error');
                isValid = false;
            }
        });

        if (isValid) {
            alert("Form Berhasil Disubmit!"); // Ganti dengan logic submit backend Anda
        }
    });

    // ==========================================
    // GLOBAL LISTENER (Hapus Error & Realtime Validation)
    // ==========================================
    document.addEventListener('input', function(e) {
        // Hapus border merah saat mengetik
        if (e.target.classList.contains('input-error')) {
            e.target.classList.remove('input-error');
        }
        // Trigger cek tombol NEXT Step 1 secara realtime
        if(e.target.closest('#step1') && e.target.classList.contains('step1-required')) {
            checkStep1Validity();
        }
    });

    document.addEventListener('change', function(e) {
        // Hilangkan border merah saat memilih dropdown/tanggal
        if (e.target.classList.contains('input-error') && e.target.value.trim() !== '') {
            e.target.classList.remove('input-error');
        }
        
        // Logika SUML Dropdown + Ketik Manual (Step 2)
        if (e.target.classList.contains('suml-select')) {
            const selectEl = e.target;
            const manualInput = selectEl.nextElementSibling;
            if (selectEl.value === 'manual') {
                manualInput.classList.remove('d-none');
                manualInput.removeAttribute('disabled');
                manualInput.setAttribute('required', 'required');
                manualInput.focus();
            } else {
                manualInput.classList.add('d-none');
                manualInput.setAttribute('disabled', 'disabled');
                manualInput.removeAttribute('required');
                manualInput.value = ''; 
                manualInput.classList.remove('input-error');
            }
            selectEl.classList.remove('input-error');
        }

        // Logika Upload File Step 1 (Tampil nama file)
        if (e.target.classList.contains('step1-file')) {
            const fileInput = e.target;
            const container = fileInput.closest('.custom-file-upload-new');
            if (!container) return;

            const textMain = container.querySelector('.upload-text-main');
            const textSub = container.querySelector('.upload-text-sub');

            if (fileInput.files.length > 0) {
                textMain.textContent = fileInput.files[0].name;
                textMain.style.color = '#111827';
                textMain.style.fontWeight = '600';
                if(textSub) textSub.style.display = 'none';
                fileInput.classList.remove('input-error');
                container.classList.remove('input-error');
            } else {
                textMain.textContent = 'Click to choose a file or drag here';
                textMain.style.color = '#4B5563';
                textMain.style.fontWeight = '500';
                if(textSub) textSub.style.display = 'block';
            }
            checkStep1Validity(); // Cek tombol NEXT setelah upload
        }

        // Logika Upload File Step 2
        if (e.target.classList.contains('step2-file')) {
            const fileInput = e.target;
            const container = fileInput.closest('.custom-file-upload-new');
            if (!container) return;

            const textMain = container.querySelector('.upload-text-main');
            const textSub = container.querySelector('.upload-text-sub');
            const svgIcon = container.querySelector('svg');

            if (fileInput.files.length > 0) {
                textMain.textContent = fileInput.files[0].name;
                textMain.style.color = '#111827';
                textMain.style.fontWeight = '600';
                if(textSub) textSub.style.display = 'none';
                if(svgIcon) svgIcon.setAttribute('fill', '#4A3AFF');
                fileInput.classList.remove('input-error');
                container.classList.remove('input-error');
            } else {
                textMain.textContent = 'Click to choose a file or drag here';
                textMain.style.color = '#4B5563';
                textMain.style.fontWeight = '500';
                if(textSub) textSub.style.display = 'block';
                if(svgIcon) svgIcon.setAttribute('fill', '#9CA3AF');
            }
        }

        // Cek validasi NEXT secara realtime untuk Dropdown & Tanggal di Step 1
        if (e.target.closest('#step1') && e.target.classList.contains('step1-required')) {
            checkStep1Validity();
        }
    });

    // ==========================================
    // LOGIKA MODAL GANTI FILE SKHP (STEP 2)
    // ==========================================
    let currentSkhpTarget = null;

    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('skhp-file') && e.target.files.length > 0) {
            e.preventDefault(); 
            currentSkhpTarget = e.target;
            const myModal = new bootstrap.Modal(document.getElementById('changeFileModal'));
            myModal.show();
        }
    });

    document.getElementById('btnGantiFile').addEventListener('click', function() {
        if (currentSkhpTarget) {
            currentSkhpTarget.value = ''; 
            currentSkhpTarget.click(); 
        }
        bootstrap.Modal.getInstance(document.getElementById('changeFileModal')).hide();
    });

    // Inisialisasi cek awal tombol NEXT saat halaman pertama kali load
    checkStep1Validity();
});


// ==========================================
// LOGIKA TABEL DINAMIS STEP 2 (SUML)
// ==========================================
function addRow(bodyId) {
    const tbody = document.getElementById(bodyId);
    const rowCount = tbody.querySelectorAll('tr').length;
    if (rowCount >= 10) { alert("Maksimal 10 baris data."); return; }

    let templateRow = tbody.querySelector('tr');
    if (!templateRow) return;
    let newRow = templateRow.cloneNode(true);
    
    newRow.querySelectorAll('input, select').forEach(input => {
        if (input.tagName === 'SELECT') { input.selectedIndex = 0; } 
        else { input.value = ''; }
        input.classList.remove('input-error');
    });

    newRow.querySelectorAll('.suml-manual-input').forEach(input => {
        input.classList.add('d-none');
        input.setAttribute('disabled', 'disabled');
        input.removeAttribute('required');
    });

    newRow.querySelector('.row-num').textContent = rowCount + 1;
    const deleteBtn = newRow.querySelector('.btn-outline-danger');
    if(deleteBtn) deleteBtn.classList.remove('d-none');
    tbody.appendChild(newRow);
}

function removeRow(button) {
    const row = button.closest('tr');
    const tbody = row.parentNode;
    row.remove();
    const rows = tbody.querySelectorAll('tr');
    rows.forEach((r, index) => { r.querySelector('.row-num').textContent = index + 1; });
    if(rows.length === 1) { rows[0].querySelector('.btn-outline-danger')?.classList.add('d-none'); }
}


// ==========================================
// LOGIKA TABEL DINAMIS PNS (STEP 1)
// ==========================================
function addPnsPegawaiRow() {
    const tbody = document.getElementById('bodyPnsPegawai');
    const rowCount = tbody.querySelectorAll('tr').length;
    if (rowCount >= 15) { alert("Maksimal 15 baris data Pegawai."); return; }

    let templateRow = tbody.querySelector('tr');
    let newRow = templateRow.cloneNode(true);
    
    newRow.querySelectorAll('input, select').forEach(input => {
        if (input.tagName === 'SELECT') { input.selectedIndex = 0; } 
        else if(input.type === 'file') { input.value = ''; }
        else { input.value = ''; }
        input.classList.remove('input-error');
    });

    newRow.querySelectorAll('.custom-file-upload-new').forEach(container => {
        container.classList.remove('input-error');
        const textMain = container.querySelector('.upload-text-main');
        const textSub = container.querySelector('.upload-text-sub');
        if(textMain) { textMain.textContent = 'Pilih/Drop file'; textMain.style.color = '#4B5563'; textMain.style.fontWeight = '500'; }
        if(textSub) textSub.style.display = 'block';
    });

    newRow.querySelectorAll('.file-size-error').forEach(el => el.style.display = 'none');

    newRow.querySelector('.row-num').textContent = rowCount + 1;
    
    const actionTd = newRow.querySelector('td:last-child');
    actionTd.innerHTML = '<button type="button" class="btn btn-sm btn-outline-danger py-0 px-1" onclick="removePnsPegawaiRow(this)">🗑</button>';
    
    tbody.appendChild(newRow);
    checkStep1Validity(); 
}

function removePnsPegawaiRow(button) {
    const row = button.closest('tr');
    const tbody = row.parentNode;
    row.remove();
    const rows = tbody.querySelectorAll('tr');
    rows.forEach((r, index) => { r.querySelector('.row-num').textContent = index + 1; });
    checkStep1Validity();
}


// ==========================================
// VALIDASI TOMBOL NEXT STEP 1 (REALTIME)
// ==========================================
function checkStep1Validity() {
    const nextBtn = document.getElementById('btnNextStep1');
    if(!nextBtn) return;
    
    let allFilled = true;
    
    const requiredInputs = document.querySelectorAll('#step1 .step1-required');
    requiredInputs.forEach(input => {
        let isEmpty = input.type === 'file' ? input.files.length === 0 : input.value.trim() === '';
        if (isEmpty) allFilled = false;
    });

    // Cek NIP format angka
    const nipInputs = document.querySelectorAll('#step1 .nip-input');
    nipInputs.forEach(nipInput => {
        const nipValue = nipInput.value.trim(); 
        if (nipValue !== '' && !/^\d+$/.test(nipValue)) allFilled = false;
    });

    // Cek File Size Step 1
    const fileInputs = document.querySelectorAll('#step1 .step1-file');
    fileInputs.forEach(fileInput => {
        if (fileInput.files.length > 0 && fileInput.files[0].size > 10000000) allFilled = false;
    });

    if (allFilled) {
        nextBtn.removeAttribute('disabled');
    } else {
        nextBtn.setAttribute('disabled', 'disabled');
    }
}


// ==========================================
// VALIDASI FINAL STEP 1 (SAAT KLIK NEXT)
// ==========================================
function validateStep1() {
    let isValid = true;
    const step1Inputs = document.querySelectorAll('#step1 .step1-required');
    
    // 1. Cek Field Kosong
    step1Inputs.forEach(input => {
        let isEmpty = input.type === 'file' ? input.files.length === 0 : input.value.trim() === '';
        if (isEmpty) {
            input.classList.add('input-error');
            if(input.type === 'file') input.closest('.custom-file-upload-new')?.classList.add('input-error');
            isValid = false;
        } else {
            input.classList.remove('input-error');
            if(input.type === 'file') input.closest('.custom-file-upload-new')?.classList.remove('input-error');
        }
    });

    // 2. Cek NIP Khusus (Hanya Angka)
    const nipInputs = document.querySelectorAll('#step1 .nip-input');
    nipInputs.forEach(nipInput => {
        const nipValue = nipInput.value.trim(); 
        const nipError = nipInput.nextElementSibling;
        if (nipValue !== '' && !/^\d+$/.test(nipValue)) { 
            nipInput.classList.add('input-error'); 
            if(nipError) nipError.style.display = 'block'; 
            isValid = false; 
        } else { 
            if(nipError && nipValue !== '') nipError.style.display = 'none'; 
        }
    });

    // 3. Cek Ukuran File (Maks 10MB)
    const fileInputs = document.querySelectorAll('#step1 .step1-file');
    fileInputs.forEach(fileInput => {
        if (fileInput.files.length > 0) {
            const fileSize = fileInput.files[0].size; 
            const fileError = fileInput.closest('td') ? fileInput.nextElementSibling : fileInput.closest('.mb-0')?.querySelector('.file-size-error');
            if (fileSize > 10000000) { 
                fileInput.classList.add('input-error'); 
                fileInput.closest('.custom-file-upload-new')?.classList.add('input-error'); 
                if(fileError) fileError.style.display = 'block'; 
                isValid = false; 
            } else { 
                if(fileError) fileError.style.display = 'none'; 
            }
        }
    });

    if (isValid) { 
        goToStep(2); 
    } else {
        // Scroll otomatis ke card yang belum terisi
        const firstError = document.querySelector('#step1 .input-error');
        if(firstError) {
            firstError.closest('.personnel-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}


// ==========================================
// NAVIGASI STEP
// ==========================================
function goToStep(stepNumber) {
    document.querySelectorAll('.form-step').forEach(step => { step.style.display = 'none'; step.classList.remove('active-step'); });
    const targetStep = document.getElementById('step' + stepNumber);
    if (targetStep) { targetStep.style.display = 'block'; targetStep.classList.add('active-step'); }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
