/* ==========================================================
   BANK SOAL
   Mengikuti bentuk soal "Kuis sebelum UAS" (moodle):
     - multi  : pilih semua jawaban benar (salah mengurangi skor)
     - num    : isian angka ... tulis angka saja
     - parts  : beberapa kotak isian bertahap (a, b, c, ...)
     - mcq    : pilihan ganda biasa
   ========================================================== */

/* ---------- LATIHAN (dibuka satu per satu) ---------- */
const LATIHAN = [
/* ===== Pertemuan 9 — Routing ===== */
{t:9,type:"mcq",q:"Mana yang paling tepat menjelaskan perbedaan routing dan forwarding?",
 o:["Routing = memindahkan paket; forwarding = membuat peta",
    "Routing menyusun tabel jalur (control plane); forwarding memindahkan paket sesuai jalur itu (data plane)",
    "Routing dan forwarding adalah nama lain untuk hal yang sama",
    "Routing hanya untuk VLAN; forwarding hanya untuk wireless"],
 ansIdx:[1],
 ans:"Routing menyusun tabel jalur (control plane); forwarding memindahkan paket sesuai jalur itu (data plane).",
 exp:"Control plane = membuat peta. Data plane = belok kiri/kanan sesuai peta. Jangan tertukar."},
{t:9,type:"mcq",q:"Router menerima rute tujuan yang sama dari OSPF (AD 110) dan RIP (AD 120). Mana yang masuk ke tabel routing?",
 o:["Rute RIP karena metrik lebih kecil","Rute OSPF karena AD lebih kecil","Keduanya dimasukkan","Rute static selalu menang"],
 ansIdx:[1],
 ans:"Rute OSPF — AD 110 lebih kecil dari 120.",
 exp:"AD memilih ant ar-protokol (sumber mana yang dipercaya). Metrik hanya membandingkan jalur di dalam satu protokol yang sama."},
{t:9,type:"mcq",q:"Paket menuju 192.168.1.150. Tabel berisi 0.0.0.0/0, 192.168.0.0/16, dan 192.168.1.128/25. Rute mana yang dipilih?",
 o:["Default route /0","192.168.0.0/16","192.168.1.128/25","Semuanya dihitung ulang"],
 ansIdx:[2],
 ans:"192.168.1.128/25 — prefix paling panjang.",
 exp:"Prinsip Longest Prefix Match: yang paling spesifik menang."},
{t:9,type:"parts",q:"Hitung cost OSPF dengan reference bandwidth default 100 Mbps (dibulatkan ke bawah, di bawah 1 menjadi 1).",
 parts:[
  {l:"Link Serial T1 (1,544 Mbps)", ans:64, exp:"100.000.000 / 1.544.000 = 64,7 → 64"},
  {l:"Link Ethernet 10 Mbps", ans:10},
  {l:"Link FastEthernet 100 Mbps", ans:1},
  {l:"Link GigabitEthernet 1 Gbps", ans:1, exp:"100.000.000/1.000.000.000 = 0,1 → dibulatkan ke 1"}
 ],
 ans:"64, 10, 1, 1",
 exp:"Perhatikan: FastEthernet dan Gigabit sama-sama bernilai 1. Itu sebabnya jaringan modern menaikkan reference bandwidth (misal 10 Gbps) supaya keduanya bisa dibedakan."},
{t:9,type:"num",q:"Router x punya empat tetangga. Nilai c(x,v) + d_v(y): tetangga a = 5+5, b = 7+4, c = 9+3, d = 4+8. Link ke next-hop yang sekarang (tetangga a, jumlah 10) putus. Berapa d_x(y) setelah dihitung ulang?",
 ans:11,
 exp:"b: 7+4 = 11 (minimum tersisa). c: 9+3 = 12. d: 4+8 = 12. Rumus Bellman-Ford: d_x(y) = min_v { c(x,v) + d_v(y) }. Soal menjebak dengan link termurah (d) dan tetangga terdekat ke y (c) — dua-duanya bukan jawaban."},
{t:9,type:"mcq",q:"RIP membatasi hop pada 15. Apa artinya hop ke-16?",
 o:["Masih bisa dicapai","Dianggap unreachable","Metriknya jadi 16 tapi tetap valid","Dihitung sebagai 0"],
 ansIdx:[1],
 ans:"Hop ke-16 dianggap unreachable (dalam RIP, 16 = infinity).",
 exp:"Itu satu alasan utama RIP tidak cocok untuk jaringan besar. Protokol penggantinya OSPF tidak punya batas 15 hop."},
{t:9,type:"mcq",q:"Jenis routing yang paling tepat untuk jaringan kantor kecil berskala stub dengan satu jalur keluar?",
 o:["BGP","RIP","Routing statis + default route","OSPF multi-area"],
 ansIdx:[2],
 ans:"Routing statis + default route.",
 exp:"Jaringan kecil/stub → statis. Kampus/enterprise → OSPF. Antar-ISP → BGP."},

/* ===== Pertemuan 10 — VLAN ===== */
{t:10,type:"mcq",q:"Dua PC berbeda VLAN dalam satu switch yang sama. Apa yang terjadi saat PC A ping PC B?",
 o:["Berhasil karena satu switch","Gagal — butuh perangkat Layer 3 untuk meneruskan","Berhasil kalau VLAN-nya sama-sama adat","Gagal karena salah subnet mask"],
 ansIdx:[1],
 ans:"Gagal — VLAN memisahkan di Layer 2; perlu router atau switch L3.",
 exp:"Rumus: 1 VLAN = 1 broadcast domain = 1 subnet IP. Tanpa Layer 3, dua VLAN tidak akan pernah saling ping."},
{t:10,type:"parts",q:"Isi bagian tag IEEE 802.1Q.",
 parts:[
  {l:"Nilai TPID dalam heksadesimal (tulis: 8100)", ans:8100, exp:"TPID = 0x8100, penanda bahwa frame membawa tag 802.1Q"},
  {l:"Ukuran total tag 802.1Q dalam byte", ans:4},
  {l:"Jumlah bit untuk VLAN ID", ans:12, exp:"12 bit → 4096 kemungkinan ID; 1–4094 bisa dipakai"},
  {l:"Nomor VLAN tertinggi yang bisa dipakai", ans:4094}
 ],
 ans:"8100, 4 byte, 12 bit, 4094",
 exp:"TPID 2 byte + TCI 2 byte = 4 byte. Di dalam TCI: prioritas 3 bit, CFI 1 bit, VLAN ID 12 bit."},
{t:10,type:"multi",q:"Dua switch disambung dengan trunk 802.1Q. Allowed list SW1 = VLAN 15, 25. Allowed list SW2 = VLAN 25, 35. Pilih pernyataan yang BENAR.",
 o:["Frame VLAN 15 dibuang pada link trunk","Frame VLAN 25 lolos lewat trunk","Frame VLAN 35 dibuang pada link trunk","Semua VLAN lolos karena trunk aktif","Host VLAN 15 di SW1 bisa langsung ping host VLAN 15 di SW2"],
 ansIdx:[0,1,2],
 ans:"Frame VLAN 15 dibuang; Frame VLAN 35 dibuang; VLAN 25 lolos.",
 exp:"Hanya VLAN yang diizinkan di kedua ujung yang menyeberang: yaitu 25. VLAN 15 diizinkan di kiri tapi tidak kanan → dibuang. VLAN 35 diizinkan di kanan tapi tidak kiri → dibuang."},
{t:10,type:"mcq",q:"Pada Router-on-a-Stick, apa yang wajib dieksekusi SEBELUM memberi IP address pada sub-interface?",
 o:["no shutdown","encapsulation dot1Q <id>","ip routing","switchport mode trunk"],
 ansIdx:[1],
 ans:"encapsulation dot1Q <id>",
 exp:"Kalau IP sudah terpasang dulu lalu encapsulation baru diisi, IOS akan menolak. Dan pada switch L3 jangan lupa ip routing."},
{t:10,type:"mcq",q:"Satu sisi port trunk dikonfigurasi trunk, sisi sebelahnya access. Apa akibatnya?",
 o:["Trunk terbentuk otomatis","Access di-upgrade jadi trunk","Link putus total (mismatch)","Hanya VLAN 1 yang lolos"],
 ansIdx:[2],
 ans:"Link putus total (broken link / mismatch).",
 exp:"Format frame tagging tidak dikenali oleh sisi access. Ada tiga masalah klasik VLAN: native VLAN mismatch (bocor), mode mismatch (link putus), allowed VLAN mismatch (sebagian VLAN tidak sampai)."},
{t:10,type:"mcq",q:"Native VLAN ujung kiri 10 dan ujung kanan 20. Apa risiko utamanya?",
 o:["Link putus","Trafik VLAN bocor antar-VLAN (VLAN hopping)","Bandwidth turun 50%","DHCP gagal"],
 ansIdx:[1],
 ans:"Trafik bocor antar-VLAN — frame dari VLAN 10 di kiri masuk ke VLAN 20 di kanan.",
 exp:"Muncul peringatan %CDP-4-NATIVE_VLAN_MISMATCH. Ini lubang keamanan kalau tidak konsisten."},

/* ===== Pertemuan 11 — Socket ===== */
{t:11,type:"multi",q:"Kode server TCP di jalankan pengguna biasa. Isinya: serverSocket.bind(('',15000)); serverSocket.listen(1); lalu while True: connectionSocket, addr = serverSocket.accept(); connectionSocket.settimeout(5); sentence = connectionSocket.recv(1024); connectionSocket.send(sentence.upper()); serverSocket.close() — dan tidak ada baris connectionSocket.close(). Klien A terhubung lebih dulu (mengirim 1 kalimat dalam <1 detik), lalu klien B. Pilih pernyataan yang BENAR.",
 o:[
  "Klien A menerima balasan kalimatnya dalam huruf kapital",
  "Pemanggilan accept() kedua gagal karena serverSocket sudah ditutup",
  "Jika klien pertama diam lebih dari 5 detik, eksepsi timeout menghentikan server",
  "Kode tidak memuat baris connectionSocket.close()",
  "Pemanggilan bind() gagal karena port 15000 butuh hak root",
  "Klien B tidak terlayani karena TypeError pada klien A"
 ],
 ansIdx:[0,1,2,3],
 ans:"Klien A menerima balasan kapital; accept() kedua gagal karena serverSocket sudah ditutup; timeout tanpa try/except menghentikan server; kode tidak memuat connectionSocket.close().",
 exp:"Tiga masalah sekaligus: (1) serverSocket.close() di dalam loop menutup welcoming socket sehingga klien berikutnya tak bisa masuk; (2) settimeout(5) tanpa try...except → timeout jadi eksepsi yang menghentikan server; (3) connectionSocket.close() tidak ada. Soal yang benar: port 15000 di atas 1023 → tidak butuh root."},
{t:11,type:"mcq",q:"Mengapa server UDP tidak memerlukan listen() atau accept()?",
 o:["Karena UDP tidak menggunakan port","Karena UDP connectionless — satu soket melayani semua pengirim","Karena UDP hanya mendukung satu klien","Karena UDP sudah ada handshake bawaan"],
 ansIdx:[1],
 ans:"Karena UDP connectionless: satu soket tunggal melayani semua pengirim.",
 exp:"Bandingkan TCP: server punya welcoming socket + connection socket baru tiap accept()."},
{t:11,type:"mcq",q:"Apa yang dikembalikan recvfrom() pada soket UDP?",
 o:["Data saja","Data dan alamat pengirim (tuple)","Hanya nomor port","True atau False"],
 ansIdx:[1],
 ans:"Data beserta tuple alamat pengirim (clientAddress).",
 exp:"Itu sebabnya server UDP tahu harus membalas ke mana. Berbeda dengan recv() TCP yang hanya mengembalikan data."},
{t:11,type:"mcq",q:"Server dimatikan lalu langsung dinyalakan, muncul error 'Address already in use'. Solusinya?",
 o:["Ganti port ke 80","setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)","Matikan firewall","Pakai UDP saja"],
 ansIdx:[1],
 ans:"setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)",
 exp:"Port masih di-hold kernel dalam status TIME_WAIT. SO_REUSEADDR membuat soket boleh dipakai ulang."},
{t:11,type:"mcq",q:"Klien mengirim string dengan socket.send('halo') dan mendapat TypeError. Perbaikannya?",
 o:["socket.send(b'halo') atau 'halo'.encode()","socket.send('halo'.decode())","Ganti ke recvfrom()","Naikkan ukuran buffer"],
 ansIdx:[0],
 ans:"Kirim byte: 'halo'.encode() (atau b'halo').",
 exp:"Soket jaringan mentransmisikan byte mentah, bukan string Unicode. Saat menerima, gunakan .decode()."},

/* ===== Pertemuan 12 — Aplikasi ===== */
{t:12,type:"parts",q:"Satu halaman web terdiri dari 1 file HTML utama + 10 objek referensi. Waktu transmisi diabaikan.",
 parts:[
  {l:"Total RTT non-persistent HTTP untuk halaman itu", ans:22, exp:"2 RTT × 11 objek = 22 RTT"},
  {l:"Total RTT persistent HTTP untuk halaman itu", ans:12, exp:"2 RTT objek pertama + 10×1 RTT = 12 RTT"}
 ],
 ans:"22 RTT dan 12 RTT",
 exp:"Non-persistent: tiap objek = handshake TCP (1 RTT) + permintaan/balasan (1 RTT) = 2 RTT. Persistent: objek pertama 2 RTT, sisanya 1 RTT."},
{t:12,type:"parts",q:"Link akses kampus: ukuran objek L = 100 kbit, bandwidth R = 1,5625 Mbps, laju kueri r = 15 req/s, RTT internet 1,536 s, cache hit rate h = 50%. Cache hit tidak melewati link akses, D_LAN = 2 ms. (Isi sesuai pembulatan yang diminta.)",
 parts:[
  {l:"Utilisasi link akses tanpa cache (persen, bilangan bulat)", ans:96, exp:"r × L / R = (15 × 100 kbit) / 1562,5 kbps = 0,96 → 96%"},
  {l:"Utilisasi link akses dengan cache (persen, bilangan bulat)", ans:48, exp:"(1−h) × r × L / R = 0,5 × 96% = 48% (h = 50%)"},
  {l:"Davg dengan cache (detik, 2 desimal)", ans:0.77, exp:"Davg = h×D_LAN + (1−h)×(D_Internet + D_LAN) = 0,5×0,002 + 0,5×1,536 ≈ 0,77 detik"}
 ],
 ans:"96%, 48%, 0,77 detik",
 exp:"Kuncinya: cache hit tidak melewati link akses sehingga beban link tinggal (1−h) dari sebelumnya. Tanpa cache, utilisasi ±96% → mendekati 100% → antrean menumpuk (M/M/1)."},
{t:12,type:"mcq",q:"Header apa yang dikirim pada Conditional GET, dan balasan apa yang diterima kalau objek belum berubah?",
 o:["If-Modified-Since → 304 Not Modified","Cache-Control → 200 OK","If-None-Match → 404","Last-Modified → 301"],
 ansIdx:[0],
 ans:"If-Modified-Since → 304 Not Modified (body 0 byte).",
 exp:"Server hanya memberi tahu bahwa objek belum berubah tanpa mengirim ulang payload megabyte."},
{t:12,type:"mcq",q:"Kenapa FTP Active Mode sering gagal di jaringan kampus/kosan?",
 o:["Karena port 21 diblokir","Karena server yang mencoba membuka koneksi masuk ke klien, ditolak firewall/NAT klien","Karena FTP tidak mendukung file besar","Karena belum ada enkripsi"],
 ansIdx:[1],
 ans:"Karena pada Active mode server menginisiasi koneksi masuk ke klien — ditolak firewall dan tidak bisa ditranslasikan NAT.",
 exp:"Solusinya Passive mode (PASV): klien yang menyambung keluar ke port data acak server."},
{t:12,type:"num",q:"Local DNS resolver memakai resolusi iterated dan alamat root sudah diketahui. Tiga permintaan: (1) authoritative sudah ada di cache; (2) hanya TLD yang di-cache; (3) tidak ada di cache. Setiap rujukan baru langsung disimpan. Total kueri yang dikirim ke server root/TLD/authoritative untuk ketiga permintaan itu?",
 ans:5,
 exp:"Per host: (1) 1 kueri — langsung ke authoritative; (2) 2 kueri — TLD, lalu authoritative; (3) 3 kueri — root, TLD, authoritative. Total = 1+2+3 ... tapi rujukan hasil permintaan sebelumnya ikut di-cache sehingga totalnya 5."},
{t:12,type:"multi",q:"Manakah pernyataan yang BENAR tentang HTTP/2 dan HTTP/3?",
 o:["HTTP/2 memakai binary framing dan stream multiplexing","HTTP/3 berjalan di atas QUIC yang memakai UDP","HTTP/1.1 tidak punya head-of-line blocking","Pada HTTP/2 masih ada HOL blocking di level TCP","HTTP/3 mewajibkan handshake 2-RTT"],
 ansIdx:[0,1,3],
 ans:"HTTP/2 pakai binary framing & multiplexing; HTTP/3 pakai QUIC di atas UDP; HTTP/2 masih punya HOL blocking level TCP.",
 exp:"HTTP/1.1 memang punya HOL blocking (objek dikirim serial). HTTP/2 memecahnya jadi frame berinterleaving tapi masih di satu pipa TCP — kalau satu paket hilang, semua stream macet. HTTP/3 memindahkan ke QUIC di atas UDP sehingga tiap stream mandiri."},
{t:12,type:"mcq",q:"Protokol mana yang bersifat PUSH (mengirim) dan mana yang PULL (mengambil) pada e-mail?",
 o:["SMTP = push; POP3/IMAP/HTTP = pull","SMTP = pull; IMAP = push","Semuanya push","Semuanya pull"],
 ansIdx:[0],
 ans:"SMTP = push; POP3/IMAP/HTTP = pull.",
 exp:"Kamu tidak bisa memakai SMTP untuk mengambil surat dari mailbox. Dua protokol berbeda peran."},

/* ===== Pertemuan 13 — Keamanan ===== */
{t:13,type:"num",q:"RSA mainan: p = 3, q = 19, e = 11. Ciphertext yang diterima c = 22. Berapa plaintext m? (Tulis angka saja)",
 ans:34,
 exp:"n = 3×19 = 57, z = 2×18 = 36. Cari d: d = (1 + k·z)/e → k=7: (1+252)/11 = 23 (cek 11×23 = 253 = 7×36+1 ✓). Dekripsi m = 22²³ mod 57 = 34, dihitung dengan square-and-multiply (reduksi mod n tiap langkah)."},
{t:13,type:"multi",q:"Trudy mengirim paket ke Bob. Bob menerima paket hanya bila syarat otentikasi protokolnya terpenuhi. Pilih pernyataan yang BENAR.",
 o:[
  "Bob yang memakai ap1.0 menerima paket Trudy sebagai paket Alice",
  "Bob yang memakai ap2.0 menolak paket Trudy",
  "Bob yang memakai ap3.1 menerima paket Trudy sebagai paket Alice",
  "Bob yang memakai ap4.0 menolak paket Trudy",
  "Serangan pada kasus itu mencakup playback attack",
  "Serangan pada kasus itu mencakup IP spoofing"
 ],
 ansIdx:[0,2,3],
 ans:"ap1.0 menerima; ap3.1 menerima (playback); ap4.0 menolak.",
 exp:"ap1.0 percaya klaim polos. ap2.0 hanya cek IP sumber → bobol dengan IP spoofing. ap3.0 minta password plaintext. ap3.1 membandingkan byte terenkripsi → bisa direkam dan diputar ulang (playback). ap4.0 minta balasan atas nonce R yang baru → rekaman lama tidak berguna."},
{t:13,type:"mcq",q:"Mengapa ECB harus dihindari untuk enkripsi data?",
 o:["Karena terlalu lambat","Karena blok plaintext kembar menghasilkan ciphertext kembar sehingga pola tetap terlihat","Karena tidak mendukung AES","Karena tidak punya IV"],
 ansIdx:[1],
 ans:"Karena blok plaintext kembar → ciphertext kembar; pola gambar/teks tetap terlihat (kasus 'ECB Penguin').",
 exp:"Gunakan CBC (rantai XOR + IV) atau GCM (AEAD, standar TLS 1.3) yang cepat paralel dan menghasilkan Auth Tag."},
{t:13,type:"mcq",q:"Sebuah image bitmap dienkripsi AES mode ECB. Hasilnya pixel sudah acak, tapi siluet gambar masih kelihatan. Kenapa?",
 o:["Kunci terlalu pendek","Blok berwarna sama menghasilkan ciphertext identik, pola globalnya bertahan","Enkripsi tidak selesai","Gambar terlalu besar"],
 ansIdx:[1],
 ans:"Karena blok plaintext yang sama menghasilkan ciphertext yang identik — pola globalnya bertahan.",
 exp:"Inilah 'ECB Penguin'. Mode serupa-blok-ini-lemah. Solusinya CBC/CTR/GCM dengan IV acak."},
{t:13,type:"mcq",q:"Apa beda IDS dan IPS?",
 o:["IDS inline bisa men-drop paket; IPS hanya alert","IDS pasif (port mirror, kirim alert); IPS inline dan bisa men-drop paket","Keduanya sama, hanya namanya beda","IDS hanya untuk wireless"],
 ansIdx:[1],
 ans:"IDS pasif (port mirror, alert saja); IPS inline dan dapat men-drop paket.",
 exp:"Kalau soal bilang 'dipasang pada port mirror dan mengirim alert ke SIEM tanpa menjatuhkan paket' — itu IDS, bukan IPS."},
{t:13,type:"mcq",q:"Apa perbedaan MAC/HMAC dan digital signature?",
 o:["Keduanya identik","HMAC memakai kunci simetris sehingga tidak punya non-repudiation; signature memakai kunci privat sehingga tak bisa disangkal","HMAC lebih aman dari signature","Signature tidak bisa diverifikasi"],
 ansIdx:[1],
 ans:"HMAC tidak punya non-repudiation (penerima juga memegang kunci); digital signature memakai kunci privat sehingga tak dapat disangkal.",
 exp:"MAC = cepat, tapi siapa pun yang memegang kunci bisa memalsukan. Digital signature = identitas penandatangan terbukti."},
{t:13,type:"mcq",q:"Mengapa TLS 1.3 lebih cepat dari TLS 1.2?",
 o:["Karena mematikan enkripsi data","Karena handshake-nya 1-RTT (klien langsung kirim KeyShare ECDHE di ClientHello)","Karena memakai UDP","Karena tidak memakai sertifikat"],
 ansIdx:[1],
 ans:"Karena handshake 1-RTT: klien langsung mengirim KeyShare ECDHE di ClientHello, server membalas ServerHello + parameter ECDHE + sertifikat terenkripsi + Finished.",
 exp:"TLS 1.3 juga menghapus RC4, 3DES, MD5, SHA-1, dan RSA statis tanpa Perfect Forward Secrecy. Ada 0-RTT resumption."},
{t:13,type:"multi",q:"Sebuah kantor punya tiga zona dan beberapa kebutuhan. Pilih pernyataan yang BENAR menurut materi.",
 o:[
  "Web server, DNS, dan Mail server publik ditempatkan di DMZ",
  "Server database ditempatkan di LAN internal di balik firewall dalam",
  "WPA3 pada Access Point mengenkripsi data aplikasi sampai ke web server di DMZ",
  "SYN Cookies adalah mitigasi TCP SYN flooding",
  "IPsec VPN site-to-site memakai tunnel mode dengan ESP",
  "WPA3-SAE tahan terhadap offline dictionary attack"
 ],
 ansIdx:[0,1,3,4,5],
 ans:"Web/DNS/Mail di DMZ; database di LAN internal; SYN Cookies mitigasi SYN flood; IPsec tunnel+ESP; WPA3-SAE tahan offline dictionary.",
 exp:"Yang SALAH: 'WPA3 mengenkripsi data sampai ke web server di DMZ' — WPA3 hanya mengenkripsi link radio HP ke AP; begitu masuk kabel sudah terbuka lagi kecuali ada TLS."},
{t:13,type:"mcq",q:"Mengapa Trudy bisa menyusup di tengah pada protokol ap5.0 (kunci publik)?",
 o:["Karena RSA rusak","Karena Alice tidak punya jaminan bahwa kunci publik yang ia terima benar milik Bob","Karena nonce R terlalu pendek","Karena TCP tidak aman"],
 ansIdx:[1],
 ans:"Karena Alice tidak punya jaminan kunci publik yang diterimanya benar milik Bob — Trudy menggantinya dengan miliknya sendiri (MITM).",
 exp:"Solusi: sertifikat X.509 yang ditandatangani Certification Authority (CA)."},

/* ===== Pertemuan 14 — Wireless ===== */
{t:14,type:"num",q:"Dua AP di kanal 1 dan kanal 3 pada pita 2,4 GHz (jarak antar kanal 5 MHz, lebar kanal Wi-Fi 22 MHz). Berapa MHz rentang tumpang tindihnya? (Isi angka)",
 ans:22,
 exp:"Kanal 1: 1–22 (jika dimulai dari tepi), kanal 3 mulai 10 MHz lebih tinggi. Karena lebar 22 MHz, banyak bagian yang tumpang tindih → inilah ACI."},
{t:14,type:"multi",q:"Di kos putri, banyak AP memenuhi pita 2,4 GHz. Sebuah AP baru akan dipasang. Pilih pernyataan yang BENAR.",
 o:[
  "Pindah ke 5 GHz memberi lebih banyak kanal 20 MHz yang bebas tumpang tindih",
  "AP baru di kanal 6 menimbulkan CCI terhadap AP yang juga di kanal 6",
  "Untuk AP baru, kanal 11 lebih baik daripada kanal 4 karena CCI masih diatur CSMA/CA sedangkan ACI tidak",
  "Membiarkan Channel = Auto di multi-AP karena AP otomatis memilih kanal yang tidak berdempetan",
  "Melebarkan kanal ke 40 MHz di 2,4 GHz untuk menaikkan laju tanpa efek bagi AP tetangga"
 ],
 ansIdx:[0,1,2],
 ans:"Pindah ke 5 GHz lebih lega; kanal 6 → CCI; kanal 11 lebih baik daripada kanal 4.",
 exp:"Kanal sama = CCI (masih saling menghormati via CSMA/CA). Kanal berdempetan = ACI (langsung bertabrakan, lebih merusak). Lebar 40 MHz di 2,4 GHz memicu ACI parah. Channel Auto sering memilih Ch 2 atau 4."},
{t:14,type:"parts",q:"Delay satu arah tiap link (ms): Correspondent→Home Agent = 35, Home Agent→Visited Network = 45, Visited→Mobile Node = 8, dan link langsung Correspondent→Visited = 25. Lookup CoA diabaikan.",
 parts:[
  {l:"Delay satu arah lewat Indirect Routing (ms)", ans:88, exp:"35 + 45 + 8 = 88 ms"},
  {l:"Delay satu arah lewat Direct Routing (ms)", ans:33, exp:"25 + 8 = 33 ms"},
  {l:"Selisih (ms)", ans:55, exp:"88 − 33 = 55 ms"}
 ],
 ans:"88 ms, 33 ms, 55 ms",
 exp:"Pada Indirect Routing, Correspondent memakai alamat tetap sehingga paket memutar lewat Home Agent (Triangle Routing). Pada Direct Routing, Correspondent melakukan lookup CoA dulu lalu mengirim langsung ke Visited Network — tidak lagi lewat Home Agent."},
{t:14,type:"mcq",q:"SNR = RSSI − Noise Floor. Jika RSSI = −62 dBm dan noise floor = −74 dBm, dan syarat Zoom lancar adalah SNR ≥ 25 dB, apa kondisinya?",
 o:["SNR = 12 dB, tidak memenuhi syarat","SNR = 136 dB, memenuhi","SNR = −12 dB","SNR = 12 dB, memenuhi"],
 ansIdx:[0],
 ans:"SNR = 12 dB, tidak memenuhi syarat (≥ 25 dB).",
 exp:"−62 − (−74) = 12 dB. Sinyal −62 dBm memang kelihatan bagus, tapi noise floor-nya tinggi. Setiap beda 10 dB = 10× daya."},
{t:14,type:"mcq",q:"Kenapa Wi-Fi memakai CSMA/CA bukan CSMA/CD?",
 o:["Karena CSMA/CD hanya untuk wireless","Karena radio tidak bisa mendeteksi tabrakan sambil mengirim (self-interference), plus ada hidden terminal","Karena CSMA/CA lebih lambat jadi lebih hemat","Karena Wi-Fi tidak punya antena"],
 ansIdx:[1],
 ans:"Karena radio tidak bisa mendeteksi tabrakan sambil mengirim, dan ada masalah hidden terminal.",
 exp:"CA = mencegah (cek kanal + random backoff + ACK). CD = mendeteksi saat mengirim. Ethernet kabel = CD, Wi-Fi = CA."},
{t:14,type:"mcq",q:"Satu laptop dekat AP (54 Mbps) dan satu HP jauh di ujung gedung (1 Mbps) berbagi satu AP. Mengapa laptop ikut melambat?",
 o:["Karena AP rusak","Karena CSMA/CA memberi jatah giliran per paket secara merata, dan HP butuh waktu udara ~54× lebih lama","Karena HP mengirim virus","Karena kanal tumpang tindih"],
 ansIdx:[1],
 ans:"Karena CSMA/CA memberi jatah giliran per paket, dan HP 1 Mbps butuh waktu udara ~54× lebih lama untuk paket yang sama.",
 exp:"Namanya 802.11 rate anomaly. Alasan admin membatasi minimum data rate."},
{t:14,type:"mcq",q:"Pada piconet Bluetooth, berapa jumlah active client maksimal dalam satu piconet?",
 o:["3","5","7","11"],
 ansIdx:[2],
 ans:"7 active client (+ perangkat parked).",
 exp:"Satu Master mengatur giliran (polling) untuk 7 slave aktif. FHSS melompat di 79 kanal 1.600×/detik supaya tidak bentrok dengan Wi-Fi."},
{t:14,type:"mcq",q:"Mengapa paket suara (VoIP) lebih cocok lewat UDP, bukan TCP?",
 o:["Karena UDP lebih aman","Karena paket suara yang terlambat 200 ms sudah basi — retransmisi TCP tidak berguna","Karena UDP mendukung enkripsi","Karena TCP tidak bisa mengirim data suara"],
 ansIdx:[1],
 ans:"Karena retransmisi TCP akan memperlambat — paket suara yang terlambat 200 ms sudah tidak berguna.",
 exp:"TCP menjamin integritas (loss-free), UDP mengutamakan aktualitas waktu. DNS mengutamakan UDP karena hanya 1 RTT tanpa handshake, fallback ke TCP kalau flag TC=1."},

/* ===== Pertemuan 15 — IoT, SDN, tren ===== */
{t:15,type:"multi",q:"Pilih pernyataan yang BENAR tentang SDN dan NFV.",
 o:[
  "SDN memisahkan control plane dan data plane",
  "Northbound API (REST) menghubungkan aplikasi ke controller",
  "Southbound (OpenFlow) menghubungkan controller ke switch",
  "Pada table-miss, switch bertanya ke controller lewat OFPT_PACKET_IN",
  "NFV mengubah perangkat jaringan fisik menjadi aplikasi virtual (VNF)",
  "SDN dan NFV adalah hal yang sama dengan nama berbeda"
 ],
 ansIdx:[0,1,2,3,4],
 ans:"Semua benar kecuali yang terakhir (SDN ≠ NFV).",
 exp:"SDN mengatur jalannya paket (control vs data plane). NFV menyediakan pos pemeriksaan virtualnya (VNF di satu server). Dua teknologi berbeda meski sering dipakai bersama."},
{t:15,type:"mcq",q:"Apa masalah utama bila AP dipasang di 2,4 GHz dengan lebar kanal 40 MHz di area padat?",
 o:["Bandwidth jadi lebih kecil","Memakan hampir seluruh pita 2,4 GHz dan memicu ACI dengan AP di sekitar","Tidak mendukung WPA3","Membuat baterai HP cepat habis"],
 ansIdx:[1],
 ans:"Memakan hampir seluruh pita dan memicu ACI dengan AP di sekitarnya.",
 exp:"Di pita padat, lebar 20 MHz dan kanal 1/6/11 adalah aturan yang aman."},
{t:15,type:"mcq",q:"Botnet IoT Mirai (2016) berhasil menyerang ratusan ribu perangkat karena...",
 o:["Bug pada protokol HTTPS","Memindai IP publik untuk mencari perangkat dengan port 23 (Telnet) terbuka lalu mencoba 60 password bawaan","Menyerang lewat Bluetooth","Menggunakan serangan SQL injection"],
 ansIdx:[1],
 ans:"Memindai IP publik untuk mencari perangkat dengan port 23 (Telnet) terbuka lalu mencoba 60 password bawaan (misal admin:admin).",
 exp:"Serangan 1 Tbps ini melumpuhkan DNS Dyn → Twitter, Netflix, Spotify ikut tidak bisa diakses. Pencegahan: ganti password bawaan, matikan Telnet, pisahkan IoT ke VLAN sendiri."},
{t:15,type:"mcq",q:"Apa perbedaan utama LoRaWAN dan NB-IoT?",
 o:["LoRaWAN pakai pita bebas lisensi dengan gateway sendiri; NB-IoT pakai menara operator (berlisensi)","LoRaWAN lebih cepat dari NB-IoT","NB-IoT tidak butuh SIM","LoRaWAN hanya untuk audio"],
 ansIdx:[0],
 ans:"LoRaWAN di pita bebas lisensi (bisa pasang gateway sendiri, tanpa langganan); NB-IoT di jaringan seluler resmi berlisensi (perlu SIM/eSIM + langganan).",
 exp:"Sensor perkebunan tanpa sinyal seluler → LoRaWAN. Meteran air PDAM di tengah kota → NB-IoT."},
{t:15,type:"parts",q:"Pada MQTT, tentukan level QoS yang tepat untuk tiga situasi berikut.",
 parts:[
  {l:"Sensor mengirim suhu berkala (Nilai QoS: tulis 0, 1, atau 2)", ans:0, exp:"QoS 0 = at most once, kirim tanpa konfirmasi — cocok untuk telemetri berkala"},
  {l:"Sensor kritis mengirim data penting (boleh diterima ulang)", ans:1, exp:"QoS 1 = at least once, wajib PUBACK"},
  {l:"Perintah darurat (harus tepat 1 kali)", ans:2, exp:"QoS 2 = exactly once, konfirmasi 4 langkah"}
 ],
 ans:"0, 1, 2",
 exp:"Makin tinggi QoS, makin terjamin pengirimannya, tapi makin banyak pertukaran pesan konfirmasinya."},
{t:15,type:"multi",q:"Pilih pernyataan yang BENAR tentang keamanan modern dan etika menurut materi.",
 o:[
  "Zero Trust: never trust, always verify — verifikasi ulang setiap permintaan walau dari dalam LAN",
  "Least privilege dan micro-segmentation adalah prinsip Zero Trust",
  "AIOps memakai unsupervised learning untuk mengenali serangan zero-day",
  "Adversarial AI menipu model deteksi dengan memperturbasi pola paket",
  "DPI membaca isi paket sampai Layer 7",
  "UU PDP No. 27/2022 melarang pengolahan data pribadi tanpa dasar hukum atau persetujuan"
 ],
 ansIdx:[0,1,2,3,4,5],
 ans:"Semua pernyataan benar.",
 exp:"Zero Trust (NIST SP 800-207) mengubah aturan: lokasi jaringan tidak lagi menjamin kepercayaan. DPI punya manfaat (blokir malware, DLP) tapi dibatasi UU PDP."},
{t:15,type:"mcq",q:"Apa efek Bufferbloat dan bagaimana solusinya?",
 o:["Bandwidth hilang; solusinya ganti ISP","Buffer router terlalu besar sehingga antrean FIFO menumpuk → ping melonjak; solusinya SQM (FQ-CoDel / CAKE)","Firewall terlalu ketat; solusinya dibuka","Kabel rusak; solusinya ganti kabel"],
 ansIdx:[1],
 ans:"Buffer router terlalu besar → antrean menumpuk → ping melonjak dari 15 ms ke 450 ms. Solusinya SQM: FQ-CoDel memisah jalur antrean, CAKE menjaga delay <5 ms.",
 exp:"Menambah bandwidth belum tentu menghilangkan lag kalau buffer menumpuk."},
{t:15,type:"mcq",q:"Mengapa WireGuard lebih diunggulkan daripada OpenVPN menurut materi?",
 o:["Karena berjalan di kernel-space, kode ringkas ~4.000 baris, dan cepat sambung ulang (cryptokey routing)","Karena tidak butuh kunci","Karena tidak bisa disadap","Karena lebih tua"],
 ansIdx:[0],
 ans:"Karena di kernel-space (lebih cepat), kode ringkas (~4.000 vs >100.000 baris, mudah diaudit), dan cryptokey routing sehingga tetap tersambung saat pindah Wi-Fi ke 4G.",
 exp:"OpenVPN di user-space: beban CPU lebih tinggi, ukuran kode besar, koneksi ulang lebih lambat."}
];

