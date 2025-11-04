SOAL No 1. Melakukan Auth:
Pertama menggunakan method POST, membuka pilihan Body lalu isi dengan Username dan Password. Setelah itu akan muncul Token yang bisa dipakai
![Auth](https://github.com/user-attachments/assets/e6500032-902f-4303-bcc9-2b4006ec2bd4)
Masukkan Token itu ke dalam bagian Authorization lalu ada tabel Auth Type, pilih bearer token dan masukkan Token/Code kedalam tabel baru yang muncul

SOAL No 2. Menambah Data Pengguna:
Menggunakan method POST, lalu isi dengan http://localhost:8000/user. Dikarenakan tujuannya adalah menambah Data Pengguna, pergi ke menu Body lalu isi dengan name, username, password,  dan role
![Menambah](https://github.com/user-attachments/assets/bd18306e-cf4c-4a57-b58b-fc7df05d47f7)
dengan begini, Data akan bertambah sesuai dengan nama, username dan password yang baru. ID tidak ditambah karena sudah memakai codingan yang akan menambah ID sendiri sesuai dengan barisan, contoh. Dari 1 ke 2, dari 2 ke 3 dan seterusnya

SOAL No 3. Mengubah Data Pengguana:
Kali ini menggunakan method PUT dikarenakan ingin mengubah/mengupdate data yang sudah tersedia. masukkan http://localhost:8000/user/SESUAI DENGAN ID YANG INGIN KAMU UBAH. Lalu mulailah mengganti bisa dari Nama, Username, Password
![Put User](https://github.com/user-attachments/assets/fc47c02c-364d-404e-872c-03b7be300f10)
Tekan Send lalu Data yang sebelumnya akan berubah

SOAL No 4. Mengambil Data Pengguna:
Kita akan mengambil data pengguna dengan cara menggunakan ID. Caranya mudah sekali, tinggal gunakan Method GET lalu isi http://localhost:8000/user/DATA YANG INGIN ANDA AMBIL. Pastikan data yang ingin anda ambil ada/exist di userList
![GET BY ID](https://github.com/user-attachments/assets/cb7a330e-4af6-4fe8-a304-1a030e2563b1)
Disini saya mengamambil Data dari ID Nomor 1. Dengan begitu semua data yang ada di ID 1 akan terlihat sepenuhnya, mulai dari nama, username, password, dan role

SOAL No 5. Pencatatan Presensi:
Gunakan Method POST lalu pergi ke Body untuk menambah user_id, date, time, dan status. Status bisa diisi dengan hadir, izin, sakit, dan alpa
![POST Attendance](https://github.com/user-attachments/assets/1e2673d9-4921-41a2-9f5b-965ffab96045)
Dengan begini, data presensi baru akan ditambahkan sesuai dengan yang telah diisi sebelumnya

SOAL No 6. Melihat Riwayat Presensi:
Gunakan Method GET lalu masukkan http://localhost:8000/attendance/ID YANG INGIN DI AMBIL. Contoh
![History Attendance](https://github.com/user-attachments/assets/60c21921-7734-4804-ab3d-551c667af603)
Digambar itu, saya mengambil dari ID 2. Maka semua hal yang berkaitan dengan ID 2 akan ditampilkan semuanya

SOAL No 7. Analisis Kehadiran:
Kita akan mengambil Analisis presensi user menggunakan Summary. Pilih method GET lalu masukkan http://localhost:8000/attendance/summary/ID YANG INGIN DIMASUKKAN.
![Summary Attendance](https://github.com/user-attachments/assets/9cba9a5a-fbf5-4ea1-b952-ef66c28d24ce)
Disini saya ingin melihat analisis dari data nomor 2. Seluruh analisis mengenai Hadir, Izin, Sakit, dan Alpa akan muncul. Seperti yag bisa dilihat di gambar: Hadir 6 kali, Izin 0/tidak pernah, Sakit 2 kali, Alpa 0/tidak pernah

SOAL No 8. Analisis Tingkat Kehadiran:
Gunakan Method POST lalu isi dengan http://localhost:8000/attendance/analysis. Masuk ke bagian Body lalu isi start_date, end_date, dan group_by.
![jpg](https://github.com/user-attachments/assets/ee6be507-59a9-4ce8-b470-050e1d6ce6db)
Saya mengambil Group user saja. Disitu akan ditampilkan seluruh analisis tingkat kehadiran
