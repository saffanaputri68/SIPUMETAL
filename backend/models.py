from database import db

class Submission(db.Model):
    __tablename__ = 'submissions'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    
    # A. Data UML
    nama = db.Column(db.String(100), nullable=False)
    jabatan = db.Column(db.String(100), nullable=False)
    dinas = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    
    # Peraturan
    nomor_peraturan = db.Column(db.String(50))
    tanggal_peraturan = db.Column(db.String(50))
    judul_peraturan = db.Column(db.String(200))
    nomenklatur = db.Column(db.String(100))
    pasal = db.Column(db.String(100))
    file_peraturan = db.Column(db.String(200))
    
    # B. Personel
    pns = db.Column(db.String(50))
    pppk = db.Column(db.String(50))
    
    # C. SUML
    panjang_standar = db.Column(db.String(50))
    panjang_suml = db.Column(db.String(50))
    volume_standar = db.Column(db.String(50))
    volume_suml = db.Column(db.String(50))
    massa_standar = db.Column(db.String(50))
    massa_suml = db.Column(db.String(50))
    waktu_standar = db.Column(db.String(50))
    waktu_suml = db.Column(db.String(50))
    pendukung_standar = db.Column(db.String(50))
    pendukung_suml = db.Column(db.String(50))
    
    # D & E
    foto_tera = db.Column(db.String(200))
    foto_penyimpanan = db.Column(db.String(200))
    
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())