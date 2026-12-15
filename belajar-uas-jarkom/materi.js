/* ==========================================================
   MATERI — Pertemuan 9 s.d. 15, gaya bercerita
   Setiap bab: masalah → alat → cara kerja → jebakan ujian
   ========================================================== */

const MATERI = [
/* ---------------------------------------------------------- 9 */
{
  id:"p9",
  n:"Pertemuan 9",
  ac:"#0071e3",
  title:"Routing Statis & Dinamis",
  desc:"Paket harus tahu mau ke mana. Router punya peta, lalu menyerahkan paket ke tetangga yang benar — dan ada tiga cara menyusun peta itu.",
  tags:["Tabel routing","AD","RIP","OSPF","BGP"],
  chapters:[
    {
      h:"Ceritanya begini",
      ps:[
        "Bayangkan kamu kirim paket lewat kurir. Paketmu punya alamat tujuan, tapi kurir di persimpangan tidak tahu seluruh rute ke sana — ia hanya tahu <b>satu hal</b>: \"untuk alamat ini, lempar ke jalan sebelah kanan.\"",
        "Setiap persimpangan punya buku catatan bernama <b>routing table</b>. Isinya daftar jaringan tujuan + jalan keluar mana yang harus dipakai. Router tidak perlu tahu seluruh peta, cukup baris-baris di buku catatannya."
      ]
    },
    {
      h:"Dua pekerjaan berbeda: menyusun peta vs mengantre paket",
      ps:[
        "<b>Routing</b> = menyusun petanya. <b>Forwarding</b> = benar-benar memindahkan paket dari port masuk ke port keluar. Otak dan tangan. Di dunia nyata keduanya disebut control plane (peta) dan data plane (aksi)."
      ],
      callout:{ t:"Jebakan ujian", b:"Kalau ditanya \"apa beda routing dan forwarding?\" jawab: routing = menentukan jalur (control plane), forwarding = memindahkan paket berdasarkan jalur itu (data plane). Bukan \"routing itu pindah paket\"." }
    },
    {
      h:"Membaca buku catatan router",
      ps:[
        "Perintah <code>show ip route</code> menampilkan isi tabel. Tiap baris punya huruf kode: <code>C</code> connected, <code>S</code> static, <code>O</code> OSPF, <code>R</code> RIP, <code>B</code> BGP. Lalu ada angka dalam kurung siku <code>[1/0]</code> — angka pertama <b>AD</b>, angka kedua <b>metrik</b>."
      ],
      table:{
        head:["Sumber rute","AD"],
        rows:[
          ["Connected (C)","0"],
          ["Static (S)","1"],
          ["eBGP","20"],
          ["OSPF","110"],
          ["RIP","120"],
          ["iBGP","200"]
        ]
      },
      ps2:[
        "Cara mengingatnya: <b>AD</b> memilih siapa yang dipercaya kalau ada dua tetangga berbeda <i>protokol</i> bilang hal serupa. <b>Metrik</b> memilih jalur terbaik di dalam satu protokol yang sama. AD antar-protokol, metrik antar-jalur."
      ]
    },
    {
      h:"Aturan paling sering keluar: Longest Prefix Match",
      ps:[
        "Paketmu tujuannya <code>192.168.1.150</code>. Tabel punya tiga baris: <code>0.0.0.0/0</code>, <code>192.168.0.0/16</code>, dan <code>192.168.1.128/25</code>. Ketiganya cocok. Router memilih yang <b>paling spesifik</b> — prefix paling panjang. Jadi <code>/25</code> menang."
      ],
      callout:{ t:"Ingat", b:"/32 = host route, paling spesifik. /0 = default route, paling umum. Semakin panjang prefix, semakin diprioritaskan." }
    },
    {
      h:"Menyusun peta dengan tangan (statis)",
      ps:[
        "Kalau jaringanmu kecil dan bentuknya sederhana, kamu bisa menulis sendiri baris per baris. Perintahnya: <code>ip route &lt;tujuan&gt; &lt;mask&gt; &lt;next-hop&gt;</code>.",
        "Ada jenis-jenis penting: <b>default route</b> (<code>0.0.0.0 0.0.0.0</code>) = \"kalau alamatnya tidak ada di buku, lempar ke sini\" — biasanya ke router ISP. Lalu <b>floating static</b>: rute cadangan dengan AD sengaja dibuat lebih tinggi, misalnya 10. Selama jalur utama hidup, jalur cadangan ini \"mengambang\" dan tidak masuk tabel. Begitu jalur utama mati, ia langsung aktif."
      ],
      callout:{ t:"Jebakan kecil", b:"Di Ethernet, sebaiknya tulis <b>exit-interface DAN next-hop IP</b> sekaligus. Kalau hanya exit-interface di Ethernet, router mengira seluruh subnet terhubung langsung dan mengirim ARP request ke tiap paket." }
    },
    {
      h:"Kalau peta harus berubah sendiri (dinamis)",
      ps:[
        "Masalahnya: kalau kabel putus, peta tulisan tangan tidak ikut berubah. Di sinilah <b>routing dinamis</b> masuk — router saling bercerita tentang jalur yang mereka tahu. Dua keluarga besar: <b>IGP</b> (di dalam satu organisasi/AS) dan <b>EGP</b> (antar organisasi, yaitu BGP)."
      ]
    },
    {
      h:"RIP: kabarnya dari mulut tetangga",
      ps:[
        "RIP adalah protokol bergosip. Tiap router hanya tahu kabar dari tetangganya, mengirim seluruh isi tabel tiap 30 detik lewat UDP port 520. Metriknya <b>hop count</b>. Batasnya 15 hop — hop ke-16 dianggap tidak bisa dicapai.",
        "Kelemahan besarnya: RIP <b>buta bandwidth</b>. Satu lompatan di kabel lambat 64 kbps dianggap lebih bagus daripada dua lompatan di jalur 1 Gbps. Itu sebabnya RIP sekarang hanya ada di lab kecil."
      ]
    },
    {
      h:"Dua masalah klasik RIP: count-to-infinity dan obatnya",
      ps:[
        "Kalau sebuah link mati, dua router bisa saling percaya cerita palsu berulang-ulang sehingga biayanya naik terus menuju tak terhingga. Tiga obatnya:",
        "<b>Split horizon</b> — jangan ceritakan kembali kabar ke orang yang memberi kabar itu. <b>Poison reverse</b> — sengaja iklankan rute mati dengan metrik 16 supaya cepat dianggap mati. <b>Holddown timer</b> — tolak kabar baru selama 180 detik supaya jaringan sempat tenang."
      ],
      callout:{ t:"Analogi", b:"Split horizon = jangan mengembalikan gosip ke si pemberi gosip." }
    },
    {
      h:"OSPF: membaca peta kota utuh",
      ps:[
        "OSPF membuang kebiasaan bergosip. Setiap router mengumpulkan status interface-nya, menyebarkannya sebagai <b>LSA</b>, lalu menyusun <b>LSDB</b> — peta topologi utuh. Setelah peta lengkap, ia menjalankan <b>Dijkstra</b> sendiri untuk mencari jalur terpendek.",
        "Metriknya <b>cost = reference bandwidth / bandwidth interface</b>. Default reference-nya 100 Mbps."
      ],
      table:{
        head:["Interface","Bandwidth","Cost (default 100 Mbps)"],
        rows:[
          ["Serial T1","1,544 Mbps","64"],
          ["Ethernet","10 Mbps","10"],
          ["FastEthernet","100 Mbps","1"],
          ["GigabitEthernet","1 Gbps","1"]
        ]
      },
      callout:{ t:"Perhatikan hitungannya", b:"Cost = 100.000.000 / bandwidth (bps), dibulatkan, hasil di bawah 1 jadi 1. T1: 100.000.000/1.544.000 = 64,7 → 64. 10 Mbps: 100.000.000/10.000.000 = 10. 100 Mbps dan 1 Gbps sama-sama jadi 1 — inilah alasan orang menaikkan reference bandwidth." }
    },
    {
      h:"OSPF punya area dan peran",
      ps:[
        "Supaya peta tidak terlalu besar, jaringan OSPF dibagi jadi beberapa <b>area</b>. Area 0 adalah backbone; area lain wajib menempel ke Area 0. Perannya: <b>internal router</b> (semua interface satu area), <b>ABR</b> (menghubungkan Area 0 dengan area lain), <b>ASBR</b> (menghubungkan OSPF ke dunia luar).",
        "OSPF punya 5 tipe paket: Hello, DBD, LSR, LSU, LSAck. Tahapan berteman: Down → Init → 2-Way → ExStart → Exchange → Loading → Full.",
        "Di jaringan multi-access (banyak router satu switch), dibentuk <b>DR</b> (designated router) dan <b>BDR</b> (cadangan). Router lain hanya full-adjacency dengan DR dan BDR. Cara mengingat: kalau 5 router penuh semua, koneksi tetangganya 5×4/2 = 10 — terlalu ramai; DR/BDR memperkecil itu."
      ]
    },
    {
      h:"BGP: jalan raya antar-negara",
      ps:[
        "Kalau OSPF adalah lalu lintas di dalam satu kampus, BGP adalah jalan raya nasional yang menghubungkan kampus dengan semua jaringan internet lain. BGP tidak mencari rute tercepat dalam milidetik — ia memilih rute yang paling <b>sesuai kebijakan bisnis</b>.",
        "Dua mode: <b>eBGP</b> antar-AS (AD 20), <b>iBGP</b> di dalam satu AS (AD 200). Atributnya diperiksa berurutan: <b>AS-PATH</b> (mencegah loop — kalau nomor AS-mu sendiri ada di daftar, rute dibuang), <b>LOCAL_PREF</b> (makin tinggi makin disukai), <b>NEXT-HOP</b>, <b>MED</b>."
      ]
    },
    {
      h:"Komparasi & kapan pakai apa",
      table:{
        head:["","Static","RIP","OSPF","BGP"],
        rows:[
          ["Algoritma","manual","Bellman-Ford","Dijkstra","policy"],
          ["Metrik","—","hop (maks 15)","cost bandwidth","atribut"],
          ["AD","1","120","110","20 (eBGP) / 200 (iBGP)"],
          ["Transport","—","UDP 520","IP proto 89","TCP 179"],
          ["Konvergensi","manual","lambat","cepat","moderat"],
          ["Ideal untuk","SOHO, stub, default route","lab kecil","kampus, enterprise","antar-ISP"]
        ]
      },
      ps:[
        "Satu kalimat penutup: jaringan kecil → statis; kampus/enterprise → OSPF; antar-penyedia internet → BGP. Jangan pakai BGP untuk kantor kecil, jangan pakai RIP untuk jaringan kampus."
      ]
    }
  ]
},

/* ---------------------------------------------------------- 10 */
{
  id:"p10",
  n:"Pertemuan 10",
  ac:"#6e5cf6",
  title:"VLAN & Inter-VLAN Routing",
  desc:"Satu switch, banyak jaringan. Bagaimana membelah broadcast domain jadi bagian-bagian kecil yang tidak saling berbicara — lalu menyambungkannya kembali lewat routing.",
  tags:["802.1Q","Trunk","ROAS","SVI"],
  chapters:[
    {
      h:"Masalahnya: satu ruangan terlalu berisik",
      ps:[
        "Bayangkan sebuah switch 24 port. Semua perangkat di dalamnya satu komunitas. Setiap paket broadcast (ARP, DHCP) diteruskan ke <b>semua</b> port. Makin banyak perangkat, makin ramai, makin capek CPU tiap host, dan makin gampang orang lain menyadap trafik yang bukan miliknya.",
        "Solusinya bukan membeli switch baru untuk tiap divisi — mahal. Solusinya: <b>membelah switch itu secara logis</b> menjadi beberapa switch virtual. Itulah VLAN."
      ],
      callout:{ t:"Rumus utama", b:"1 VLAN = 1 broadcast domain = 1 subnet IP berbeda." }
    },
    {
      h:"Cara kerjanya: port dikelompokkan",
      ps:[
        "Pada <b>static VLAN (port-based)</b>, administrator memetakan port fisik ke nomor VLAN: port 1–8 ke VLAN 10, port 9–16 ke VLAN 20, dan seterusnya. Penentuannya murni berdasarkan colokan tempat kabel ditancapkan.",
        "Ada juga <b>dynamic VLAN</b>, keanggotaan ditentukan otomatis berdasarkan MAC address (VMPS) atau kredensial 802.1X."
      ],
      callout:{ t:"Konsekuensi penting", b:"VLAN memisahkan jaringan di Layer 2. Tanpa perangkat Layer 3 (router atau switch L3), dua host beda VLAN <b>tidak akan pernah</b> bisa saling ping." }
    },
    {
      h:"Keuntungan yang sering ditanya",
      ps:[
        "① Keamanan: data divisi sensitif terpisah secara broadcast. ② Hemat biaya: tidak perlu switch fisik baru per divisi. ③ Performa: broadcast domain lebih kecil → beban CPU turun. ④ Fleksibilitas: orang pindah ruangan tanpa tarik kabel baru — cukup pindahkan port-nya ke VLAN yang benar."
      ]
    },
    {
      h:"Jenis-jenis VLAN",
      ps:[
        "<b>Data VLAN</b> — trafik pengguna biasa. <b>Default VLAN</b> — VLAN 1, bawaan pabrik, tidak bisa dihapus/diganti nama. <b>Native VLAN</b> — VLAN yang menerima frame <i>tanpa tag</i> saat lewat trunk. <b>Management VLAN</b> — untuk akses manajemen switch (jangan pakai VLAN 1!). <b>Voice VLAN</b> — untuk VoIP, butuh QoS tinggi."
      ],
      callout:{ t:"Rentang ID", b:"Normal 1–1005 (tersimpan di file vlan.dat pada flash), extended 1006–4094 (tersimpan di running-config). VLAN ID berukuran 12 bit → 1–4094 bisa dipakai. Ingat: menghapus startup-config tidak menghapus vlan.dat." }
    },
    {
      h:"Kalau VLAN harus menyeberang ke switch lain: trunk",
      ps:[
        "Daripada menarik satu kabel per VLAN, cukup satu kabel <b>trunk</b> yang membawa banyak VLAN sekaligus. Tapi bagaimana switch sebelah tahu frame ini milik VLAN berapa? Frame diberi <b>label (tag)</b>.",
        "Standar terbukanya <b>IEEE 802.1Q</b>. Ia menyisipkan 4 byte tag di dalam header Ethernet: <b>TPID</b> 0x8100 (2 byte) + <b>TCI</b> (2 byte, berisi prioritas 3 bit, CFI 1 bit, dan VLAN ID 12 bit). Karena frame berubah, FCS/CRC dihitung ulang.",
        "Keviasaan lama Cisco: <b>ISL</b> — membungkus seluruh frame dengan 26 byte header + 4 byte trailer (total 30 byte). Lebih boros dan proprietary. 802.1Q hanya 4 byte."
      ]
    },
    {
      h:"Mode port & negosiasi DTP",
      ps:[
        "<b>switchport mode access</b> — untuk PC/server/AP, 1 VLAN, frame tanpa tag. <b>switchport mode trunk</b> — untuk switch-ke-switch atau switch-ke-router, banyak VLAN, frame bertag.",
        "DTP menegosiasikan otomatis: <b>dynamic auto</b> (pasif, mau jadi trunk kalau diajak), <b>dynamic desirable</b> (aktif membujuk). Dua sisi sama-sama auto → tidak jadi trunk."
      ],
      table:{
        head:["Sisi A","Sisi B","Hasil"],
        rows:[
          ["auto","access","access"],
          ["auto","desirable","trunk"],
          ["desirable","desirable","trunk"],
          ["trunk","auto/desirable","trunk"],
          ["trunk","access","error (mismatch)"]
        ]
      }
    },
    {
      h:"Konfigurasi & verifikasi",
      ps:[
        "Buat VLAN: <code>vlan 10</code> lalu <code>name IT_Support</code>. Pasang port: <code>switchport mode access</code> + <code>switchport access vlan 10</code>. Untuk banyak port sekaligus pakai <code>interface range f0/1 - 10</code>.",
        "Batasi VLAN di trunk: <code>switchport trunk allowed vlan 1-20</code>, lalu <code>add 30</code> untuk menambah. Verifikasi: <code>show vlan brief</code>, <code>show interfaces status</code>."
      ]
    },
    {
      h:"Tiga masalah klasik yang selalu ditanya",
      ps:[
        "① <b>Native VLAN mismatch</b> — ujung kiri native VLAN 10, kanan 20. Muncul peringatan <code>%CDP-4-NATIVE_VLAN_MISMATCH</code> dan trafik bocor antar-VLAN. Ini lubang keamanan (VLAN hopping).",
        "② <b>Trunk mode mismatch</b> — satu sisi trunk, satu sisi access → link putus total.",
        "③ <b>Allowed VLAN mismatch</b> — trunk kiri izinkan VLAN 10,20,30; kanan hanya 10,20 → pengguna VLAN 30 tidak bisa saling hubungi."
      ],
      callout:{ t:"Cara cepat membaca soal allowed list", b:"Frame sebuah VLAN hanya lolos kalau VLAN itu diizinkan di <b>kedua ujung</b> trunk. Kalau hanya diizinkan di satu ujung → dibuang." }
    },
    {
      h:"Supaya antar-VLAN bisa bicara: tiga cara",
      ps:[
        "<b>① Traditional</b> — satu kabel fisik per VLAN ke router. Usang, boros port: 50 VLAN = 50 interface fisik.",
        "<b>② Router-on-a-Stick (ROAS)</b> — satu kabel trunk, di router dipecah jadi sub-interface logis."
      ],
      code:"interface gig0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0",
      ps2:[
        "<b>③ Switch Layer 3 (SVI)</b> — switch punya mesin routing sendiri lewat ASIC, kecepatan wire-speed. Perintah wajib: <code>ip routing</code>, lalu <code>interface vlan 10</code> + IP."
      ],
      callout:{ t:"Jebakan", b:"Pada ROAS, <code>encapsulation dot1Q</code> harus dieksekusi <b>sebelum</b> memberi IP address. Pada switch L3, banyak yang lupa mengetik <code>ip routing</code> sehingga routing antar-VLAN tidak jalan." }
    }
  ]
},

/* ---------------------------------------------------------- 11 */
{
  id:"p11",
  n:"Pertemuan 11",
  ac:"#ff9f0a",
  title:"Socket Programming",
  desc:"Bagaimana programmu benar-benar bicara lewat jaringan. Satu pintu di kirmi: socket. Lewat sini kamu bisa kirim datagram yang bisa hilang, atau aliran bita yang dijamin sampai.",
  tags:["UDP","TCP","timeout","Python"],
  chapters:[
    {
      h:"Socket itu apa, sebenarnya?",
      ps:[
        "Bayangkan software yang kamu tulis tinggal di atas, dan sistem operasi tinggal di bawah. Di antara keduanya ada <b>satu pintu</b> bernama socket.",
        "Di atas socket: user space — kamu bebas pilih bahasa, format pesan, logika. Di bawah socket: kernel space — sistem operasi yang mengurus buffer, nomor urut, checksum, kartu jaringan. Kamu tidak perlu tahu detailnya; kamu hanya \"lewat pintu itu\"."
      ],
      callout:{ t:"Filosofi internet", b:"Jaringan inti dibuat sederhana, seluruh kecerdasan ada di tepi jaringan. Slogannya: <i>complexity at the network edge</i>." }
    },
    {
      h:"Dua jenis pintu: UDP vs TCP",
      ps:[
        "<b>UDP (SOCK_DGRAM)</b> — seperti melempar kartu pos. Tidak ada panggilan dulu, langsung kirim. Bisa hilang, bisa teracak, tapi cepat dan ringan.",
        "<b>TCP (SOCK_STREAM)</b> — seperti menelepon. Harus ada 3-way handshake (SYN → SYN-ACK → ACK) dulu. Setelah tersambung, terbentuk pipa virtual yang menjamin data sampai utuh dan berurutan."
      ]
    },
    {
      h:"Server & client: siapa menunggu, siapa mengetuk",
      ps:[
        "Server selalu menyala, punya IP tetap, dan <b>mendengarkan</b> di satu port. Client memulai kontak secara on-demand. Asimetris: server pasif menunggu, client aktif mengetuk."
      ]
    },
    {
      h:"UDP: kirim tanpa janji",
      ps:[
        "Server UDP hanya satu soket: <code>socket(AF_INET, SOCK_DGRAM)</code>, <code>bind(('', 12000))</code>, lalu loop <code>recvfrom(2048)</code> yang mengembalikan <b>dua hal</b>: data dan alamat pengirim.",
        "Client cukup <code>sendto(pesan, (host, port))</code> lalu <code>recvfrom()</code>. Tidak ada <code>listen()</code>, tidak ada <code>accept()</code>. Satu soket melayani semua pengirim.",
        "Port client dialokasikan otomatis oleh OS — namanya <i>ephemeral port</i>."
      ],
      callout:{ t:"Risiko", b:"Kalau paket hilang di jalan, tidak ada notifikasi apa pun. Dan <code>recvfrom()</code> bersifat <b>blocking</b> — kalau paketnya tidak pernah datang, klien menunggu selamanya." }
    },
    {
      h:"TCP: dua soket yang sering tertukar",
      ps:[
        "Di TCP, server punya <b>dua</b> jenis soket. Ini bagian yang paling sering ditanyakan.",
        "<b>Welcoming socket</b> (<code>serverSocket</code>) — terikat di port 12000, tugasnya hanya menyambut lewat <code>listen()</code> dan <code>accept()</code>. <b>Connection socket</b> (<code>connectionSocket</code>) — dibuat baru oleh OS setiap kali <code>accept()</code> berhasil, khusus untuk satu klien itu."
      ],
      callout:{ t:"Jebakan klasik", b:"<code>connectionSocket.close()</code> menutup sesi satu klien — itu benar. Tapi kalau <code>serverSocket.close()</code> ditulis <b>di dalam loop</b>, welcoming socket-nya mati dan klien berikutnya tidak bisa masuk. Ini yang membuat kode server di soal kuis gagal melayani klien B." }
    },
    {
      h:"Alur TCP singkat",
      ps:[
        "Server: <code>socket</code> → <code>bind</code> → <code>listen</code> → loop: <code>accept</code> → <code>recv</code> → <code>send</code> → <code>close</code> (connectionSocket saja).",
        "Client: <code>socket</code> → <code>connect</code> (memicu handshake) → <code>send</code> → <code>recv</code> → <code>close</code>. Setelah tersambung, <code>send()</code> tidak perlu alamat tujuan lagi — pipa sudah terbentuk."
      ]
    },
    {
      h:"Masalah terbesar: blocking dan timeout",
      ps:[
        "Kalau server diam saja setelah tersambung, baris <code>recv()</code> akan menggantung selamanya. Obatnya <code>settimeout(detik)</code> — kalau tidak ada data dalam batas waktu, Python melempar <code>socket.timeout</code>.",
        "Tapi eksepsi itu <b>harus</b> dibungkus <code>try ... except</code>. Kalau tidak, timeout yang dilempar justru akan menghentikan program server."
      ],
      code:"clientSocket.settimeout(10.0)\ntry:\n    data = clientSocket.recv(1024)\nexcept socket.timeout:\n    print('Server tidak merespons')\nfinally:\n    clientSocket.close()",
      callout:{ t:"Studi kasus The Shepherd Boy", b:"Klien iseng terhubung tapi tidak pernah mengirim data (mirip Slowloris). Server memasang timeout, mencatat timeout sebagai \"poin iseng\". Setelah 3 kali, sambungan diputus permanen." }
    },
    {
      h:"Troubleshooting yang sering muncul",
      ps:[
        "<b>Address already in use</b> — server dimatikan lalu langsung dinyalakan, port masih di-hold kernel (TIME_WAIT). Solusi: <code>setsockopt(SOL_SOCKET, SO_REUSEADDR, 1)</code>.",
        "<b>TypeError bytes vs string</b> — soket mengirim byte, bukan string. Kirim pakai <code>.encode()</code>, terima pakai <code>.decode()</code>.",
        "<b>Port privilege</b> — 0–1023 butuh root; gunakan di atas 1024 seperti 12000."
      ]
    }
  ]
},

/* ---------------------------------------------------------- 12 */
{
  id:"p12",
  n:"Pertemuan 12",
  ac:"#30d158",
  title:"Lapisan Aplikasi",
  desc:"HTTP, FTP, e-mail, DNS. Kenapa ada protokol yang melupakan segalanya, kenapa FTP memakai dua kabel, dan bagaimana nama domain diubah jadi alamat IP.",
  tags:["HTTP","Cookies","FTP","SMTP","DNS"],
  chapters:[
    {
      h:"Dua cara membagi kerja: Client–Server dan P2P",
      ps:[
        "Pada <b>Client–Server</b>, ada satu server yang selalu menyala, IP tetap, dan semua klien mengetuknya. Bebannya bertambah seiring jumlah klien.",
        "Pada <b>P2P</b>, setiap peer bisa jadi pengirim sekaligus penerima. Ini <i>self-scalable</i>: makin banyak yang minta, makin banyak yang menyumbang. Tapi ada dua tantangan: <b>NAT traversal</b> (pengguna di balik NAT tidak bisa dihubungi dari luar) dan <b>peer churn</b> (peer bebas keluar-masuk)."
      ]
    },
    {
      h:"Aplikasi butuh apa dari lapisan transpor?",
      table:{
        head:["Aplikasi","Protokol","Transpor"],
        rows:[
          ["File transfer","FTP","TCP 20, 21"],
          ["Web","HTTP/1.1, HTTP/2","TCP 80, 443"],
          ["E-mail","SMTP, IMAP, POP3","TCP 25, 143, 110"],
          ["DNS","DNS","UDP 53 (TCP kalau besar/DNSSEC)"],
          ["Streaming","DASH, HLS","TCP (HTTP) / UDP (HTTP/3-QUIC)"],
          ["Telepon internet","WebRTC, SIP, RTP","UDP (alternatif TCP 443)"]
        ]
      },
      callout:{ t:"Alasan pilihannya", b:"DNS pilih UDP karena cuma 1 RTT tanpa handshake. VoIP pilih UDP karena paket suara yang datang 200 ms terlambat sudah basi — retransmisi TCP tidak berguna." }
    },
    {
      h:"HTTP dan sifat yang membuatnya hebat: ia pelupa",
      ps:[
        "HTTP itu <b>stateless</b>. Server melayani permintaan, mengirim balasan, lalu tidak mengingat apa pun tentangmu. Justru karena itulah server web bisa melayani jutaan orang — tidak perlu menyimpan status semua tamu.",
        "Halaman web = 1 file HTML utama + banyak objek referensi (gambar, CSS, JS). Tiap objek punya URL."
      ]
    },
    {
      h:"Non-persistent vs persistent: hitungan RTT",
      ps:[
        "Pada <b>non-persistent</b> (HTTP/1.0), satu koneksi TCP hanya untuk satu objek, lalu ditutup. Satu objek butuh <b>2 RTT</b>: 1 RTT untuk handshake TCP + 1 RTT untuk permintaan/balasan. Untuk 11 objek → <b>2 × 11 = 22 RTT</b>.",
        "Pada <b>persistent</b> (HTTP/1.1), koneksi tetap terbuka. Objek pertama butuh 2 RTT, sisanya masing-masing 1 RTT. Untuk 11 objek → <b>2 + 10 = 12 RTT</b>.",
        "Rumus yang harus dihafal: 1 halaman dengan 1 base + N objek referensi. Non-persistent = 2 × (N+1). Persistent = 2 + N."
      ],
      callout:{ t:"Ini pola soal kuis", b:"Soal kuis lalu menambahkan: berapa % utilisasi link akses? Utilisasi = (laju kueri × ukuran objek) / bandwidth link. Kalau hasilnya 96%, itu <b>hampir jenuh</b> — antrean menumpuk (teori M/M/1)." }
    },
    {
      h:"Anatomi pesan HTTP",
      ps:[
        "Pesan HTTP berupa teks ASCII yang terbagi tiga: <b>request line</b> (<code>GET /index.html HTTP/1.1</code>), <b>header lines</b> (Host, User-Agent, Accept, Connection), lalu <b>baris kosong</b>, lalu body.",
        "Baris kosong adalah penanda mutlak: setelah itu, body data dimulai."
      ],
      ps2:[
        "Kode status penting: <b>200</b> OK, <b>301</b> dipindah permanen, <b>304</b> not modified (body kosong), <b>400</b> request buruk, <b>404</b> tidak ditemukan, <b>500</b> error server. Kategori: 2xx sukses, 3xx pengalihan, 4xx salah klien, 5xx salah server."
      ]
    },
    {
      h:"Cookies: cara memberi ingatan pada server yang pelupa",
      ps:[
        "Empat komponennya: ① server kirim <code>Set-Cookie: ID=1634</code>; ② browser menyimpan cookie; ③ setiap request berikutnya mengirim <code>Cookie: ID=1634</code>; ④ server punya database yang memetakan ID ke keranjang belanja kita.",
        "Sisi gelapnya: cookie pihak ketiga (jaringan iklan) melacakmu lintas situs."
      ]
    },
    {
      h:"Web cache: menyimpan supaya tidak perlu menyeberang",
      ps:[
        "Sebuah <b>proxy cache</b> di jaringan kampus melayani permintaan tanpa ke origin server. Ia menjadi server bagi pengguna lokal dan client bagi server asal.",
        "Cara memastikan isinya belum usang: <b>Conditional GET</b> dengan header <code>If-Modified-Since</code>. Kalau belum berubah, server menjawab <b>304 Not Modified</b> — body 0 byte! Kalau berubah, 200 + isi baru."
      ],
      callout:{ t:"Hitungannya", b:"Dengan cache hit rate h dan miss (1−h): Davg = h × D_LAN + (1−h) × (D_Internet + D_LAN). Cache hit tidak melewati link akses, jadi beban link turun jadi (1−h) × beban awal." }
    },
    {
      h:"Evolusi HTTP: dari antrean ke banyak jalur",
      ps:[
        "<b>HTTP/1.1</b> — objek dikirim berurutan (FIFO). Objek pertama tersendat, semua ikut tersendat (<i>head-of-line blocking</i> aplikasi).",
        "<b>HTTP/2</b> — frame biner + <b>multiplexing</b>: banyak request dipecah jadi frame kecil berinterleaving dengan Stream ID dalam satu koneksi TCP. Tapi masih ada HOL blocking di level <b>TCP</b>: satu paket hilang → semua stream macet.",
        "<b>HTTP/3</b> — pindah ke <b>QUIC di atas UDP</b>. Tiap stream punya urutan sendiri; kehilangan paket di satu stream tidak membekukan stream lain. Plus TLS 1.3 bawaan dan 0-RTT."
      ]
    },
    {
      h:"FTP: dua kanal, dan kenapa Active vs Passive",
      ps:[
        "FTP memisahkan dua saluran (<i>out-of-band control</i>): <b>control connection</b> di TCP port 21 (persistent, perintah teks seperti USER, PASS, LIST, RETR, STOR), dan <b>data connection</b> (satu koneksi baru untuk <b>setiap</b> berkas, langsung ditutup setelah selesai).",
        "<b>Active mode</b>: klien kirim <code>PORT</code>, lalu <b>server</b> yang mencoba membuka koneksi masuk ke klien. Gagal di NAT/firewall. <b>Passive mode (PASV)</b>: server membuka port acak, dan <b>klien</b> yang menyambung keluar. Inilah standar internet modern — kalau FileZilla di kampus tidak mau transfer, setelnya biasanya karena masih Active."
      ]
    },
    {
      h:"E-mail: satu protokol membawa pergi, tiga protokol mengambil",
      ps:[
        "Three pilar: <b>User Agent</b> (Outlook, Thunderbird — aplikasi), <b>Mail Server</b> (punya user mailbox + outgoing message queue), dan <b>SMTP</b> (TCP 25/587) untuk mengirim antar mail server.",
        "SMTP adalah protokol <b>push</b>. Kamu tidak bisa memakai SMTP untuk mengambil surat sendiri — itu tugas POP3 (110/995) atau IMAP (143/993). Webmail memakai HTTP/HTTPS, tapi antar mail server tetap SMTP.",
        "<b>POP3</b>: unduh dan hapus; tidak ada sinkronisasi status antar-perangkat. <b>IMAP</b>: semua di server, status dibaca/dibintangi tersinkron otomatis di laptop, HP, tablet."
      ],
      ps2:[
        "Dialog SMTP berlangsung sopan: server menyapa <b>220</b> (Service Ready), klien HELO, MAIL FROM, RCPT TO → <b>250</b> Action OK, <b>354</b> mulai body (diakhiri titik tunggal), lalu QUIT → <b>221</b>."
      ],
      callout:{ t:"Kenapa server yang bicara duluan?", b:"Untuk memastikan buffer siap, mengumumkan kapabilitas ESMTP, dan menangkal bot spam yang menembak perintah sebelum disapa (<i>early-talker defense</i>)." }
    },
    {
      h:"DNS: buku telepon internet",
      ps:[
        "Manusia ingat nama, router butuh angka. DNS menerjemahkan <code>www.itera.ac.id</code> menjadi IP. Tidak boleh disentralisasi karena: kalau satu server pusat mati, seluruh internet mati (SPOF); volume trafik miliaran; dan latensi bagi yang jauh.",
        "Hierarkinya: <b>Root</b> (13 gugus A–M, tapi bukan 13 komputer — dipakai IP Anycast, >1.700 server fisik) → <b>TLD</b> (.com, .id) → <b>Authoritative</b> → <b>Local DNS Resolver</b> milik ISP/kampus."
      ]
    },
    {
      h:"Iterated vs Recursive: siapa yang harus kerja keras",
      ps:[
        "Pada <b>iterated query</b> (standar internet), resolver yang berkeliling. Ia bertanya ke Root, Root menjawab \"coba tanya TLD\" lalu lepas tangan. Resolver bertanya ke TLD, dijawab \"tanya authoritative\". Akhirnya ke authoritative → dapat IP.",
        "Pada <b>recursive query</b>, server \"terima beres\": resolver berkata \"kasih tahu aku IP-nya\", dan server yang mengerjakan semuanya."
      ],
      callout:{ t:"Kenapa Root tidak di-recursive-kan?", b:"Root bersifat stateless — hanya memberi alamat rujukan lalu melepas. Kalau Root dipaksa mengerjakan recursive, ia akan tumbang karena kelelahan memori antrean." },
      ps2:[
        "Saat menghitung jumlah kueri, ingat: <b>cache ikut menentukan</b>. Kalau authoritative sudah ada di cache → hanya 1 kueri. Kalau hanya TLD yang di-cache → 2 kueri. Kalau tidak ada sama sekali → 3 kueri (root, TLD, authoritative). Dan rujukan yang didapat dari permintaan sebelumnya ikut disimpan."
      ]
    }
  ]
},

/* ---------------------------------------------------------- 13 */
{
  id:"p13",
  n:"Pertemuan 13",
  ac:"#ff453a",
  title:"Keamanan Jaringan",
  desc:"Alice dan Bob mengobrol di saluran yang dikuasai Trudy. Bagaimana caranya mengobrol tanpa Trudy bisa membaca, mengubah, atau menyamar.",
  tags:["AES","RSA","PKI","TLS","Firewall"],
  chapters:[
    {
      h:"Ceritanya: tiga tokoh di saluran terbuka",
      ps:[
        "Alice dan Bob berkomunikasi lewat internet terbuka. <b>Trudy</b> mengendalikan saluran di antara mereka. Asumsinya: Trudy bisa melihat setiap bit — lewat kabel maupun udara.",
        "Empat kapabilitas Trudy: <b>eavesdropping</b> (menyadap, pasif), <b>modification & deletion</b> (mengubah/menjatuhkan paket), <b>insertion & spoofing</b> (menyuntik paket palsu, IP spoofing), <b>hijacking & DoS</b> (membajak sesi / melumpuhkan layanan)."
      ]
    },
    {
      h:"Empat pilar yang harus dilindungi",
      ps:[
        "<b>① Confidentiality</b> — hanya pengirim & penerima sah yang bisa memahami isi (AES, RSA). <b>② Message Integrity</b> — pesan tidak berubah diam-diam (SHA-256, HMAC, digital signature). <b>③ End-point Authentication</b> — masing-masing bisa membuktikan identitas (nonce/challenge-response, sertifikat X.509). <b>④ Availability</b> — layanan tetap hidup walau dibanjiri (firewall, SYN cookies)."
      ],
      callout:{ t:"Pemetaan cepat", b:"Setiap protokol keamanan (TLS, IPsec, WPA3) selalu bisa dipetakan ke empat pilar ini. Kalau soal tanya \"pilar mana?\" cek: aplikasinya kerahasiaan, integritas, identitas, atau ketersediaan." }
    },
    {
      h:"Kriptografi simetris: satu kunci, cepat, tapi repot",
      ps:[
        "Alice dan Bob berbagi satu kunci rahasia yang sama: enkripsi <code>c = K(m)</code>, dekripsi <code>m = K(c)</code>. Sangat cepat, cocok untuk data besar. Masalahnya: bagaimana mereka bertukar kunci tanpa bertemu?"
      ]
    },
    {
      h:"Perjalanan cipher: dari huruf sampai AES",
      ps:[
        "<b>Monoalphabetic cipher</b> — tiap huruf diganti huruf lain tetap. Ruang kuncinya 26! ≈ 2^88, tapi tetap mudah dipecahkan karena <b>analisis frekuensi</b>: di bahasa Inggris huruf E selalu muncul ~12,7%.",
        "<b>DES</b> (1977) — blok 64-bit, kunci 56-bit. Sudah bisa dipecahkan brute-force dalam hitungan jam. <b>3DES</b> — jalankan DES 3 kali (Encrypt–Decrypt–Encrypt), kunci efektif 112/168-bit; aman tapi 3× lebih lambat.",
        "<b>AES</b> (2001, Rijndael) — blok tetap 128-bit (State 4×4 byte). AES-128 = 10 putaran, AES-192 = 12, AES-256 = 14. Belum pernah tertembus secara praktis."
      ]
    },
    {
      h:"Empat langkah di setiap putaran AES",
      ps:[
        "<b>SubBytes</b> — ganti tiap byte pakai S-Box acak non-linear. <b>ShiftRows</b> — geser baris ke kiri supaya data menyebar antar-kolom. <b>MixColumns</b> — perkalian matriks pada kolom; ubah 1 byte memengaruhi 4 byte. <b>AddRoundKey</b> — XOR dengan round key.",
        "Tujuannya dua istilah klasik: <b>confusion</b> (hubungan kunci dan ciphertext dikaburkan) dan <b>diffusion</b> (perubahan 1 bit menyebar ke seluruh blok)."
      ]
    },
    {
      h:"Mode operasi: kenapa ECB harus dihindari",
      ps:[
        "AES hanya memproses 16 byte. Untuk data panjang, cara menyambung blok menentukan keamanannya.",
        "<b>ECB</b> — tiap blok terenkripsi sendiri. Blok plaintext kembar → ciphertext kembar. Inilah kasus \"ECB Penguin\": gambar bitmap yang dienkripsi ECB siluetnya masih terlihat jelas. <b>IV</b> = bilangan acak sekali pakai. <b>CBC</b> = XOR dengan ciphertext sebelumnya (+IV). <b>GCM</b> = AEAD: cepat paralel dan menghasilkan Auth Tag integritas — inilah mode standar TLS 1.3."
      ]
    },
    {
      h:"Prinsip Kerckhoffs: algoritma boleh dibuka",
      ps:[
        "\"Sistem kriptografi harus tetap aman walau seluruh cara kerjanya dibuka, selama kuncinya rahasia.\" Itu sebabnya AES dan RSA terbuka dan diaudit ribuan orang. Algoritma rahasia buatan sendiri (<i>security through obscurity</i>) biasanya menyimpan bug.",
        "Tingkat akses Trudy saat kriptanalisis: <b>ciphertext-only</b>, <b>known-plaintext</b> (tahu contoh plaintext–ciphertext, misal header HTTP), <b>chosen-plaintext</b> (terkuat — bebas memasukkan pesan pilihannya)."
      ]
    },
    {
      h:"RSA: kunci publik, dan cara menghitungnya",
      ps:[
        "Syarat kunci publik: <b>invertible</b> (<code>K⁻(K⁺(m)) = m</code> dan <code>K⁺(K⁻(m)) = m</code>) dan <b>trapdoor one-way</b> (mudah dihitung ke satu arah, mustahil dibalik).",
        "Konstruksi: pilih dua prima <b>p</b> dan <b>q</b> → <b>n = p·q</b> → <b>z = (p−1)(q−1)</b> → pilih <b>e</b> yang relatif prima dengan z → cari <b>d</b> sehingga <code>e·d ≡ 1 (mod z)</code>. Publik: (n, e). Privat: (n, d). Enkripsi: <code>c = mᵉ mod n</code>, dekripsi: <code>m = cᵈ mod n</code>."
      ],
      callout:{ t:"Trik cari d", b:"d = (1 + k·z)/e, coba k = 1, 2, 3, ... sampai habis dibagi e. Contoh n=57 (p=3,q=19): z=36, e=11 → k=7 → d = (1+252)/11 = 23." }
    },
    {
      h:"Menghitung RSA dengan tangan: reduksi moduli",
      ps:[
        "Jangan pernah memangkatkan penuh. Aturan emasnya: <b>ambil sisa mod n setiap kali mengali</b>. Sifat distributif: (a·b) mod n = ((a mod n)·(b mod n)) mod n.",
        "Untuk pangkat besar seperti 17²⁹ mod 35, pecah pangkat jadi penjumlahan pangkat dua: 29 = 16+8+4+1. Buat tabel kuadrat 17¹, 17², 17⁴, 17⁸, 17¹⁶ (tiap langkah di-reduce mod n), lalu kalikan suku yang aktif. Ini namanya <b>square-and-multiply</b>."
      ],
      callout:{ t:"Kenapa perlu session key", b:"RSA-2048 mengurus bilangan 617 digit — 100–1000× lebih lambat dari AES. Jadi di HTTPS: RSA/ECDHE dipakai <b>sekali</b> di awal untuk menukar Session Key 256-bit, lalu AES-GCM mengenkripsi seluruh data." }
    },
    {
      h:"Otentikasi: lima percobaan dan celahnya",
      ps:[
        "<b>ap1.0</b> — Alice bilang \"aku Alice\". Celah: Trudy tinggal bilang hal yang sama.",
        "<b>ap2.0</b> — Bob cek alamat IP sumber. Celah: IP spoofing.",
        "<b>ap3.0</b> — Alice kirim password. Celah: password plaintext disadap.",
        "<b>ap3.1</b> — password dienkripsi. Celah: <b>replay attack</b> — Trudy merekam byte terenkripsi itu, lalu memutarnya ulang besok.",
        "<b>ap4.0</b> — Bob kirim <b>nonce R</b> (bilangan acak sekali pakai) sebagai tantangan; Alice harus menjawab <code>K_A→B(R)</code>. Rekaman sesi lama tidak berguna. Mengapa ap4.0 aman? Karena membuktikan <b>liveness</b> — Alice benar-benar hadir sekarang."
      ]
    },
    {
      h:"MITM dan mengapa perlu CA",
      ps:[
        "Celah ap5.0 (versi kunci publik dari ap4.0): Trudy menyusup di tengah. Alice minta kunci publik Bob → Trudy membalas dengan kunci publik <b>miliknya sendiri</b>. Trudy mendekripsi pesan Alice, membaca/mengubah, lalu mengenkripsi ulang dengan kunci publik Bob. Bob tidak curiga.",
        "Solusinya: kunci publik harus disertifikasi otoritas tepercaya — <b>Certification Authority (CA)</b>. Sertifikat X.509 mengikat identitas domain ke kunci publik lewat tanda tangan CA. Browser sudah menyimpan daftar Root CA tepercaya (trust store)."
      ]
    },
    {
      h:"Hash dan digital signature",
      ps:[
        "Fungsi hash memetakan dokumen sepanjang apa pun jadi intisari tetap: SHA-256 selalu 256 bit. Sifatnya one-way, <b>collision resistance</b>, dan <b>avalanche effect</b> — ubah 1 bit input, >50% bit output berubah.",
        "<b>Digital signature</b>: Bob menghitung hash dokumen lalu mengenkripsi hash itu dengan kunci <b>privatnya</b>: <code>s = K⁻(H(m))</code>. Penerima cek apakah <code>K⁺(s) == H(m)</code>. Dijamin: integritas + <b>non-repudiation</b> (tak bisa disangkal)."
      ],
      callout:{ t:"Bedakan MAC vs signature", b:"MAC/HMAC memakai kunci simetris bersama → cepat, tapi tidak punya non-repudiation karena penerima juga memegang kunci itu. Digital signature memakai kunci privat → tak bisa disangkal. Dan perhatikan: yang ditandatangani adalah H(m), bukan m langsung — karena digest hanya 256 bit sehingga jauh lebih cepat." }
    },
    {
      h:"Tiga lapisan pertahanan: TLS, IPsec, WPA3",
      ps:[
        "<b>TLS 1.3 (Layer 4/7)</b> — handshake <b>1-RTT</b> (TLS 1.2 butuh 2-RTT). Klien langsung mengirim KeyShare ECDHE di ClientHello. Menghapus paksa RC4, 3DES, MD5, SHA-1, dan RSA statis tanpa forward secrecy. Ada juga 0-RTT resumption.",
        "<b>IPsec (Layer 3)</b> — mengenkripsi seluruh datagram IP. Mode tunnel + ESP untuk VPN site-to-site, pendukungnya IKEv2.",
        "<b>WPA3 (Layer 2)</b> — handshake Dragonfly/SAE sehingga tahan offline dictionary attack; enkripsi AES-CCMP/GCMP."
      ],
      callout:{ t:"Batasannya penting", b:"WPA3 hanya mengenkripsi link radio dari HP ke Access Point. Begitu masuk kabel, sudah terbuka lagi — kecuali ada TLS. Jadi kalimat \"WPA3 mengenkripsi data sampai ke web server di DMZ\" itu salah." }
    },
    {
      h:"Dari firewall ke DMZ, dan serangan DoS",
      ps:[
        "<b>Firewall stateless</b> (ACL) menilai tiap paket sendiri-sendiri, tanpa ingat apakah paket itu bagian dari koneksi yang sah. <b>Firewall stateful</b> menyimpan tabel koneksi aktif, sehingga bisa menolak paket ACK yang tidak ada koneksi sah sebelumnya.",
        "<b>IDS</b> bersifat pasif — dipasang di port mirror, hanya mengirim alert. <b>IPS</b> inline — bisa langsung men-drop paket.",
        "Serangan <b>TCP SYN flooding</b> membanjiri server dengan SYN tanpa menyelesaikan handshake. Mitigasinya <b>SYN cookies</b> — server tidak mengalokasikan state sampai handshake selesai.",
        "<b>DMZ</b> adalah zona netral untuk server publik (Web, DNS, Mail). Server database tetap di LAN internal di balik firewall dalam."
      ]
    }
  ]
},

/* ---------------------------------------------------------- 14 */
{
  id:"p14",
  n:"Pertemuan 14",
  ac:"#5e5ce6",
  title:"Wireless & Mobile Networks",
  desc:"Sinyal lewat udara, Wi-Fi yang saling bertabrakan, jaringan seluler 4G/5G, dan bagaimana koneksi tetap hidup saat kamu berpindah menara.",
  tags:["CSMA/CA","RTS/CTS","4G/5G","Mobile IP"],
  chapters:[
    {
      h:"Dua hal yang sering tertukar: wireless ≠ mobile",
      ps:[
        "<b>Wireless</b> artinya sinyal lewat udara. <b>Mobile</b> artinya perangkatnya bergerak. Smart TV tersambung Wi-Fi tapi diam di ruang tamu: wireless, tidak mobile.",
        "Ada dua mode: <b>infrastructure</b> (semua lewat Access Point, mendukung handoff) dan <b>ad-hoc/mesh</b> (perangkat langsung satu sama lain, tanpa AP pusat — AirDrop, Wi-Fi Direct)."
      ]
    },
    {
      h:"Kenapa udara lebih susah daripada kabel",
      ps:[
        "① <b>Path loss</b> — <code>Path Loss ∝ (f·d)²</code>. Karena bergantung frekuensi, 5 GHz melemah lebih cepat menembus tembok daripada 2,4 GHz.",
        "② <b>Multipath</b> — sinyal memantul, versi langsung dan pantulan tiba bersamaan dan saling mengganggu.",
        "③ <b>Interferensi</b> — pita 2,4 GHz dipakai Wi-Fi tetangga, Bluetooth, dan microwave sekaligus."
      ]
    },
    {
      h:"Membaca kekuatan sinyal dalam dBm",
      ps:[
        "<b>SNR</b> (Signal-to-Noise Ratio) = perbandingan sinyal asli terhadap noise, dalam dB. Makin tinggi makin bersih. <b>BER</b> = peluang bit rusak.",
        "<b>RSSI</b> = kekuatan sinyal terima, satuannya negatif dBm. Makin dekat ke 0, makin kuat."
      ],
      table:{
        head:["RSSI","Arti"],
        rows:[
          ["−30 s.d. −50 dBm","sangat baik"],
          ["−67 dBm","batas aman Zoom/VoIP"],
          ["≤ −80 dBm","lemah, mudah putus"],
          ["~ −95 dBm","noise floor (bising dasar)"]
        ]
      },
      callout:{ t:"Rumus", b:"SNR (dB) = RSSI (dBm) − Noise Floor (dBm). Sinyal −62 dBm dengan noise −74 dBm → SNR hanya 12 dB, padahal angkanya kelihatan bagus. Dua angka −50 dan −70: tiap beda 10 dB = 10 kali daya, jadi −50 dBm seratus kali lebih kuat." }
    },
    {
      h:"Perangkat menyesuaikan diri",
      ps:[
        "Saat menjauh dari AP dan SNR turun, Wi-Fi/4G otomatis menurunkan jenis modulasi: dekat AP (SNR ≥30 dB) pakai QAM-256/1024 → cepat tapi mudah error; jarak sedang (~20 dB) → QAM-16; jauh (~10 dB) → BPSK, lambat tapi tahan.",
        "Menaikkan TX power memang memperbaiki SNR, tapi baterai cepat habis dan mengganggu AP sebelah."
      ]
    },
    {
      h:"Wi-Fi: generasi dan kanal",
      table:{
        head:["Standar","Nama","Kecepatan","Pita"],
        rows:[
          ["802.11b/g","Wi-Fi 1/3","11–54 Mbps","2,4 GHz"],
          ["802.11n","Wi-Fi 4","600 Mbps","2,4/5 GHz"],
          ["802.11ac","Wi-Fi 5","3,47 Gbps","5 GHz"],
          ["802.11ax","Wi-Fi 6/6E","9,6–14 Gbps","2,4/5/6 GHz"],
          ["802.11be","Wi-Fi 7","sampai 46 Gbps","2,4/5/6 GHz"],
          ["802.11ah","HaLow","347 Mbps","900 MHz"]
        ]
      },
      ps:[
        "<b>BSS</b> = satu sel (1 AP + perangkatnya). <b>ESS</b> = beberapa BSS digabung dengan SSID sama supaya bisa berpindah ruangan.",
        "Pita 2,4 GHz punya 11 kanal berjarak 5 MHz, sedangkan lebar satu kanal Wi-Fi 22 MHz — jadi kanal berdekatan tumpang tindih. Aturannya: <b>pakai hanya kanal 1, 6, atau 11</b>."
      ]
    },
    {
      h:"Cara HP tersambung: passive vs active scanning",
      ps:[
        "<b>Passive</b> — AP rutin menyiarkan <b>Beacon</b> berisi SSID dan BSSID. Klien hanya mendengarkan, memilih yang terkuat, lalu kirim Association Request → Association Response. Hemat baterai.",
        "<b>Active</b> — klien menyiarkan <b>Probe Request</b>, semua AP membalas Probe Response. Lebih cepat dan bisa menemukan Hidden SSID.",
        "Setelah terhubung: verifikasi keamanan (WPA2/WPA3), lalu minta IP via DHCP."
      ]
    },
    {
      h:"Mengapa Wi-Fi memakai CSMA/CA, bukan CSMA/CD",
      ps:[
        "Di kabel, Anda bisa mendeteksi tabrakan sambil mengirim (CD). Di udara, itu tidak mungkin karena sinyal antena sendiri jauh lebih kuat dari sinyal terima — radio tidak bisa mendengar tabrakan.",
        "Lalu ada <b>hidden terminal</b>: A dan C sama-sama menjangkau AP (B), tapi tidak saling mendengar. Keduanya mengirim bersamaan → tabrakan di B.",
        "<b>CSMA/CA</b> = mencegah sebelum mengirim: cek kanal kosong selama DIFS, kalau sibuk tunda dengan random backoff, lalu tunggu <b>ACK</b> setelah SIFS. Kalau tidak ada ACK, rentang tunggu digandakan (CW×2)."
      ],
      callout:{ t:"Bedanya yang harus dihafal", b:"Ethernet = CD (deteksi tabrakan saat mengirim). Wi-Fi = CA (cegah sebelum mengirim) dan wajib ada ACK di Layer 2." }
    },
    {
      h:"RTS/CTS dan kenapa frame Wi-Fi punya 4 alamat",
      ps:[
        "A mengirim <b>RTS</b> (Request to Send) pendek ke AP. AP membalas <b>CTS</b> (Clear to Send) ke segala arah — sehingga node C yang tersembunyi ikut mendengarnya. CTS menyertakan durasi (<b>NAV</b>); C lalu menunda kirim sampai timer habis. A mengirim data tanpa tabrakan, ditutup ACK.",
        "RTS sendiri masih bisa bertabrakan, tapi kerugiannya kecil karena ukurannya pendek — jauh lebih baik daripada mengulang frame 1500 byte.",
        "Frame Wi-Fi punya 4 alamat MAC (Ethernet hanya 2): Addr 1 = penerima langsung di udara, Addr 2 = pengirim langsung, Addr 3 = MAC router gateway di jaringan kabel, Addr 4 = khusus sambungan antar-AP."
      ]
    },
    {
      h:"Dua efek performa yang sering keluar di soal",
      ps:[
        "<b>802.11 Rate Anomaly</b> — satu HP jauh di ujung gedung turun ke 1 Mbps. CSMA/CA memberi jatah giliran per paket secara merata, bukan per lama waktu memakai udara. Untuk mengirim 1 paket yang sama, HP itu memakai waktu udara ~54× lebih lama. Akibatnya <b>semua</b> klien di AP itu ikut melambat. Ini alasan admin membatasi minimum data rate.",
        "<b>TCP salah paham noise</b> — TCP mengira paket hilang = jaringan macet, lalu memangkas cwnd separuh (AIMD). Di Wi-Fi, paket sering hilang karena gangguan sinyal, bukan karena kemacetan. Obatnya: Wi-Fi mengirim ulang cepat di Layer 2 (ARQ/ACK) sebelum TCP sadar, plus TCP BBR dan Airtime Fairness."
      ]
    },
    {
      h:"Bluetooth: cara lain membagi jalur",
      ps:[
        "Jarak dekat (<10 m) di pita 2,4 GHz, kecepatan 2–3 Mbps. Sistem <b>piconet</b>: 1 Master mengatur giliran (polling) untuk maksimal 7 active client.",
        "Kenapa tidak terganggu Wi-Fi walau pita sama? <b>FHSS</b> — melompat acak di 79 kanal sebanyak 1.600 kali per detik. <b>BLE</b> dirancang sangat hemat daya untuk sensor, smartwatch, dan pelacak."
      ]
    },
    {
      h:"Seluler: 4G LTE",
      ps:[
        "<b>UE</b> (ponsel) punya identitas kartu SIM 64-bit bernama <b>IMSI</b>. <b>eNode-B</b> = menara BTS. <b>MME</b> dan <b>HSS</b> = jalur kontrol (otentikasi, paging, pindah menara). <b>S-GW</b> dan <b>P-GW</b> = jalur data, mengalirkan paket lewat <b>terowongan GTP</b>.",
        "Pembagian pita: <b>OFDM</b> membagi spektrum jadi kotak frekuensi × slot waktu, lalu menara membagikan kotak itu secara dinamis ke ratusan ponsel. Berjalan di pita berlisensi operator (600–2600 MHz), jadi lebih bebas interferensi liar."
      ]
    },
    {
      h:"5G New Radio",
      ps:[
        "Target: 10× lebih cepat, delay <1 ms, 100× kapasitas. Dua pita: <b>FR1</b> (450 MHz–6 GHz) untuk cakupan luas, <b>FR2 mmWave</b> (24–52 GHz) untuk kecepatan tertinggi — tapi susah menembus tembok, jadi jaraknya hanya 10–100 m dan dipakai <b>beamforming</b> + banyak pico-cell.",
        "Tiga layanan: <b>eMBB</b> (video 4K/AR), <b>URLLC</b> (mobil otonom, medis), <b>mMTC</b> (ribuan sensor smart city)."
      ]
    },
    {
      h:"Mobile IP: bagaimana koneksi tetap hidup saat berpindah",
      ps:[
        "Masalahnya: kalau IP-mu berubah di tengah sesi, koneksi TCP 4-tuple (Src IP, Src Port, Dst IP, Dst Port) langsung putus. Tapi kita juga tidak bisa menyiarkan rute /32 tiap ponsel ke BGP global — tabel routing dunia akan membengkak.",
        "Solusinya: pisahkan <b>alamat identitas</b> dari <b>alamat lokasi</b>. <b>Home Network</b> = jaringan asal. <b>Home Agent</b> = penjaga yang mencatat lokasi terbarumu. <b>Visited Network</b> = jaringan yang sedang dikunjungi. <b>Care-of Address (CoA)</b> = alamat sementara di sana.",
        "Analogi: Home Address = alamat KTP. CoA = alamat penginapan sementara. Home Agent = orang rumah yang meneruskan kiriman ke penginapan."
      ]
    },
    {
      h:"Indirect vs Direct, dan menghitung delay",
      ps:[
        "<b>Indirect Routing</b> — pengirim selalu mengirim ke Home Address; Home Agent menangkap lalu membungkusnya (tunnel IP-in-IP) ke CoA. Kekurangannya: <b>Triangle Routing</b> — paket memutar ke jaringan asal dulu walau pengirim dan penerima sama-sama di kota yang sama.",
        "<b>Direct Routing</b> — pengirim bertanya dulu ke Home Network untuk mendapat CoA, lalu mengirim langsung ke Visited Network."
      ],
      callout:{ t:"Cara hitung soal delay", b:"Indirect = (C→HA) + (HA→Visited) + (Visited→MN). Direct = (C→Visited) + (Visited→MN). Selisihnya bisa besar: contoh 35+45+8 = 88 ms indirect, 25+8 = 33 ms direct, beda 55 ms. Perhatikan bahwa pada Direct, lookup CoA ke Home Network tidak dihitung sebagai jalur data." }
    },
    {
      h:"Mobile IP di 4G dan proses pindah menara",
      ps:[
        "Tiga langkah RFC 5944: ① <b>Agent Discovery</b> — FA menyiarkan iklan ICMP berisi CoA; ② <b>Registration</b> via UDP port 434 — MN mendaftarkan CoA ke HA; ③ <b>Tunneling</b> — HA membungkus paket, FA membukanya. Pada Mobile IPv6 tidak perlu Foreign Agent (colocated CoA via DHCPv6/SLAAC).",
        "Di 4G, terowongan GTP memainkan peran ini. Saat HP berpindah menara: menara lama mendeteksi sinyal melemah → mengirim Handover Request → meneruskan sisa paket → HP tersinkronisasi ke menara baru → menara baru melapor ke MME/S-GW agar ujung terowongan dipindah <b>tanpa mengganti IP HP</b>. Selesai dalam puluhan milidetik."
      ]
    },
    {
      h:"Desain banyak AP: CCI vs ACI",
      ps:[
        "<b>CCI</b> (Co-Channel Interference) — dua AP di kanal <b>sama</b>. Masih saling menghormati lewat CSMA/CA, jadi tidak terlalu merusak. <b>ACI</b> (Adjacent-Channel Interference) — kanal <b>berdempetan</b> (misal 1 vs 3). Karena tidak saling mengenali, langsung bertabrakan. ACI lebih merusak.",
        "Pita 5 GHz jauh lebih lega: banyak kanal 20 MHz tidak tumpang tindih (UNII-1 Ch 36–48, UNII-3 Ch 149–161; kanal DFS 52–144 harus menghindari radar).",
        "<b>Sticky Client</b> — HP yang sudah naik ke lantai 2 tetap bertahan di AP lantai 1 yang lemah. Hindari TX Power 100%; jaga overlap 15–20% dan batas pertemuan AP di sekitar −67 dBm."
      ]
    },
    {
      h:"Empat kesilapan klasik saat setting AP",
      ps:[
        "① <b>Salah colok ke port WAN</b> → Double-NAT, klien di subnet terpisah tak bisa akses server lokal. Kalau mau AP murni: colok ke port LAN dan matikan DHCP AP.",
        "② <b>Lebar kanal 40 MHz di 2,4 GHz</b> → memakan hampir seluruh pita dan memicu ACI.",
        "③ <b>Kanal dibiarkan Auto</b> → AP sering memilih Ch 2 atau Ch 4 yang berdempetan.",
        "④ <b>Lupa Client Isolation di Wi-Fi tamu</b> → pengguna tamu bisa saling menyerang."
      ]
    }
  ]
},

/* ---------------------------------------------------------- 15 */
{
  id:"p15",
  n:"Pertemuan 15",
  ac:"#bf5af2",
  title:"Studi Kasus, IoT & Tren",
  desc:"Jaringan rumah, sensor bertenaga baterai, jaringan yang diatur satu otak pusat, dan cara keamanan modern mengubah aturan mainnya.",
  tags:["SOHO","MQTT","SDN","Zero Trust"],
  chapters:[
    {
      h:"SOHO: jaringan yang paling dekat denganmu",
      ps:[
        "SOHO = Small Office / Home Office, sekitar 5–50 perangkat. Satu router all-in-one sudah punya NAT, switch, Wi-Fi AP, DHCP, dan firewall.",
        "Risikonya: IP Camera atau Smart TV murah jarang dapat pembaruan keamanan. Kalau satu perangkat itu diretas, ia bisa mengintip laptop kerja atau NAS. Solusinya: <b>pisahkan jadi VLAN</b> — VLAN 10 private (laptop kerja, NAS), VLAN 20 IoT (hanya boleh internet, blokir akses LAN), VLAN 30 guest (captive portal)."
      ]
    },
    {
      h:"NAT/PAT: bagaimana puluhan perangkat berbagi satu IP publik",
      ps:[
        "IP lokal tidak bisa dirutekan di internet. Router NAT menerjemahkannya ke satu IP publik dari ISP. Versi sehari-hari adalah <b>PAT</b>: membedakan koneksi lewat nomor port.",
        "Tiga langkah: ① ganti IP pengirim dengan IP publik + port unik; ② catat pasangan [IP:Port LAN ↔ IP:Port WAN] di tabel NAT dalam RAM; ③ saat balasan datang ke port itu, router mengecek tabel lalu meneruskan ke perangkat asal.",
        "Koneksi masuk yang tidak ada di tabel otomatis ditolak — kecuali dibuka manual lewat <b>port forwarding</b>."
      ]
    },
    {
      h:"Bufferbloat: kenapa ping melonjak saat ada yang mengunduh",
      ps:[
        "Gejalanya: begitu ada perangkat mengunduh file besar, ping game naik dari 15 ms ke 450 ms. Penyebabnya <b>buffer router yang terlalu besar</b> — antrean FIFO menumpuk paket unduhan sehingga paket kecil ikut tertahan.",
        "Solusinya <b>SQM</b>: <b>FQ-CoDel</b> memisah tiap koneksi ke jalur antrean sendiri sehingga paket kecil (DNS, Zoom, game) langsung melintas. <b>CAKE</b> (di OpenWrt) menjaga delay tetap di bawah 5 ms walau kapasitas terpakai 100%.",
        "Intinya: menambah bandwidth belum tentu menghilangkan lag kalau buffer menumpuk."
      ]
    },
    {
      h:"WireGuard vs OpenVPN",
      table:{
        head:["","OpenVPN","WireGuard"],
        rows:[
          ["Ruang eksekusi","user-space","kernel-space"],
          ["Beban CPU","lebih tinggi","lebih rendah"],
          ["Ukuran kode","&gt;100.000 baris","~4.000 baris"],
          ["Sambung ulang","lebih lambat","cepat (cryptokey routing)"]
        ]
      },
      ps:["Aliasan sederhananya: WireGuard kecil, ringan, cepat sambung ulang saat kamu pindah dari Wi-Fi ke 4G."]
    },
    {
      h:"Tiga lapisan IoT",
      ps:[
        "① <b>Perception layer</b> — sensor dan aktuator dengan mikrokontroler hemat daya (ESP32/STM32). ② <b>Network & gateway layer</b> — menyambungkan jaringan lokal (LoRa/Zigbee/BLE) ke internet, mengubah protokol, mengenkripsi. ③ <b>Application & cloud layer</b> — server, penyimpanan big data, model ML, dashboard.",
        "Perangkatnya <b>constrained</b>: RAM <64 KB, flash <512 KB. Karena itu protokol berat seperti HTTP biasa tidak cocok."
      ]
    },
    {
      h:"LPWAN: LoRaWAN vs NB-IoT",
      table:{
        head:["","LoRaWAN","NB-IoT"],
        rows:[
          ["Frekuensi","bebas lisensi (915/923 MHz)","berlisensi (menara 4G)"],
          ["Modulasi","Chirp Spread Spectrum","seluler standar"],
          ["Gateway","bisa bikin sendiri","milik operator"],
          ["Biaya","tanpa langganan","perlu SIM/eSIM + langganan"]
        ]
      },
      ps:["Contoh: sensor perkebunan di area tanpa sinyal seluler → LoRaWAN. Meteran air PDAM di tengah kota → NB-IoT lewat menara operator."]
    },
    {
      h:"MQTT vs CoAP",
      ps:[
        "Header HTTP ~1 KB terlalu boros untuk sensor kecil. <b>MQTT</b> berjalan di TCP (port 1883/8883) dengan header dasar hanya 2 byte. Polanya <b>publish/subscribe</b>: publisher mengirim ke topik di <b>broker</b>, semua subscriber yang berlangganan topik itu menerima.",
        "Tiga level QoS: <b>QoS 0</b> at most once (kirim tanpa konfirmasi, untuk telemetri berkala), <b>QoS 1</b> at least once (wajib PUBACK, untuk data penting), <b>QoS 2</b> exactly once (4 langkah konfirmasi, untuk perintah darurat).",
        "<b>CoAP</b> berjalan di UDP (port 5683), pola request/response ringan untuk komunikasi langsung antar-sensor."
      ]
    },
    {
      h:"Edge computing: kenapa tidak semuanya di cloud",
      ps:[
        "Tiga kendala: ① <b>latensi</b> — bolak-balik ke cloud 80–200 ms, sedangkan rem darurat robot butuh <5 ms; ② <b>bandwidth</b> — ratusan kamera 4K mengunggah video mentah akan memenuhi koneksi; ③ <b>privasi</b> — rekam medis atau data produksi lebih aman diproses lokal dulu.",
        "Pembagiannya bertingkat: Sensor → Edge Gateway → Fog → Cloud. Edge untuk keputusan cepat, cloud untuk penyimpanan dan analisis jangka panjang.",
        "Di pabrik: Edge Gateway punya port RS-485 Modbus, CAN Bus, GPIO, dan chip AI lokal (NPU, Coral TPU, Jetson). <b>Training</b> model di cloud GPU, <b>inference</b> di edge."
      ]
    },
    {
      h:"SDN: memisahkan otak dan otot",
      ps:[
        "Dulu, tiap router punya otaknya sendiri. Dengan 100 switch, admin harus menyetel satu per satu lewat CLI.",
        "SDN memisahkan <b>control plane</b> (otak) dan <b>data plane</b> (otot). Satu <b>SDN Controller</b> melihat seluruh peta jaringan; switch di bawah tinggal mengikuti perintah.",
        "Tiga lapisan: <b>aplikasi</b> (program pembuat kebijakan: firewall, load balancer) ↔ <b>northbound API</b> (REST) ↔ <b>controller</b> ↔ <b>southbound</b> (OpenFlow) ↔ <b>switch</b>."
      ],
      callout:{ t:"Cara gampang ingat arah API", b:"Northbound = ke atas, menuju aplikasi/admin. Southbound = ke bawah, menuju switch." }
    },
    {
      h:"OpenFlow: aturan \"jika–maka\" di switch",
      ps:[
        "Switch bekerja dengan tabel aturan: <b>Match</b> (jika cocok — MAC, VLAN, IP, port) → <b>Action</b> (maka — forward, drop, modify).",
        "Kalau paket datang dan belum ada aturannya (<b>table-miss</b>): switch bertanya ke controller (<code>OFPT_PACKET_IN</code>) → controller mengirim aturan baru (<code>OFPT_FLOW_MOD</code>) → paket sejenis berikutnya langsung diteruskan switch tanpa bertanya lagi.",
        "Karena aturannya bisa diubah kapan saja lewat software, satu switch OpenFlow bisa merangkap switch, router, firewall, atau NAT."
      ]
    },
    {
      h:"NFV: dari banyak kotak fisik jadi aplikasi virtual",
      ps:[
        "Dulu butuh firewall, NAT, dan IDS → beli 3 perangkat fisik mahal dan makan rak. <b>NFV</b> mengubahnya jadi aplikasi virtual (<b>VNF</b>) di satu server pakai VM atau container — mirip smartphone yang menggantikan kamera, kalkulator, dan GPS.",
        "Alur berantainya (<b>SFC</b>): Internet → vFirewall → vNAT → vDPI → Web Server.",
        "<b>SDN</b> mengatur <i>jalannya</i> paket. <b>NFV</b> menyediakan <i>pos pemeriksaan</i> virtualnya. Bedakan keduanya."
      ]
    },
    {
      h:"Zero Trust: jangan percaya lokasi",
      ps:[
        "Model lama <i>castle-and-moat</i> menganggap semua yang di dalam LAN itu aman. Kalau satu PC diretas, penyerang bebas berpindah ke komputer lain (<i>lateral movement</i>).",
        "Tiga prinsip <b>Zero Trust</b> (NIST SP 800-207): ① <b>Never trust, always verify</b> — verifikasi ulang setiap permintaan, walau dari dalam kantor; ② <b>Least privilege</b> — hak akses seminimal mungkin (micro-segmentation); ③ <b>Assume breach</b> — rancang dengan asumsi jaringan sudah bisa disusupi, jadi enkripsi end-to-end selalu aktif."
      ]
    },
    {
      h:"Botnet Mirai: pelajaran dari CCTV rumahan",
      ps:[
        "Tahun 2016, serangan DDoS lebih dari 1 Tbps melumpuhkan DNS Dyn — Twitter, Netflix, Spotify, GitHub ikut tidak bisa diakses.",
        "Celahnya: Mirai memindai IP publik untuk mencari IP Camera dan DVR yang membuka <b>port 23 (Telnet)</b>, lalu mencoba <b>daftar 60 password bawaan</b> (admin:admin, root:xc3511).",
        "Pencegahannya: ganti password bawaan, matikan Telnet, dan pisahkan perangkat IoT ke VLAN sendiri — persis seperti saran di bagian SOHO."
      ]
    },
    {
      h:"AI di jaringan, etika, dan hukum",
      ps:[
        "<b>AIOps</b> (pertahanan) — memantau jutaan log per detik, unsupervised learning untuk mengenali serangan zero-day, self-healing network. <b>Adversarial AI</b> (serangan) — penyerang menyisipkan perubahan kecil pada pola paket (<i>feature perturbation</i>) sehingga model keamanan keliru mengira trafik berbahaya itu normal.",
        "<b>DPI</b> (Deep Packet Inspection) bisa membaca isi paket sampai Layer 7. Manfaatnya memblokir malware dan mencegah kebocoran dokumen; risikonya menyalahgunakan privasi. Karena itu di Indonesia berlaku <b>UU PDP No. 27/2022</b> — penyelenggara dilarang mengolah data pribadi tanpa dasar hukum atau persetujuan jelas.",
        "<b>Netralitas internet</b> — ISP wajib memperlakukan semua lalu lintas setara. Kalau ISP menjual \"fast lane\" berbayar, startup kecil dan situs kampus terdorong ke jalur lambat."
      ]
    },
    {
      h:"Ditutup: satu semester dalam satu tarikan napas",
      ps:[
        "Dari bawah ke atas: media fisik (kabel & nirkabel, Ethernet CSMA/CD, Wi-Fi CSMA/CA) → Network layer (IP, subnetting, VLSM, routing OSPF/BGP, NAT, DHCP) → Transport (port, UDP, TCP 3-way handshake, flow & congestion control) → Aplikasi & tren (DNS, HTTP/3, TLS 1.3, RSA & AES, IoT MQTT, SDN, NFV, Zero Trust).",
        "Kalau ada masalah jaringan apa pun, urutkan dari bawah ke atas — jangan langsung menebak. Itulah inti seluruh mata kuliah ini."
      ],
      callout:{ t:"Kisi-kisi UAS", b:"① Subnetting/VLSM & membaca tabel rute. ② Cara kerja TCP: 3-way handshake, sequence number, congestion. ③ Keamanan: simetris vs asimetris, tanda tangan digital, PKI. ④ Nirkabel & tren: SNR Wi-Fi, handoff seluler, IoT MQTT, konsep SDN." }
    }
  ]
}
];
