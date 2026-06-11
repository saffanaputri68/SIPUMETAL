function validateForm() {
    const form = document.getElementById('umlForm');
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
        alert("Data wajib diisi dengan lengkap!");
        return false;
    }
    return true;
}