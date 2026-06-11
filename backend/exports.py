import os
import pandas as pd
from database import db
from models import Submission
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle
from config import Config

def export_excel():
    data = Submission.query.order_by(Submission.created_at.desc()).all()
    df = pd.DataFrame([{
        'ID': d.id, 'Nama': d.nama, 'Jabatan': d.jabatan, 'Dinas': d.dinas,
        'Email': d.email, 'PNS': d.pns, 'PPPK': d.pppk, 
        'Panjang (Standar)': d.panjang_standar, 'Panjang (SUML)': d.panjang_suml,
        'Volume (Standar)': d.volume_standar, 'Volume (SUML)': d.volume_suml
    } for d in data])

    filepath = os.path.join(Config.EXPORT_FOLDER, 'excel', 'Penilaian_UML.xlsx')
    df.to_excel(filepath, index=False)
    return filepath

def export_pdf():
    data = Submission.query.order_by(Submission.created_at.desc()).all()
    filepath = os.path.join(Config.EXPORT_FOLDER, 'pdf', 'Penilaian_UML.pdf')
    
    doc = SimpleDocTemplate(filepath, pagesize=A4)
    elements = []
    
    table_data = [['ID', 'Nama', 'Dinas', 'PNS', 'Panjang Std', 'Panjang SUML']]
    for d in data:
        table_data.append([str(d.id), d.nama, d.dinas, d.pns, d.panjang_standar, d.panjang_suml])

    table = Table(table_data)
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    
    elements.append(table)
    doc.build(elements)
    return filepath