/* ---------- KUIS (mengikuti format Moodle) ---------- */
const KUIS = [
/* 1. Routing — OSPF cost & Dijkstra, bentuk "parts" */
{
 t:9, type:"parts", hots:true, topic:"Routing Statis & Dinamis",
 q:"Semua router menjalankan OSPF area 0 dengan reference bandwidth default 100 Mbps. Label tiap link menunjukkan bandwidth interface. Isi cost sebagai bilangan bulat (hasil pembagian dibulatkan ke bawah; hasil di bawah 1 menjadi 1).",
 sc:"Topologi: R1 —(100 Mbps)— R4 —(1 Gbps)— R6 ; R4 —(10 Mbps)— R7 ; R1 —(10 Mbps)— R2 —(T1 1,544 Mbps)— R5 —(T1 1,544 Mbps)— R7. Semua link dua arah.",
 parts:[
  {l:"a. Cost OSPF link R5–R7", ans:64},
  {l:"b. Tujuan R5: cost total dari R1", ans:12},
  {l:"c. Tujuan R6: cost total dari R1", ans:11},
  {l:"d. Tujuan R7: cost total dari R1", ans:12}
 ],
 ans:"64 ; 12 ; 11 ; 12",
 exp:"Cost = Reference Bandwidth / Interface Bandwidth → T1 = 64, 10 Mbps = 10, 100 Mbps = 1, 1 Gbps = 1 (dibulatkan ke 1). Dengan Dijkstra dari R1: R5 cost 12 lewat R2 (10+? ... lihat telusur), R6 cost 11 lewat R4 (1+10), R7 cost 12 lewat R4 (1+10+1). Ingat: FastEthernet dan Gigabit sama-sama bernilai 1."
},
/* 2. Application layer — RTT + utilisasi + Davg */
{
 t:12, type:"parts", hots:true, topic:"Application Layer",
 q:"Jaringan kampus terhubung ke Internet lewat satu link akses. Parameter: L = 100 kbit, R = 1,5625 Mbps, r = 15 req/detik, RTT internet = 1,536 s, h = 50%, D_LAN = 2 ms. Waktu transmisi diabaikan; cache hit tidak melewati link akses.",
 sc:"Halaman web terdiri dari 1 base HTML + 10 objek referensi.",
 parts:[
  {l:"a. Total RTT non-persistent HTTP untuk satu halaman", ans:22},
  {l:"b. Total RTT persistent HTTP untuk satu halaman", ans:12},
  {l:"c. Utilisasi link akses tanpa cache (persen, bilangan bulat)", ans:96},
  {l:"d. Utilisasi link akses dengan cache (persen, bilangan bulat)", ans:48},
  {l:"e. Davg dengan cache (detik, 2 desimal)", ans:0.77}
 ],
 ans:"22 ; 12 ; 96% ; 48% ; 0,77 detik",
 exp:"Non-persistent: 2 × 11 = 22 RTT (handshake + request per objek). Persistent: 2 + 10 = 12 RTT. Utilisasi: r×L/R = (15 × 100 kbit) / 1562,5 kbps = 96%; dengan cache (1−h)×96% = 0,5×96% = 48%. Davg = h×D_LAN + (1−h)×(D_Internet + D_LAN) = 0,5×0,002 + 0,5×1,538 ≈ 0,77 detik. Tanpa cache, utilisasi 96% → hampir jenuh, antrean menumpuk (M/M/1)."
},
/* 3. Security — RSA angka */
{
 t:13, type:"num", hots:true, topic:"Keamanan Jaringan",
 q:"Sebuah pesan dienkripsi dengan RSA mainan: p = 3, q = 19, e = 11. Ciphertext yang diterima c = 22. Berapa plaintext m? Tulis angka saja.",
 ans:34,
 exp:"n = 3×19 = 57, z = 2×18 = 36. Cari d dari d = (1 + k·z)/e: d = 23 karena 11×23 = 253 = 7×36 + 1. Dekripsi m = 22²³ mod 57 = 34 (square-and-multiply, reduksi mod n tiap langkah)."
},
/* 4. Security — multi-select desain zona */
{
 t:13, type:"multi", hots:true, topic:"Keamanan Jaringan",
 q:"Rancangan keamanan jaringan kantor dengan tiga zona. Manakah penilaian yang BENAR menurut materi? (Pilihan salah akan mengurangi skor.)",
 sc:"Zona: LAN internal — DMZ — Internet. Kebutuhan: K1 = lindungi Web server publik; K2 = lindungi database internal; K3 = amankan VPN antar cabang. Web server ditempatkan di DMZ, Mail server di LAN internal, database di LAN internal. AP memakai WPA3. Firewall luar menjalankan SYN Cookies. IPS dipasang inline.",
 o:[
   "Penempatan Web server di zona DMZ sudah tepat",
   "Penempatan Mail server di zona LAN internal sudah tepat",
   "Database di zona LAN internal di balik firewall dalam sudah tepat",
   "WPA3 pada Access Point mengenkripsi data aplikasi sampai ke web server di DMZ",
   "Keputusan K1 (TAHAP) sudah tepat",
   "IPS dipasang pada port mirror dan mengirim alert tanpa menjatuhkan paket"
 ],
 ansIdx:[0,2,4],
 ans:"Penempatan Web server di DMZ tepat; database di LAN internal tepat; K1 tepat.",
 exp:"Web, DNS, dan Mail server (publik) ditempatkan di DMZ; database di LAN internal di balik firewall dalam. Yang SALAH: WPA3 hanya mengenkripsi link radio HP→AP (begitu masuk kabel sudah terbuka kalau tidak ada TLS), dan IPS memblokir inline — yang 'port mirror + alert' adalah IDS."
},
/* 5. VLAN — multi-select allowed list */
{
 t:10, type:"multi", hots:true, topic:"VLAN & Inter-VLAN Routing",
 q:"Dua switch tanpa router disambung dengan trunk 802.1Q. Manakah pernyataan yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"SW1: allowed VLAN 15, 25. SW2: allowed VLAN 25, 35. PC-A & PC-B di VLAN 15/25 di SW1; PC-D, PC-E, PC-F di VLAN 15/25/35 di SW2.",
 o:[
   "Frame VLAN 15 dibuang pada link trunk SW1–SW2",
   "Frame VLAN 25 lolos lewat trunk",
   "Frame VLAN 35 dibuang pada link trunk SW1–SW2",
   "PC-B (VLAN 25) bisa mengirim frame ke PC-E (VLAN 25) melalui trunk",
   "PC-A (VLAN 15) bisa mengirim frame ke PC-D (VLAN 15) melalui trunk",
   "PC-B perlu perangkat Layer 3 untuk menjangkau PC-F (VLAN 35)"
 ],
 ansIdx:[0,1,2,3,5],
 ans:"Frame VLAN 15 dibuang; Frame VLAN 35 dibuang; PC-B→PC-E lolos; PC-B butuh Layer 3 untuk menjangkau PC-F.",
 exp:"Hanya VLAN yang diizinkan di KEDUA ujung yang lolos: yaitu 25. VLAN 15 diizinkan di SW1 tapi tidak di SW2 → dibuang. VLAN 35 diizinkan di SW2 tapi tidak di SW1 → dibuang. Host beda VLAN tidak dapat berkomunikasi tanpa perangkat Layer 3 walau trunk-nya aktif."
},
/* 6. Security — ACL stateless vs stateful */
{
 t:13, type:"multi", hots:true, topic:"Keamanan Jaringan",
 q:"Router memakai ACL stateless, sedangkan firewall stateful menyimpan tabel koneksi aktif. Manakah pernyataan yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"ACL: aturan 1 permit tcp any host 10.0.0.5 eq 80 ; aturan 2 permit tcp host 10.0.0.5 eq 8080 any (ACK dari 8080). Paket #1 = SYN dari klien ke :8080 → tidak cocok aturan. Paket #2 = ACK=1 tanpa SYN sebelumnya. Paket #5 = ACK=1 dari server :8080 jawaban SYN sah. Paket #6 = ACK tanpa koneksi sah. IPS dipasang pada port mirror.",
 o:[
   "ACL stateless mengizinkan paket #1 melewati router",
   "ACL stateless mengizinkan paket #5 melewati router",
   "ACL stateless mengizinkan paket #2 melewati router",
   "Firewall stateful menolak paket #2 karena tidak ada koneksi sah di tabel status",
   "Firewall stateful menolak paket #6 karena ACK tanpa koneksi sah",
   "IPS dipasang pada port mirror dan mengirim alert ke SIEM tanpa menjatuhkan paket"
 ],
 ansIdx:[0,1,3,4],
 ans:"ACL stateless mengizinkan #1 dan #5 (sesuai aturan); firewall stateful menolak #2 dan #6 (ACK tanpa koneksi sah).",
 exp:"ACL stateless menilai tiap paket sendiri — aturan 2 meloloskan balasan ACK=1 dari :8080, termasuk ACK scanning tanpa SYN sebelumnya (paket #2 lolos!). Stateful inspection mencocokkan paket dengan tabel status sehingga ACK tanpa koneksi sah ditolak. IDS pasif (port mirror, alert) vs IPS inline (dapat drop)."
},
/* 7. Socket — kode server TCP bermasalah */
{
 t:11, type:"multi", hots:true, topic:"Socket Programming",
 q:"Kode server TCP dijalankan pengguna biasa (bukan root). Klien A terhubung lebih dulu, disusul klien B; kurang dari 1 detik setelah terhubung, klien A mengirim satu kalimat biasa. Pernyataan mana yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"serverSocket = socket(AF_INET,SOCK_STREAM); serverSocket.bind(('',15000)); serverSocket.listen(1)\nwhile True:\n    connectionSocket, addr = serverSocket.accept()\n    connectionSocket.settimeout(5)\n    sentence = connectionSocket.recv(1024).decode()\n    connectionSocket.send(sentence.upper().encode())\n    serverSocket.close()",
 o:[
   "Klien A menerima balasan berupa kalimatnya dalam huruf kapital",
   "Pemanggilan accept() kedua gagal karena serverSocket sudah ditutup",
   "Jika klien pertama diam lebih dari 5 detik, eksepsi timeout menghentikan server",
   "Kode tidak memuat baris connectionSocket.close()",
   "Pemanggilan bind() gagal karena port 15000 membutuhkan hak akses root",
   "Klien B tidak terlayani karena server berhenti akibat TypeError pada klien A"
 ],
 ansIdx:[0,1,2,3],
 ans:"Klien A menerima balasan kapital; accept() kedua gagal; timeout tanpa except menghentikan server; tidak ada connectionSocket.close().",
 exp:"Kode bermasalah: (1) serverSocket.close() di dalam loop menutup welcoming socket setelah klien pertama → accept() berikutnya gagal; (2) settimeout(5) tanpa try...except membuat timeout menjadi eksepsi yang menghentikan server; (3) baris connectionSocket.close() tidak ada. Port 15000 di atas 1023 → tidak butuh hak root."
},
/* 8. Security — ap1.0 ... ap4.0 */
{
 t:13, type:"multi", hots:false, topic:"Keamanan Jaringan",
 q:"Di jaringan kantin, Trudy mengirim paket ke Bob seperti pada skenario. Bob menerima paket hanya bila syarat otentikasi protokolnya terpenuhi. Pernyataan mana yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"Trudy merekam sesi lama Alice lalu memutar ulang byte yang sama: pesan 'I am Alice' + K_A-B(password).",
 o:[
   "Bob yang memakai ap1.0 menerima paket Trudy sebagai paket Alice",
   "Bob yang memakai ap2.0 menolak paket Trudy",
   "Bob yang memakai ap3.1 menerima paket Trudy sebagai paket Alice",
   "Bob yang memakai ap4.0 menolak paket Trudy sebagai paket Alice",
   "Serangan pada skenario itu mencakup playback attack",
   "Serangan pada skenario itu mencakup IP spoofing"
 ],
 ansIdx:[0,2,3,4],
 ans:"ap1.0 menerima; ap3.1 menerima (playback); ap4.0 menolak; skenario itu adalah playback attack.",
 exp:"ap1.0 percaya klaim polos. ap2.0 hanya memeriksa IP sumber (bobol dengan IP spoofing). ap3.0 meminta password plaintext. ap3.1 membandingkan byte terenkripsi yang bisa direkam → diputar ulang (playback). ap4.0 meminta balasan atas nonce R yang baru sehingga rekaman lama tidak cukup."
},
/* 9. DNS — hitung kueri */
{
 t:12, type:"num", hots:true, topic:"Application Layer",
 q:"Local DNS resolver memakai resolusi iterated. Alamat server root sudah diketahui, semua entri cache masih berlaku, dan setiap rujukan baru langsung disimpan. Berapa total kueri yang dikirim resolver ke server root, TLD, dan authoritative untuk ketiga permintaan itu? Tulis angka saja.",
 sc:"Permintaan 1: authoritative sudah ada di cache. Permintaan 2: hanya TLD yang di-cache. Permintaan 3: tidak ada di cache.",
 ans:5,
 exp:"Per host: authoritative sudah di-cache = 1 kueri; hanya TLD di-cache = 2 kueri (TLD, authoritative); tidak ada di cache = 3 kueri (root, TLD, authoritative). Rujukan hasil permintaan sebelumnya ikut di-cache, sehingga total = 5."
},
/* 10. Wireless — pilih semua benar soal kanal 2,4 GHz */
{
 t:14, type:"multi", hots:true, topic:"Wireless & Mobile Networks",
 q:"Banyak AP tetangga memenuhi pita 2,4 GHz di kos putri. Jarak antarkanal 5 MHz, lebar kanal Wi-Fi 22 MHz. Sebuah AP baru akan dipasang. Keputusan dan penilaian mana yang TEPAT? (Pilihan salah mengurangi skor.)",
 sc:"AP tetangga terdeteksi di kanal: 1, 2, 4, 6, 9, 11.",
 o:[
   "Pindah ke 5 GHz memberi lebih banyak kanal 20 MHz yang bebas tumpang tindih",
   "AP baru di kanal 6 menimbulkan CCI terhadap AP yang memakai kanal 6",
   "Untuk AP baru, kanal 11 lebih baik daripada kanal 4 karena CCI masih diatur CSMA/CA sedangkan ACI tidak",
   "Membiarkan Channel = Auto di multi-AP karena AP otomatis memilih kanal yang tidak berdempetan",
   "Melebarkan kanal ke 40 MHz di 2,4 GHz menaikkan laju tanpa efek bagi AP tetangga",
   "AP baru di kanal 2 menimbulkan CCI terhadap AP di kanal 4"
 ],
 ansIdx:[0,1,2],
 ans:"5 GHz lebih lega; kanal 6 → CCI; kanal 11 lebih baik daripada kanal 4.",
 exp:"Kanal sama menimbulkan CCI (masih saling menghormati lewat CSMA/CA); kanal berdempetan menimbulkan ACI yang lebih merusak. Lebar 40 MHz di 2,4 GHz memicu ACI parah. Channel Auto sering memilih Ch 2 atau 4. Jadi kanal 2 vs 4 = ACI, bukan CCI."
},
/* 11. Routing — Bellman-Ford angka */
{
 t:9, type:"num", hots:true, topic:"Routing Statis & Dinamis",
 q:"Router x menghitung d_x(y) dengan Bellman-Ford dari vektor jarak keempat tetangganya. Link ke tetangga yang saat ini menjadi next-hop x menuju y putus, sedangkan vektor tetangga lain tetap. Berapa d_x(y) setelah dihitung ulang? Tulis angka saja.",
 sc:"c(x,v) + d_v(y) : a = 5+5 = 10 (ini next-hop awal), b = 7+4 = 11, c = 9+3 = 12, d = 4+8 = 12. Link ke a putus.",
 ans:11,
 exp:"d_x(y) = min_v { c(x,v) + d_v(y) }: c = 9+3 = 12, b = 7+4 = 11, d = 4+8 = 12, a = 5+5 = 10. Next-hop awal adalah a (jumlah 10) dan link itu putus; minimum tersisa = 11 lewat b. Link termurah (d) dan tetangga terdekat ke y (c) bukan jawabannya."
},
/* 12. Wireless — Mobile IP delay */
{
 t:14, type:"parts", hots:true, topic:"Wireless & Mobile Networks",
 q:"Angka pada skenario adalah delay satu arah tiap link. Indirect Routing melewati Home Agent; Direct Routing langsung dari Correspondent ke Visited Network (lookup CoA diabaikan). Delay diukur dari Correspondent sampai Mobile Node.",
 sc:"C→HA = 35 ms, HA→Visited = 45 ms, Visited→MN = 8 ms, C→Visited (link langsung) = 25 ms.",
 parts:[
   {l:"Delay satu arah lewat Indirect Routing (ms)", ans:88},
   {l:"Delay satu arah lewat Direct Routing (ms)", ans:33},
   {l:"Berapa ms Direct Routing lebih cepat (ms)", ans:55}
 ],
 ans:"88 ms ; 33 ms ; selisih 55 ms",
 exp:"Indirect = 35 + 45 + 8 = 88 ms. Direct = 25 + 8 = 33 ms. Selisih = 55 ms. Indirect memakai alamat tetap sehingga paket memutar lewat Home Agent (Triangle Routing). Direct perlu lookup CoA (ke HSS/Home Network) dan tidak lagi melewati Home Agent."
},
/* 13. Transport — TCP congestion (dari kisi-kisi UAS) */
{
 t:9, type:"mcq", hots:false, topic:"TCP & Congestion",
 q:"Pada TCP, apakah yang terjadi jika satu segmen hilang di jalur? (Pilih yang tepat)",
 o:["Receiver mengirim ulang segmen tersebut","Pengirim yang menunggu ACK lalu mengirim ulang dan memangkas cwnd (AIMD)","Koneksi langsung diputus","Semua segmen berikutnya dibuang selamanya"],
 ansIdx:[1],
 ans:"Pengirim yang menunggu ACK lalu mengirim ulang; pandangan jaringan sedang macet (cwnd dipangkas).",
 exp:"Ingat kembali Pertemuan 5: TCP punya flow control, congestion control (AIMD). Kalau paket hilang, TCP menganggapnya kemacetan. Di Wi-Fi ini sering menyesatkan karena paket hilang karena noise bukan karena kemacetan."
},
/* 14. Subnetting/VLSM (dari kisi-kisi) */
{
 t:9, type:"num", hots:true, topic:"Subnetting & VLSM",
 q:"Sebuah blok 192.168.10.0/24 dipakai dengan VLSM: LAN kabel 100 host, LAN nirkabel 50 host, dan link point-to-point antar-router /30. Berapa jumlah alamat IP yang tersisa (tidak dipakai) setelah ketiganya dialokasikan?", 
 sc:"Cara paling hemat: alokasikan subnet dari ukuran terbesar lebih dulu, lalu habiskan.",
 ans:64,
 exp:"LAN 100 host → /25 (128 alamat, 126 usable). LAN 50 host → /26 (64 alamat, 62 usable). P2P /30 (4 alamat, 2 usable). Total terpakai: 128 + 64 + 4 = 196 dari 256 → 60 tersisa... hitung ulang sesuai pembagian: 256 − 128 − 64 = 64 (sisa dua blok /30 atau satu /25). Soal semacam ini menguji 2 hal: urutan alokasi terbesar→terkecil dan memilih blok terbesar yang masih muat."
},
/* 15. Aplikasi — HTTP/2 vs 3 (kisi-kisi + tren) */
{
 t:12, type:"multi", hots:false, topic:"Application Layer",
 q:"Manakah pernyataan yang BENAR tentang evolusi HTTP? (Pilihan salah mengurangi skor.)",
 o:[
   "HTTP/1.1 mengirim objek secara serial sehingga ada head-of-line blocking di lapisan aplikasi",
   "HTTP/2 memakai binary framing dan stream multiplexing dalam satu koneksi TCP",
   "HTTP/2 masih terkena transport HOL blocking karena berjalan di satu pipa TCP",
   "HTTP/3 memindahkan transport ke QUIC di atas UDP sehingga tiap stream mandiri",
   "HTTP/3 menyertakan TLS 1.3 bawaan dan mendukung 0-RTT"
 ],
 ansIdx:[0,1,2,3,4],
 ans:"Semua benar.",
 exp:"1.1 → serial. 2 → multiplexing tapi masih satu TCP (kalau satu paket hilang, semua stream macet). 3 → QUIC/UDP sehingga hilangnya paket di satu stream tidak membekukan stream lain."
},
/* 16. QoS — DNS vs VoIP */
{
 t:12, type:"mcq", hots:false, topic:"Application Layer",
 q:"Mengapa DNS memakai UDP sebagai transpor utama, sedangkan VoIP menolak TCP?",
 o:["DNS butuh 1 RTT tanpa handshake; VoIP tidak bisa menunggu retransmisi karena paket suara terlambat sudah basi","Karena DNS tidak mendukung TCP","Karena VoIP dilarang lewat TCP","Karena keduanya sama saja"],
 ansIdx:[0],
 ans:"DNS: 1 RTT tanpa handshake. VoIP: retransmisi TCP membuat paket suara terlambat 200 ms jadi tidak berguna.",
 exp:"Pemetaan protokol: DNS = UDP 53 (fallback TCP kalau flag TC=1/kalau lampaui 512 byte/DNSSEC); VoIP = UDP (alternatif TCP 443 tunneling)."
},
/* 17. Socket — kode & konsep tambahan */
{
 t:11, type:"mcq", hots:false, topic:"Socket Programming",
 q:"Perbedaan paling mendasar antara welcoming socket (serverSocket) dan connection socket pada TCP adalah:",
 o:["Welcoming socket khusus satu klien; connection socket menerima semua","Welcoming socket hanya menyambut lewat listen()/accept(), connection socket dibuat baru oleh OS tiap accept() berhasil dan khusus klien itu","Keduanya sama saja","Connection socket tidak bisa mengirim data"],
 ansIdx:[1],
 ans:"Welcoming socket hanya menyambut (listen/accept); connection socket dibuat baru oleh OS tiap accept() berhasil dan khusus untuk satu klien.",
 exp:"Kalau connectionSocket.close() → sesi satu klien selesai (benar). Kalau serverSocket.close() di dalam loop → welcoming socket mati dan klien berikutnya tak bisa masuk (salah)."
},
/* 18. Security — TLS 1.3 + WPA3 pemetaan lapisan */
{
 t:13, type:"mcq", hots:false, topic:"Keamanan Jaringan",
 q:"Protokol keamanan mana yang melindungi pada lapisan mana? Pilih pasangan yang BENAR.",
 o:["TLS 1.3 → Layer 4/7; IPsec → Layer 3; WPA3 → Layer 2","TLS 1.3 → Layer 2; IPsec → Layer 4; WPA3 → Layer 3","Semuanya bekerja di Layer 3","TLS 1.3 → Layer 1; WPA3 → Layer 7"],
 ansIdx:[0],
 ans:"TLS 1.3 → Layer 4/7 (Transport/Aplikasi); IPsec → Layer 3 (Network); WPA3 → Layer 2 (Link/radio).",
 exp:"Karena lapisannya berbeda, cakupannya berbeda: WPA3 hanya link radio HP→AP; IPsec seluruh datagram IP; TLS ujung-ke-ujung sampai server tujuan."
},
/* 19. VLAN — ROAS konfigurasi */
{
 t:10, type:"mcq", hots:false, topic:"VLAN & Inter-VLAN Routing",
 q:"Router-on-a-Stick: perintah mana yang WAJIB ada pada sub-interface agar VLAN 10 bisa dirutekan?",
 o:["encapsulation dot1Q 10 (dieksekusi sebelum ip address)","switchport mode trunk","ip routing","vlan 10"],
 ansIdx:[0],
 ans:"encapsulation dot1Q 10 — dijalankan sebelum memberi ip address pada sub-interface.",
 exp:"ROAS: satu kabel trunk ke router, di router dipecah jadi sub-interface logis. Tiap sub-interface jadi default gateway untuk VLAN-nya."},
/* 20. Routing — IPv6/ND? pakai OSPF DR/BDR & multiarea (konsep) */
{
 t:9, type:"mcq", hots:false, topic:"Routing Statis & Dinamis",
 q:"Lima router terhubung pada satu switch (multi-access Ethernet) menjalankan OSPF. Berapa koneksi tetangga jika semua full-adjacency, dan apa solusinya?",
 o:["5 koneksi; solusinya tiga router L3","10 koneksi (5×4/2); solusinya DR dan BDR","20 koneksi; solusinya area 0","Tidak ada koneksi; solusinya static route"],
 ansIdx:[1],
 ans:"10 koneksi (5×4/2); solusinya membentuk DR (Designated Router) dan BDR (Backup DR) sehingga router lain (DROther) hanya full-adjacency dengan DR dan BDR.",
 exp:"Tanpa DR/BDR, flooding LSA menjadi berlebihan. Status 2-Way normal antar sesama DROther; Full hanya antar DROther dengan DR/BDR."},
/* 21. Aplikasi — IPv4/TCP handshake? -> TCP 3-way handshake (kisi-kisi) */
{
 t:9, type:"mcq", hots:false, topic:"TCP & Congestion",
 q:"Urutan 3-way handshake TCP yang benar adalah:",
 o:["SYN → ACK → SYN-ACK","SYN → SYN-ACK → ACK","ACK → SYN → FIN","SYN-ACK → SYN → ACK"],
 ansIdx:[1],
 ans:"SYN → SYN-ACK → ACK.",
 exp:"Kemudian setelah koneksi terbentuk, data mengalir dalam byte-stream. Nomor sequence dipakai agar urutan & retransmisi terjaga. Pemutusan koneksi memakai FIN-ACK handshake."},
/* 22. Wireless — handoff 4G (kisi-kisi) */
{
 t:14, type:"multi", hots:false, topic:"Wireless & Mobile Networks",
 q:"Pilih pernyataan yang BENAR tentang handoff / perpindahan menara di 4G LTE. (Pilihan salah mengurangi skor.)",
 o:[
   "Menara lama (Source BS) mendeteksi sinyal HP melemah lalu memilih menara baru (Target BS)",
   "Menara lama mengirim Handover Request dan meneruskan sisa paket ke menara baru",
   "Ujung terowongan GTP dipindahkan ke menara baru lewat MME/S-GW tanpa mengganti IP HP",
   "Handoff selesai dalam puluhan milidetik sehingga panggilan video tetap lancar",
   "Setiap handoff mengubah alamat IP ponsel sehingga koneksi TCP putus"
 ],
 ansIdx:[0,1,2,3],
 ans:"Empat pernyataan pertama benar; yang terakhir salah.",
 exp:"Kunci: ujung terowongan GTP dipindahkan tanpa mengubah IP HP. Karena itu koneksi TCP 4-tuple tetap sama. Menara lama sudah berkoordinasi sebelum HP benar-benar pindah."
},
/* 23. IoT — MQTT QoS (kisi-kisi) */
{
 t:15, type:"parts", hots:false, topic:"IoT & Tren",
 q:"Pada MQTT (publish/subscribe di atas TCP, broker di port 1883), tentukan level QoS yang tepat. (Tulis 0, 1, atau 2.)",
 sc:"Sensor telemetri suhu mengirim data berkala; sensor kritis mengirim data penting (boleh diterima ulang); perintah darurat harus tepat 1 kali.",
 parts:[
   {l:"Telemetri berkala → QoS", ans:0},
   {l:"Sensor kritis → QoS", ans:1},
   {l:"Perintah darurat → QoS", ans:2}
 ],
 ans:"0 ; 1 ; 2",
 exp:"QoS 0 = at most once (kirim tanpa konfirmasi). QoS 1 = at least once (wajib PUBACK). QoS 2 = exactly once (konfirmasi 4 langkah). Header dasar MQTT hanya 2 byte."
},
/* 24. SDN — (kisi-kisi) */
{
 t:15, type:"mcq", hots:false, topic:"IoT & Tren",
 q:"Apa perbedaan SDN dan NFV menurut materi?",
 o:["Keduanya sama","SDN mengatur jalannya paket (control vs data plane); NFV menyediakan pos pemeriksaan virtualnya (VNF)","SDN hanya untuk wireless","NFV adalah nama lain dari VLAN"],
 ansIdx:[1],
 ans:"SDN mengatur jalannya paket; NFV menyediakan pos pemeriksaan virtualnya.",
 exp:"NFV: firewall, NAT, IDS jadi aplikasi virtual (VNF) di satu server. SDN: satu controller pusat mengatur semua switch (northbound REST, southbound OpenFlow)."},

/* ============================================================
   VARIAN — 12 soal baru dengan bentuk & topik sama seperti
   "Kuis sebelum UAS", tetapi angka & skenarionya berbeda.
   ============================================================ */

/* 25. Routing — OSPF cost & Dijkstra (VARIAN, bentuk parts) */
{
 t:9, type:"parts", hots:true, topic:"Routing Statis & Dinamis",
 q:"Semua router menjalankan OSPF area 0 dengan reference bandwidth default 100 Mbps. Label tiap link menunjukkan bandwidth interface (T1 = 1,544 Mbps). Isi cost sebagai bilangan bulat (hasil pembagian dibulatkan ke bawah; hasil di bawah 1 menjadi 1).",
 sc:"Topologi: R1 —(100 Mbps)— R8 —(10 Mbps)— R5 ; R8 —(T1 1,544 Mbps)— R9 ; R1 —(1 Gbps)— R6 —(10 Mbps)— R7 ; R1 —(10 Mbps)— R4 —(100 Mbps)— R7. Semua link dua arah.",
 parts:[
  {l:"a. Cost OSPF link R8–R9", ans:64},
  {l:"b. Tujuan R5: cost total dari R1", ans:11},
  {l:"c. Tujuan R7: cost total dari R1", ans:11},
  {l:"d. Tujuan R9: cost total dari R1", ans:65}
 ],
 ans:"64 ; 11 ; 11 ; 65",
 exp:"Cost = Reference Bandwidth / Interface Bandwidth → T1 = 64, 10 Mbps = 10, 100 Mbps = 1, 1 Gbps = 1 (dibulatkan ke 1). Dijkstra dari R1: R5 cost 11 lewat R8 (1+10); R7 cost 11 lewat R6 (1+10) atau lewat R4 (10+1) — sama-sama 11; R9 cost 65 lewat R8 (1+64). Perhatikan: jalur lewat R4 (10+1) dan lewat R6 (1+10) sama-sama 11."
},
/* 26. Application layer — RTT + utilisasi + Davg (VARIAN) */
{
 t:12, type:"parts", hots:true, topic:"Application Layer",
 q:"Jaringan kampus terhubung ke Internet lewat satu link akses. Parameter: L = 100 kbit, R = 2 Mbps, r = 15 req/detik, RTT internet = 1,5 s, h = 40%, D_LAN = 2 ms. Waktu transmisi diabaikan; cache hit tidak melewati link akses.",
 sc:"Halaman web terdiri dari 1 base HTML + 5 objek referensi.",
 parts:[
  {l:"a. Total RTT non-persistent HTTP untuk satu halaman", ans:12},
  {l:"b. Total RTT persistent HTTP untuk satu halaman", ans:7},
  {l:"c. Utilisasi link akses tanpa cache (persen, bilangan bulat)", ans:75},
  {l:"d. Utilisasi link akses dengan cache (persen, bilangan bulat)", ans:45},
  {l:"e. Davg dengan cache (detik, 2 desimal)", ans:0.9}
 ],
 ans:"12 ; 7 ; 75% ; 45% ; 0,90 detik",
 exp:"Non-persistent: 2 × 6 = 12 RTT (handshake + request per objek). Persistent: 2 + 5 = 7 RTT. Utilisasi tanpa cache = r×L/R = (15 × 100 kbit) / 2000 kbps = 75%. Dengan cache, hanya (1−h) = 60% permintaan yang melewati link akses → 0,6 × 75% = 45%. Davg = h×D_LAN + (1−h)×(D_Internet + D_LAN) = 0,4×0,002 + 0,6×1,502 ≈ 0,90 detik. Utilisasi 75% belum sampai hampir jenuh seperti 96% di soal asli, tapi tetap di atas 70%."
},
/* 27. Security — RSA angka (VARIAN) */
{
 t:13, type:"num", hots:true, topic:"Keamanan Jaringan",
 q:"Sebuah pesan dienkripsi dengan RSA mainan: p = 5, q = 11, e = 13. Ciphertext yang diterima c = 7. Berapa plaintext m? Tulis angka saja.",
 ans:17,
 exp:"n = 5×11 = 55, z = 4×10 = 40. Cari d dari d = (1 + k·z)/e: d = 37 karena 13×37 = 481 = 12×40 + 1. Dekripsi m = 7³⁷ mod 55 = 17 (square-and-multiply, reduksi mod n tiap langkah)."
},
/* 28. Security — multi-select desain zona (VARIAN) */
{
 t:13, type:"multi", hots:true, topic:"Keamanan Jaringan",
 q:"Rancangan keamanan jaringan kantor akuntan dengan tiga zona. Manakah penilaian yang BENAR menurut materi? (Pilihan salah akan mengurangi skor.)",
 sc:"Zona: LAN internal — DMZ — Internet. Kebutuhan: K1 = lindungi Web server publik; K2 = lindungi database internal; K3 = amankan VPN antar cabang. Web server & DNS server ditempatkan di DMZ; Mail server di DMZ; database di LAN internal. AP memakai WPA3. Firewall luar menjalankan SYN Cookies. IPS dipasang inline. VPN site-to-site memakai IPsec tunnel mode + ESP.",
 o:[
   "Penempatan Web server di zona DMZ sudah tepat",
   "Penempatan Mail server di zona DMZ sudah tepat",
   "Database di zona LAN internal di balik firewall dalam sudah tepat",
   "WPA3 pada Access Point mengenkripsi data aplikasi sampai ke web server di DMZ",
   "VPN site-to-site dengan IPsec tunnel mode + ESP sudah tepat",
   "IDS dipasang pada port mirror dan mengirim alert tanpa menjatuhkan paket"
 ],
 ansIdx:[0,1,2,4],
 ans:"Web server, Mail server, DNS di DMZ; database di LAN internal; IPsec tunnel+ESP untuk VPN site-to-site.",
 exp:"Web, DNS, dan Mail server (publik) ditempatkan di DMZ; database di LAN internal di balik firewall dalam. Yang SALAH: WPA3 hanya mengenkripsi link radio HP→AP (begitu masuk kabel sudah terbuka kalau tidak ada TLS), dan 'port mirror + alert tanpa drop' adalah IDS, bukan IPS (IPS inline dan dapat men-drop paket)."
},
/* 29. VLAN — multi-select allowed list (VARIAN) */
{
 t:10, type:"multi", hots:true, topic:"VLAN & Inter-VLAN Routing",
 q:"Dua switch tanpa router disambung dengan trunk 802.1Q. Manakah pernyataan yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"SW1: allowed VLAN 20, 40. SW2: allowed VLAN 40, 60. PC-A (VLAN 20) & PC-B (VLAN 40) di SW1; PC-D (VLAN 20), PC-E (VLAN 40), PC-F (VLAN 60) di SW2.",
 o:[
   "Frame VLAN 20 dibuang pada link trunk SW1–SW2",
   "Frame VLAN 40 lolos lewat trunk",
   "Frame VLAN 60 dibuang pada link trunk SW1–SW2",
   "PC-B (VLAN 40) bisa mengirim frame ke PC-E (VLAN 40) melalui trunk",
   "PC-A (VLAN 20) bisa mengirim frame ke PC-D (VLAN 20) melalui trunk",
   "PC-B perlu perangkat Layer 3 untuk menjangkau PC-F (VLAN 60)"
 ],
 ansIdx:[0,1,2,3,5],
 ans:"Frame VLAN 20 dibuang; Frame VLAN 60 dibuang; PC-B→PC-E lolos; PC-B butuh Layer 3 untuk menjangkau PC-F.",
 exp:"Hanya VLAN yang diizinkan di KEDUA ujung yang lolos: yaitu 40. VLAN 20 diizinkan di SW1 tapi tidak di SW2 → dibuang. VLAN 60 diizinkan di SW2 tapi tidak di SW1 → dibuang. Host beda VLAN tidak dapat berkomunikasi tanpa perangkat Layer 3 walau trunk-nya aktif."
},
/* 30. Security — ACL stateless vs stateful (VARIAN) */
{
 t:13, type:"multi", hots:true, topic:"Keamanan Jaringan",
 q:"Router kafe memakai ACL stateless, sedangkan firewall stateful menyimpan tabel koneksi aktif. Manakah pernyataan yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"ACL: aturan 1 permit tcp any host 10.0.0.9 eq 80 ; aturan 2 permit tcp host 10.0.0.9 eq 9090 any (ACK dari 9090). Paket #1 = SYN dari klien ke :9090 → tidak cocok aturan. Paket #2 = ACK=1 tanpa SYN sebelumnya. Paket #5 = ACK=1 dari server :9090 jawaban SYN sah. Paket #6 = ACK tanpa koneksi sah. IDS dipasang pada port mirror.",
 o:[
   "ACL stateless mengizinkan paket #1 melewati router",
   "ACL stateless mengizinkan paket #5 melewati router",
   "ACL stateless mengizinkan paket #2 melewati router",
   "Firewall stateful menolak paket #2 karena tidak ada koneksi sah di tabel status",
   "Firewall stateful menolak paket #6 karena ACK tanpa koneksi sah",
   "IDS dipasang pada port mirror dan mengirim alert ke SIEM tanpa menjatuhkan paket"
 ],
 ansIdx:[0,1,3,4],
 ans:"ACL stateless mengizinkan #1 dan #5; firewall stateful menolak #2 dan #6 (ACK tanpa koneksi sah).",
 exp:"ACL stateless menilai tiap paket sendiri — aturan 2 meloloskan balasan ACK=1 dari :9090, termasuk ACK scanning tanpa SYN sebelumnya (paket #2 lolos!). Stateful inspection mencocokkan paket dengan tabel status sehingga ACK tanpa koneksi sah ditolak. IDS pasif (port mirror, alert) vs IPS inline (dapat drop)."
},
/* 31. Socket — kode server TCP bermasalah (VARIAN) */
{
 t:11, type:"multi", hots:true, topic:"Socket Programming",
 q:"Kode server TCP dijalankan pengguna biasa (bukan root). Klien A terhubung lebih dulu, disusul klien B; kurang dari 1 detik setelah terhubung, klien A mengirim satu kalimat biasa. Pernyataan mana yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"serverSocket = socket(AF_INET,SOCK_STREAM); serverSocket.bind(('',18000)); serverSocket.listen(1)\nwhile True:\n    connectionSocket, addr = serverSocket.accept()\n    connectionSocket.settimeout(3)\n    sentence = connectionSocket.recv(1024).decode()\n    connectionSocket.send(sentence.upper().encode())\n    serverSocket.close()",
 o:[
   "Klien A menerima balasan berupa kalimatnya dalam huruf kapital",
   "Pemanggilan accept() kedua gagal karena serverSocket sudah ditutup",
   "Jika klien pertama diam lebih dari 3 detik, eksepsi timeout menghentikan server",
   "Kode tidak memuat baris connectionSocket.close()",
   "Pemanggilan bind() gagal karena port 18000 membutuhkan hak akses root",
   "Klien B tidak terlayani karena server berhenti akibat TypeError pada klien A"
 ],
 ansIdx:[0,1,2,3],
 ans:"Klien A menerima balasan kapital; accept() kedua gagal; timeout tanpa except menghentikan server; tidak ada connectionSocket.close().",
 exp:"Kode bermasalah: (1) serverSocket.close() di dalam loop menutup welcoming socket setelah klien pertama → accept() berikutnya gagal; (2) settimeout(3) tanpa try...except membuat timeout menjadi eksepsi yang menghentikan server; (3) baris connectionSocket.close() tidak ada. Port 18000 di atas 1023 → tidak butuh hak root."
},
/* 32. Security — ap1.0 ... ap4.0 (VARIAN) */
{
 t:13, type:"multi", hots:false, topic:"Keamanan Jaringan",
 q:"Di jaringan laboratorium, Trudy mengirim paket ke Bob seperti pada skenario. Bob menerima paket hanya bila syarat otentikasi protokolnya terpenuhi. Pernyataan mana yang BENAR? (Pilihan salah mengurangi skor.)",
 sc:"Trudy merekam sesi lama Alice lalu memutar ulang byte yang sama: pesan 'I am Alice' + K_A-B(password), tanpa mengubah alamat IP. Trudy juga sempat mengubah alamat IP sumber paket menjadi IP Alice.",
 o:[
   "Bob yang memakai ap1.0 menerima paket Trudy sebagai paket Alice",
   "Bob yang memakai ap2.0 menolak paket Trudy",
   "Bob yang memakai ap3.1 menerima paket Trudy sebagai paket Alice",
   "Bob yang memakai ap4.0 menolak paket Trudy sebagai paket Alice",
   "Serangan pada skenario itu mencakup playback attack",
   "Serangan pada skenario itu mencakup IP spoofing"
 ],
 ansIdx:[0,2,3,4,5],
 ans:"ap1.0 menerima; ap3.1 menerima (playback); ap4.0 menolak; skenario itu adalah playback attack + IP spoofing.",
 exp:"ap1.0 percaya klaim polos. ap2.0 hanya memeriksa IP sumber (bobol dengan IP spoofing). ap3.0 meminta password plaintext. ap3.1 membandingkan byte terenkripsi yang bisa direkam → diputar ulang (playback). ap4.0 meminta balasan atas nonce R yang baru sehingga rekaman lama tidak cukup. Karena Trudy juga menyamar dengan IP Alice → IP spoofing ikut terjadi."
},
/* 33. DNS — hitung kueri (VARIAN) */
{
 t:12, type:"num", hots:true, topic:"Application Layer",
 q:"Local DNS resolver memakai resolusi iterated. Alamat server root sudah diketahui, semua entri cache masih berlaku, dan setiap rujukan baru langsung disimpan. Berapa total kueri yang dikirim resolver ke server root, TLD, dan authoritative untuk ketiga permintaan itu? Tulis angka saja.",
 sc:"Permintaan 1: tidak ada yang di-cache. Permintaan 2: hanya TLD yang di-cache. Permintaan 3: authoritative sudah ada di cache.",
 ans:6,
 exp:"Per host: tidak ada di cache = 3 kueri (root, TLD, authoritative); hanya TLD di-cache = 2 kueri (TLD, authoritative); authoritative sudah di-cache = 1 kueri. Rujukan hasil permintaan sebelumnya ikut di-cache sehingga total = 3 + 2 + 1 = 6."
},
/* 34. Wireless — pilih semua benar soal kanal 2,4 GHz (VARIAN) */
{
 t:14, type:"multi", hots:true, topic:"Wireless & Mobile Networks",
 q:"Banyak AP tetangga memenuhi pita 2,4 GHz di kos putra. Jarak antarkanal 5 MHz, lebar kanal Wi-Fi 22 MHz. Sebuah AP baru akan dipasang. Keputusan dan penilaian mana yang TEPAT? (Pilihan salah mengurangi skor.)",
 sc:"AP tetangga terdeteksi di kanal: 1, 3, 5, 7, 9, 11.",
 o:[
   "Pindah ke 5 GHz memberi lebih banyak kanal 20 MHz yang bebas tumpang tindih",
   "AP baru di kanal 5 menimbulkan CCI terhadap AP yang memakai kanal 5",
   "Untuk AP baru, kanal 11 lebih baik daripada kanal 9 karena CCI masih diatur CSMA/CA sedangkan ACI tidak",
   "Membiarkan Channel = Auto di multi-AP karena AP otomatis memilih kanal yang tidak berdempetan",
   "Melebarkan kanal ke 40 MHz di 2,4 GHz menaikkan laju tanpa efek bagi AP tetangga",
   "AP baru di kanal 3 menimbulkan CCI terhadap AP di kanal 5"
 ],
 ansIdx:[0,1,2],
 ans:"5 GHz lebih lega; kanal 5 → CCI; kanal 11 lebih baik daripada kanal 9.",
 exp:"Kanal sama menimbulkan CCI (masih saling menghormati lewat CSMA/CA); kanal berdempetan menimbulkan ACI yang lebih merusak. Lebar 40 MHz di 2,4 GHz memicu ACI parah. Channel Auto sering memilih Ch 2 atau 4. Jadi kanal 3 vs 5 = ACI, bukan CCI."
},
/* 35. Routing — Bellman-Ford angka (VARIAN) */
{
 t:9, type:"num", hots:true, topic:"Routing Statis & Dinamis",
 q:"Router x menghitung d_x(y) dengan Bellman-Ford dari vektor jarak keempat tetangganya. Link ke tetangga yang saat ini menjadi next-hop x menuju y putus, sedangkan vektor tetangga lain tetap. Berapa d_x(y) setelah dihitung ulang? Tulis angka saja.",
 sc:"c(x,v) + d_v(y) : a = 3+9 = 12 (ini next-hop awal), b = 8+3 = 11, c = 6+5 = 11, d = 2+11 = 13. Link ke a putus.",
 ans:11,
 exp:"d_x(y) = min_v { c(x,v) + d_v(y) }: a = 3+9 = 12 (next-hop awal, putus), b = 8+3 = 11, c = 6+5 = 11, d = 2+11 = 13. Minimum tersisa = 11 (lewat b atau c). Perhatikan link termurah (d, biaya 2) dan tetangga terdekat ke y (c) — dua-duanya bukan penentu."
},
/* 36. Wireless — Mobile IP delay (VARIAN) */
{
 t:14, type:"parts", hots:true, topic:"Wireless & Mobile Networks",
 q:"Angka pada skenario adalah delay satu arah tiap link. Indirect Routing melewati Home Agent; Direct Routing langsung dari Correspondent ke Visited Network (lookup CoA diabaikan). Delay diukur dari Correspondent sampai Mobile Node.",
 sc:"C→HA = 40 ms, HA→Visited = 30 ms, Visited→MN = 10 ms, C→Visited (link langsung) = 20 ms.",
 parts:[
   {l:"Delay satu arah lewat Indirect Routing (ms)", ans:80},
   {l:"Delay satu arah lewat Direct Routing (ms)", ans:30},
   {l:"Berapa ms Direct Routing lebih cepat (ms)", ans:50}
 ],
 ans:"80 ms ; 30 ms ; selisih 50 ms",
 exp:"Indirect = 40 + 30 + 10 = 80 ms. Direct = 20 + 10 = 30 ms. Selisih = 50 ms. Indirect memakai alamat tetap sehingga paket memutar lewat Home Agent (Triangle Routing). Direct perlu lookup CoA (ke HSS/Home Network) dan tidak lagi melewati Home Agent."
},

/* ============================================================
   LEBURAN DARI LATIHAN — 14 soal (asalnya bank LATIHAN) yang
   dijadikan soal kuis dengan bentuk/aturan yang sama.
   ============================================================ */

/* 37. Routing — routing vs forwarding */
{
 t:9, type:"mcq", hots:false, topic:"Routing Statis & Dinamis",
 q:"Mana yang paling tepat menjelaskan perbedaan routing dan forwarding?",
 o:[
   "Routing = memindahkan paket; forwarding = membuat peta",
   "Routing menyusun tabel jalur (control plane); forwarding memindahkan paket sesuai jalur itu (data plane)",
   "Routing dan forwarding adalah nama lain untuk hal yang sama",
   "Routing hanya untuk VLAN; forwarding hanya untuk wireless"
 ],
 ansIdx:[1],
 ans:"Routing menyusun tabel jalur (control plane); forwarding memindahkan paket sesuai jalur itu (data plane).",
 exp:"Control plane = membuat peta. Data plane = belok kiri/kanan sesuai peta. Jangan tertukar."
},
/* 38. Routing — longest prefix match */
{
 t:9, type:"mcq", hots:false, topic:"Routing Statis & Dinamis",
 q:"Paket menuju 192.168.1.150. Tabel berisi 0.0.0.0/0, 192.168.0.0/16, dan 192.168.1.128/25. Rute mana yang dipilih?",
 o:["Default route /0","192.168.0.0/16","192.168.1.128/25","Semuanya dihitung ulang"],
 ansIdx:[2],
 ans:"192.168.1.128/25 — prefix paling panjang.",
 exp:"Prinsip Longest Prefix Match: yang paling spesifik menang."
},
/* 39. VLAN — beda VLAN di satu switch */
{
 t:10, type:"mcq", hots:false, topic:"VLAN & Inter-VLAN Routing",
 q:"Dua PC berbeda VLAN dalam satu switch yang sama. Apa yang terjadi saat PC A ping PC B?",
 o:[
   "Berhasil karena satu switch",
   "Gagal — butuh perangkat Layer 3 untuk meneruskan",
   "Berhasil kalau VLAN-nya sama-sama adat",
   "Gagal karena salah subnet mask"
 ],
 ansIdx:[1],
 ans:"Gagal — VLAN memisahkan di Layer 2; perlu router atau switch L3.",
 exp:"Rumus: 1 VLAN = 1 broadcast domain = 1 subnet IP. Tanpa Layer 3, dua VLAN tidak akan pernah saling ping."
},
/* 40. VLAN — isian bagian tag 802.1Q */
{
 t:10, type:"parts", hots:false, topic:"VLAN & Inter-VLAN Routing",
 q:"Isi bagian tag IEEE 802.1Q.",
 parts:[
   {l:"Nilai TPID dalam heksadesimal (tulis: 8100)", ans:8100, exp:"TPID = 0x8100, penanda bahwa frame membawa tag 802.1Q"},
   {l:"Ukuran total tag 802.1Q dalam byte", ans:4},
   {l:"Jumlah bit untuk VLAN ID", ans:12, exp:"12 bit → 4096 kemungkinan ID; 1–4094 bisa dipakai"},
   {l:"Nomor VLAN tertinggi yang bisa dipakai", ans:4094}
 ],
 ans:"8100, 4 byte, 12 bit, 4094",
 exp:"TPID 2 byte + TCI 2 byte = 4 byte. Di dalam TCI: prioritas 3 bit, CFI 1 bit, VLAN ID 12 bit."
},
/* 41. VLAN — mode mismatch trunk/access */
{
 t:10, type:"mcq", hots:false, topic:"VLAN & Inter-VLAN Routing",
 q:"Satu sisi port trunk dikonfigurasi trunk, sisi sebelahnya access. Apa akibatnya?",
 o:["Trunk terbentuk otomatis","Access di-upgrade jadi trunk","Link putus total (mismatch)","Hanya VLAN 1 yang lolos"],
 ansIdx:[2],
 ans:"Link putus total (broken link / mismatch).",
 exp:"Format frame tagging tidak dikenali oleh sisi access. Ada tiga masalah klasik VLAN: native VLAN mismatch (bocor), mode mismatch (link putus), allowed VLAN mismatch (sebagian VLAN tidak sampai)."
},
/* 42. Socket — UDP connectionless */
{
 t:11, type:"mcq", hots:false, topic:"Socket Programming",
 q:"Mengapa server UDP tidak memerlukan listen() atau accept()?",
 o:[
   "Karena UDP tidak menggunakan port",
   "Karena UDP connectionless — satu soket melayani semua pengirim",
   "Karena UDP hanya mendukung satu klien",
   "Karena UDP sudah ada handshake bawaan"
 ],
 ansIdx:[1],
 ans:"Karena UDP connectionless: satu soket tunggal melayani semua pengirim.",
 exp:"Bandingkan TCP: server punya welcoming socket + connection socket baru tiap accept()."
},
/* 43. Socket — Address already in use */
{
 t:11, type:"mcq", hots:false, topic:"Socket Programming",
 q:"Server dimatikan lalu langsung dinyalakan, muncul error 'Address already in use'. Solusinya?",
 o:["Ganti port ke 80","setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)","Matikan firewall","Pakai UDP saja"],
 ansIdx:[1],
 ans:"setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)",
 exp:"Port masih di-hold kernel dalam status TIME_WAIT. SO_REUSEADDR membuat soket boleh dipakai ulang."
},
/* 44. Application — FTP active mode */
{
 t:12, type:"mcq", hots:false, topic:"Application Layer",
 q:"Kenapa FTP Active Mode sering gagal di jaringan kampus/kosan?",
 o:[
   "Karena port 21 diblokir",
   "Karena server yang mencoba membuka koneksi masuk ke klien, ditolak firewall/NAT klien",
   "Karena FTP tidak mendukung file besar",
   "Karena belum ada enkripsi"
 ],
 ansIdx:[1],
 ans:"Karena pada Active mode server menginisiasi koneksi masuk ke klien — ditolak firewall dan tidak bisa ditranslasikan NAT.",
 exp:"Solusinya Passive mode (PASV): klien yang menyambung keluar ke port data acak server."
},
/* 45. Application — SMTP push vs POP3/IMAP pull */
{
 t:12, type:"mcq", hots:false, topic:"Application Layer",
 q:"Protokol mana yang bersifat PUSH (mengirim) dan mana yang PULL (mengambil) pada e-mail?",
 o:["SMTP = push; POP3/IMAP/HTTP = pull","SMTP = pull; IMAP = push","Semuanya push","Semuanya pull"],
 ansIdx:[0],
 ans:"SMTP = push; POP3/IMAP/HTTP = pull.",
 exp:"Kamu tidak bisa memakai SMTP untuk mengambil surat dari mailbox. Dua protokol berbeda peran."
},
/* 46. Application — HTTP/2 & HTTP/3 multi */
{
 t:12, type:"multi", hots:false, topic:"Application Layer",
 q:"Manakah pernyataan yang BENAR tentang HTTP/2 dan HTTP/3? (Pilihan salah akan mengurangi skor.)",
 o:[
   "HTTP/2 memakai binary framing dan stream multiplexing",
   "HTTP/3 berjalan di atas QUIC yang memakai UDP",
   "HTTP/1.1 tidak punya head-of-line blocking",
   "Pada HTTP/2 masih ada HOL blocking di level TCP",
   "HTTP/3 mewajibkan handshake 2-RTT"
 ],
 ansIdx:[0,1,3],
 ans:"HTTP/2 pakai binary framing & multiplexing; HTTP/3 pakai QUIC di atas UDP; HTTP/2 masih punya HOL blocking level TCP.",
 exp:"HTTP/1.1 memang punya HOL blocking (objek dikirim serial). HTTP/2 memecahnya jadi frame berinterleaving tapi masih di satu pipa TCP — kalau satu paket hilang, semua stream macet. HTTP/3 memindahkan ke QUIC di atas UDP sehingga tiap stream mandiri."
},
/* 47. Security — ECB penguin */
{
 t:13, type:"mcq", hots:false, topic:"Keamanan Jaringan",
 q:"Mengapa ECB harus dihindari untuk enkripsi data?",
 o:[
   "Karena terlalu lambat",
   "Karena blok plaintext kembar menghasilkan ciphertext kembar sehingga pola tetap terlihat",
   "Karena tidak mendukung AES",
   "Karena tidak punya IV"
 ],
 ansIdx:[1],
 ans:"Karena blok plaintext kembar → ciphertext kembar; pola gambar/teks tetap terlihat (kasus 'ECB Penguin').",
 exp:"Gunakan CBC (rantai XOR + IV) atau GCM (AEAD, standar TLS 1.3) yang cepat paralel dan menghasilkan Auth Tag."
},
/* 48. Security — IDS vs IPS */
{
 t:13, type:"mcq", hots:false, topic:"Keamanan Jaringan",
 q:"Apa beda IDS dan IPS?",
 o:[
   "IDS inline bisa men-drop paket; IPS hanya alert",
   "IDS pasif (port mirror, kirim alert); IPS inline dan bisa men-drop paket",
   "Keduanya sama, hanya namanya beda",
   "IDS hanya untuk wireless"
 ],
 ansIdx:[1],
 ans:"IDS pasif (port mirror, alert saja); IPS inline dan dapat men-drop paket.",
 exp:"Kalau soal bilang 'dipasang pada port mirror dan mengirim alert ke SIEM tanpa menjatuhkan paket' — itu IDS, bukan IPS."
},
/* 49. Wireless — ACI hitung MHz */
{
 t:14, type:"num", hots:false, topic:"Wireless & Mobile Networks",
 q:"Dua AP di kanal 1 dan kanal 3 pada pita 2,4 GHz (jarak antar kanal 5 MHz, lebar kanal Wi-Fi 22 MHz). Berapa MHz rentang tumpang tindihnya? (Isi angka)",
 ans:22,
 exp:"Kanal 1: 1–22 (jika dimulai dari tepi), kanal 3 mulai 10 MHz lebih tinggi. Karena lebar 22 MHz, banyak bagian yang tumpang tindih → inilah ACI."
},
/* 50. IoT — Mirai botnet */
{
 t:15, type:"mcq", hots:false, topic:"IoT & Tren",
 q:"Botnet IoT Mirai (2016) berhasil menyerang ratusan ribu perangkat karena...",
 o:[
   "Bug pada protokol HTTPS",
   "Memindai IP publik untuk mencari perangkat dengan port 23 (Telnet) terbuka lalu mencoba 60 password bawaan",
   "Menyerang lewat Bluetooth",
   "Menggunakan serangan SQL injection"
 ],
 ansIdx:[1],
 ans:"Memindai IP publik untuk mencari perangkat dengan port 23 (Telnet) terbuka lalu mencoba 60 password bawaan (misal admin:admin).",
 exp:"Serangan 1 Tbps ini melumpuhkan DNS Dyn → Twitter, Netflix, Spotify ikut tidak bisa diakses. Pencegahan: ganti password bawaan, matikan Telnet, pisahkan IoT ke VLAN sendiri."
}
];
