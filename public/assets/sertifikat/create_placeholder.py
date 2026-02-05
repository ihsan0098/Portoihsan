#!/usr/bin/env python3
"""
Script untuk membuat placeholder sertifikat images
"""

from PIL import Image, ImageDraw, ImageFont
import os

# Folder untuk sertifikat
sertifikat_dir = "/Users/falyanzurilihsan/Downloads/portofolio-main/public/assets/sertifikat"

# Data sertifikat
sertifikats = [
    {
        "name": "Ihsan-Creative Direction",
        "issuer": "Dicoding Academy",
        "filename": "sertifikat1.jpg",
        "color": "#3B82F6"
    },
    {
        "name": "Machine Learning Specialization",
        "issuer": "Google/Coursera",
        "filename": "sertifikat2.jpg",
        "color": "#10B981"
    },
    {
        "name": "AWS Cloud Practitioner",
        "issuer": "Amazon Web Services",
        "filename": "sertifikat3.jpg",
        "color": "#F59E0B"
    },
    {
        "name": "React Native Development",
        "issuer": "Meta/Facebook",
        "filename": "sertifikat4.jpg",
        "color": "#8B5CF6"
    },
    {
        "name": "UI/UX Design Fundamentals",
        "issuer": "Adobe",
        "filename": "sertifikat5.jpg",
        "color": "#EF4444"
    },
    {
        "name": "Data Science with Python",
        "issuer": "IBM/Coursera",
        "filename": "sertifikat6.jpg",
        "color": "#06B6D4"
    }
]

def create_sertifikat_placeholder(sertifikat_data):
    """Membuat placeholder sertifikat"""
    
    # Ukuran gambar
    width, height = 800, 600
    
    # Buat gambar baru dengan warna background
    image = Image.new('RGB', (width, height), sertifikat_data["color"])
    draw = ImageDraw.Draw(image)
    
    # Tambahkan border
    border_width = 20
    draw.rectangle([10, 10, width-10, height-10], outline="white", width=border_width)
    
    # Tambahkan teks
    try:
        # Coba gunakan font default
        title_font = ImageFont.load_default()
        subtitle_font = ImageFont.load_default()
    except:
        # Jika tidak ada font, gunakan default
        title_font = ImageFont.load_default()
        subtitle_font = ImageFont.load_default()
    
    # Hitung posisi teks
    title_lines = sertifikat_data["name"].split(" ")
    title_text = "\n".join(title_lines)
    
    # Hitung ukuran teks
    title_bbox = draw.textbbox((0, 0), title_text, font=title_font)
    title_width = title_bbox[2] - title_bbox[0]
    title_height = title_bbox[3] - title_bbox[1]
    
    subtitle_bbox = draw.textbbox((0, 0), sertifikat_data["issuer"], font=subtitle_font)
    subtitle_width = subtitle_bbox[2] - subtitle_bbox[0]
    
    # Posisi teks
    title_x = (width - title_width) // 2
    title_y = height // 2 - 100
    
    subtitle_x = (width - subtitle_width) // 2
    subtitle_y = title_y + title_height + 40
    
    # Gambar teks dengan outline
    for dx, dy in [(-1,-1), (-1,1), (1,-1), (1,1)]:
        draw.text((title_x + dx, title_y + dy), title_text, font=title_font, fill="black")
        draw.text((subtitle_x + dx, subtitle_y + dy), sertifikat_data["issuer"], font=subtitle_font, fill="black")
    
    # Gambar teks utama
    draw.text((title_x, title_y), title_text, font=title_font, fill="white")
    draw.text((subtitle_x, subtitle_y), sertifikat_data["issuer"], font=subtitle_font, fill="white")
    
    # Tambahkan teks "CERTIFICATE"
    cert_bbox = draw.textbbox((0, 0), "CERTIFICATE OF COMPLETION", font=subtitle_font)
    cert_width = cert_bbox[2] - cert_bbox[0]
    cert_x = (width - cert_width) // 2
    cert_y = 50
    
    for dx, dy in [(-1,-1), (-1,1), (1,-1), (1,1)]:
        draw.text((cert_x + dx, cert_y + dy), "CERTIFICATE OF COMPLETION", font=subtitle_font, fill="black")
    
    draw.text((cert_x, cert_y), "CERTIFICATE OF COMPLETION", font=subtitle_font, fill="white")
    
    # Tambahkan tanggal
    date_bbox = draw.textbbox((0, 0), "Issued: 2024", font=subtitle_font)
    date_width = date_bbox[2] - date_bbox[0]
    date_x = (width - date_width) // 2
    date_y = height - 100
    
    for dx, dy in [(-1,-1), (-1,1), (1,-1), (1,1)]:
        draw.text((date_x + dx, date_y + dy), "Issued: 2024", font=subtitle_font, fill="black")
    
    draw.text((date_x, date_y), "Issued: 2024", font=subtitle_font, fill="white")
    
    return image

def main():
    """Main function"""
    print("Membuat placeholder sertifikat...")
    
    # Buat folder jika belum ada
    os.makedirs(sertifikat_dir, exist_ok=True)
    
    # Buat setiap sertifikat
    for sertifikat in sertifikats:
        print(f"Membuat {sertifikat['filename']}...")
        
        # Buat placeholder
        image = create_sertifikat_placeholder(sertifikat)
        
        # Simpan gambar
        output_path = os.path.join(sertifikat_dir, sertifikat["filename"])
        image.save(output_path, "JPEG", quality=90)
        
        print(f"Selesai: {output_path}")
    
    print(f"\nSemua sertifikat placeholder telah dibuat di: {sertifikat_dir}")
    print("Files yang dibuat:")
    for sertifikat in sertifikats:
        print(f"- {sertifikat['filename']}")

if __name__ == "__main__":
    main()
