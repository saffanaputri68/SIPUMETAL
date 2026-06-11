async function submitFormData() {
    const formData = new FormData();

    // A. Data UML
    formData.append('nama', document.getElementById('nama').value);
    formData.append('jabatan', document.getElementById('jabatan').value);
    formData.append('dinas', document.getElementById('dinas').value);
    formData.append('email', document.getElementById('email').value);
    
    // Peraturan
    formData.append('nomorPeraturan', document.getElementById('nomorPeraturan').value);
    formData.append('tanggalPeraturan', document.getElementById('tanggalPeraturan').value);
    formData.append('judulPeraturan', document.getElementById('judulPeraturan').value);
    formData.append('nomenklatur', document.getElementById('nomenklatur').value);
    formData.append('pasal', document.getElementById('pasal').value);

    // B. Personel
    formData.append('pns', document.getElementById('pns').value);
    formData.append('pppk', document.getElementById('pppk').value);

    // C. SUML
    formData.append('panjang_standar', document.getElementById('panjang_standar').value);
    formData.append('panjang_suml', document.getElementById('panjang_suml').value);
    formData.append('volume_standar', document.getElementById('volume_standar').value);
    formData.append('volume_suml', document.getElementById('volume_suml').value);
    formData.append('massa_standar', document.getElementById('massa_standar').value);
    formData.append('massa_suml', document.getElementById('massa_suml').value);
    formData.append('waktu_standar', document.getElementById('waktu_standar').value);
    formData.append('waktu_suml', document.getElementById('waktu_suml').value);
    formData.append('pendukung_standar', document.getElementById('pendukung_standar').value);
    formData.append('pendukung_suml', document.getElementById('pendukung_suml').value);

    // File Upload
    formData.append('filePeraturan', document.getElementById('filePeraturan').files[0]);
    formData.append('fotoTera', document.getElementById('fotoTera').files[0]);
    formData.append('fotoPenyimpanan', document.getElementById('fotoPenyimpanan').files[0]);

    try {
        const response = await fetch('http://localhost:5000/api/submit', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();
        
        if (response.ok) {
            alert("✅ Data berhasil disimpan!");
            window.location.reload();
        } else {
            alert("❌ Gagal: " + result.message);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Gagal terhubung ke server backend. Pastikan Flask sudah jalan.");
    }
}