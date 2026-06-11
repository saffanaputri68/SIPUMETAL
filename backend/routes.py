from flask import Blueprint, request, jsonify, send_file
from database import db
from models import Submission
from exports import export_excel, export_pdf
from werkzeug.utils import secure_filename
from config import Config
import os

api = Blueprint('api', __name__)

@api.route('/api/submit', methods=['POST'])
def submit_data():
    try:
        data = Submission(
            nama=request.form.get('nama'),
            jabatan=request.form.get('jabatan'),
            dinas=request.form.get('dinas'),
            email=request.form.get('email'),
            nomor_peraturan=request.form.get('nomorPeraturan'),
            tanggal_peraturan=request.form.get('tanggalPeraturan'),
            judul_peraturan=request.form.get('judulPeraturan'),
            nomenklatur=request.form.get('nomenklatur'),
            pasal=request.form.get('pasal'),
            pns=request.form.get('pns'),
            pppk=request.form.get('pppk'),
            panjang_standar=request.form.get('panjang_standar'),
            panjang_suml=request.form.get('panjang_suml'),
            volume_standar=request.form.get('volume_standar'),
            volume_suml=request.form.get('volume_suml'),
            massa_standar=request.form.get('massa_standar'),
            massa_suml=request.form.get('massa_suml'),
            waktu_standar=request.form.get('waktu_standar'),
            waktu_suml=request.form.get('waktu_suml'),
            pendukung_standar=request.form.get('pendukung_standar'),
            pendukung_suml=request.form.get('pendukung_suml')
        )

        files_to_save = {
            'filePeraturan': 'file_peraturan',
            'fotoTera': 'foto_tera',
            'fotoPenyimpanan': 'foto_penyimpanan'
        }

        for file_key, db_column in files_to_save.items():
            if file_key in request.files:
                file = request.files[file_key]
                if file.filename != '':
                    filename = secure_filename(file.filename)
                    filepath = os.path.join(Config.UPLOAD_FOLDER, filename)
                    file.save(filepath)
                    setattr(data, db_column, filename)

        db.session.add(data)
        db.session.commit()
        
        return jsonify({"message": "Data dan file berhasil disimpan!"}), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"message": str(e)}), 500

@api.route('/api/export/excel', methods=['GET'])
def get_excel():
    try:
        filepath = export_excel()
        return send_file(filepath, as_attachment=True)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@api.route('/api/export/pdf', methods=['GET'])
def get_pdf():
    try:
        filepath = export_pdf()
        return send_file(filepath, as_attachment=True)
    except Exception as e:
        return jsonify({"error": str(e)}), 500