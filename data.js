// ===== SEMUA TULISAN BISA DIUBAH DI SINI =====
const DATA = {
  // "ulangtahun" atau "cinta" (tanpa ucapan ulang tahun)
  acara: "ulangtahun",
  penerima: "Ami",
  pengirim: "Your bf",

  ulangtahun: {
    spanduk: ["happy", "birthday,", "Ami!"],
    tanya: ["Ami, mau bikin satu permohonan?", "Yakin nggak mau? Satu aja kok.", "Beneran? Lilinnya udah nyala, lho.", "Oke, tombol “Nggak”-nya aku kecilin, ya."],
    buku: "Buku ulang tahun Ami",
    kaki: "tutup mata, terus bikin permohonan",
    ajak: "Ketuk kuenya buat tiup lilin",
    selesai: "Semoga permohonanmu dikabulkan",
    surat: [
      "Buat Ami,",
      "Selamat ulang tahun, sayang.",
      "Aku bikin tempat kecil ini khusus buat kamu. Isinya lagu, foto-fotomu yang aku simpan, dan beberapa hal yang kadang susah aku omongin langsung.",
      "Makasih ya udah jadi kamu. Yang senyumnya bikin hariku enteng, yang mukanya lucu bahkan waktu lagi cemberut. Aku suka semua versinya.",
      "Semoga tahun ini baik sama kamu. Kalau ada hari yang berat, ingat, kamu nggak sendirian. Ada aku.",
      "Aku sayang kamu, hari ini dan besok-besok juga."
    ]
  },
  cinta: {
    spanduk: ["buat", "kesayanganku,", "Ami!"],
    tanya: ["Ami, mau buka hadiah kecil dari aku?", "Yakin nggak mau? Kecil aja kok.", "Beneran? Aku udah nyiapin, lho.", "Oke, tombol “Nggak”-nya aku kecilin, ya."],
    buku: "Buku tentang Ami",
    kaki: "terima kasih sudah jadi kamu",
    ajak: "Ketuk kuenya, ada satu harapan buat kita",
    selesai: "Semoga kita selalu bareng",
    surat: [
      "Buat Ami,",
      "Hari ini nggak harus spesial buat aku bilang ini.",
      "Aku bikin tempat kecil ini khusus buat kamu. Isinya lagu, foto-fotomu yang aku simpan, dan beberapa hal yang kadang susah aku omongin langsung.",
      "Makasih ya udah jadi kamu. Yang senyumnya bikin hariku enteng, yang mukanya lucu bahkan waktu lagi cemberut. Aku suka semua versinya.",
      "Kalau ada hari yang berat, ingat, kamu nggak sendirian. Ada aku.",
      "Aku sayang kamu, hari ini dan besok-besok juga."
    ]
  },


  // ===== menu tambahan =====
  cerita: [
    ["bab 1", "Pertama ketemu", "Belum ada yang spesial, cuma obrolan biasa. Tapi pulangnya aku inget terus."],
    ["bab 2", "Mulai sering ngobrol", "Dari “udah makan?” sampai cerita yang nggak penting. Semuanya jadi penting."],
    ["bab 3", "Ketawa di hal yang sama", "Kita ketawa di hal yang sama, dan aku sadar aku nyaman sama kamu."],
    ["bab 4", "Hari ini", "Dan sekarang aku bikin tempat kecil ini. Isinya semua tentang kamu."]
  ],
  alasan: [
    "Senyummu yang bikin hariku enteng",
    "Cara kamu ketawa",
    "Suaramu waktu cerita hal yang kamu suka",
    "Muka cemberutmu yang katanya nggak marah",
    "Cara kamu peduli ke orang lain",
    "Kamu kuat, lebih dari yang kamu kira",
    "Matamu waktu cerita",
    "Sabarmu sama aku",
    "Kamu selalu jadi tempat pulang",
    "Cara kamu ngambek, lucu",
    "Kamu dengerin ceritaku yang berulang",
    "Cara kamu nyemangatin aku",
    "Kamu bikin hal biasa jadi seru",
    "Dan semua hal yang belum sempet aku bilang"
  ],
  janji: [
    "Aku bakal dengerin ceritamu, walau udah pernah kamu ceritain.",
    "Aku bakal ada di hari-hari kamu yang berat, bukan cuma yang seru.",
    "Aku bakal inget hal-hal kecil yang kamu suka.",
    "Aku bakal minta maaf kalau salah — beneran, bukan biar cepet kelar.",
    "Aku bakal jaga kamu, sejauh yang aku bisa.",
    "Dan aku bakal tetep milih kamu, hari ini dan setelahnya."
  ],

  katasifat: ["manis", "lucu", "kuat", "baik", "cantik", "hangat", "ajaib", "punyaku"],
  buket: ["Senyummu", "Caramu ketawa", "Muka cemberutmu", "Matamu", "Suaramu", "Sabarmu", "Semua tentang kamu"],
  fotoUtama: "32.jpg",
  // foto untuk bintang kenangan
  bintang: ["01.jpg", "03.jpg", "06.jpg", "16.jpg", "17.jpg", "27.jpg", "31.jpg", "36.jpg", "38.jpg", "40.jpg", "46.jpg", "49.jpg", "52.jpg", "55.jpg", "64.jpg", "65.jpg"],
  lagu: [
    ["1-thinking-out-loud.mp3", "Ed Sheeran - Thinking Out Loud", ""],
    ["2-perfect.mp3", "Ed Sheeran - Perfect", ""],
    ["3-all-of-me.mp3", "John Legend - All of Me", ""],
    ["4-lover.mp3", "Taylor Swift - Lover", ""]
  ],
  bulan: ["Oktober", "November", "Desember"],
  // [file, bulan ke-, lebar/tinggi]
  foto: [
    ["01.jpg",0,0.56], ["02.jpg",0,0.56], ["03.jpg",0,0.56], ["04.jpg",0,0.56], ["05.jpg",0,1.78],
    ["06.jpg",0,1.33], ["07.jpg",0,0.75], ["08.jpg",0,0.75], ["09.jpg",0,0.75], ["10.jpg",0,0.75],
    ["11.jpg",0,0.75], ["12.jpg",0,0.75], ["13.jpg",0,0.75], ["14.jpg",0,0.56], ["15.jpg",0,0.56],
    ["16.jpg",0,0.75], ["17.jpg",0,0.75], ["18.jpg",0,0.75], ["19.jpg",0,0.56], ["20.jpg",0,0.56],
    ["21.jpg",0,1.33], ["22.jpg",0,1.33], ["23.jpg",0,0.56], ["24.jpg",0,0.56], ["25.jpg",0,0.56],
    ["26.jpg",1,0.56], ["27.jpg",1,1.33], ["28.jpg",1,1.33], ["29.jpg",1,1.12], ["30.jpg",1,1.12],
    ["31.jpg",1,1.12], ["32.jpg",1,1.12], ["33.jpg",1,1.12], ["34.jpg",1,1.12], ["35.jpg",1,0.56],
    ["36.jpg",1,0.75], ["37.jpg",1,0.75], ["38.jpg",1,0.75], ["39.jpg",1,0.56], ["40.jpg",1,0.75],
    ["41.jpg",1,0.56], ["42.jpg",1,0.75], ["43.jpg",1,0.75], ["44.jpg",1,1.78], ["45.jpg",1,0.56],
    ["46.jpg",1,0.56], ["47.jpg",1,0.56], ["48.jpg",1,0.56], ["49.jpg",1,0.56], ["50.jpg",1,0.56],
    ["51.jpg",1,0.56], ["52.jpg",1,1.78], ["53.jpg",1,0.75], ["54.jpg",1,0.75], ["55.jpg",1,0.75],
    ["56.jpg",1,0.75], ["57.jpg",1,0.56], ["58.jpg",2,1.78], ["59.jpg",2,0.75], ["60.jpg",2,0.56],
    ["61.jpg",2,0.56], ["62.jpg",2,0.56], ["63.jpg",2,0.56], ["64.jpg",2,0.56], ["65.jpg",2,0.56],
    ["66.jpg",2,0.56], ["67.jpg",1,0.56]
  ]
};
