## Tujuan
- Pada layar fullscreen MacBook (≥1280px), teks “Hello” dan subteks di kolom kiri lebih dekat ke sisi kiri.
- Teks motivasi di kolom kanan lebih dekat ke sisi kanan.

## Perubahan yang Diusulkan
1. Kurangi padding horizontal wrapper section pada layar besar
   - File: `src/components/home/Hero.tsx`
   - Baris: `section` (sekitar `Hero.tsx:12`)
   - Ubah `className="... px-4 ..."` menjadi responsif: `px-2 sm:px-4 lg:px-4 xl:px-0`
   - Efek: Mengurangi jarak kiri/kanan pada layar besar sehingga konten bisa lebih ke tepi.

2. Perlebar container dan kecilkan inner padding pada layar besar
   - File: `src/components/home/Hero.tsx`
   - Baris: `motion.div` container (sekitar `Hero.tsx:23`)
   - Ubah `className="container max-w-7xl mx-auto px-4 sm:px-8 lg:px-16"` menjadi:
     - `className="container mx-auto max-w-screen-2xl px-3 sm:px-6 lg:px-8 xl:px-4"`
   - Efek: Lebar container meningkat hingga mendekati lebar layar, padding berkurang di layar besar → kolom kiri lebih kiri, kolom kanan lebih kanan.

3. Dorong kolom kanan agar menempel lebih kanan
   - File: `src/components/home/Hero.tsx`
   - Baris: wrapper teks motivasi (sekitar `Hero.tsx:63`)
   - Tambah `ml-auto` pada className: `className="ml-auto w-full lg:w-80 xl:w-96 text-base lg:text-lg text-[#222222] leading-relaxed"`
   - Efek: Memastikan kolom kanan terdorong ke sisi kanan dalam flex container, terutama saat ruang lebar.

4. Sedikit kurangi jarak antar kolom yang tidak perlu
   - File: `src/components/home/Hero.tsx`
   - Baris: flex wrapper dua kolom (sekitar `Hero.tsx:28`)
   - Sesuaikan gap: dari `gap-8 lg:gap-12` menjadi `gap-6 lg:gap-10` agar jarak lebih efisien tanpa menghambat posisi ekstrem kiri/kanan.

## Verifikasi
- Jalankan dev server dan buka `http://localhost:3001/`.
- Uji di resolusi 1440×900/1600×1000: pastikan kolom kiri lebih menempel ke kiri dan kolom kanan ke kanan.
- Cek tidak ada teks terpotong setelah perubahan.

## Catatan
- Perubahan hanya styling Tailwind; tidak memengaruhi logic.
- Jika ingin lebih ekstrem, kita bisa set `max-w-none` dan `xl:px-0` pada container untuk benar-benar menempel di tepi, namun saya mulai dengan batas aman `max-w-screen-2xl` agar tetap ada breathing space di desktop besar.
