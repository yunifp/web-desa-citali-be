import { PrismaClient, PostStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Menyiapkan Seed Halaman Sejarah Desa Citali...');

  const existingUser = await prisma.user.findFirst();
  if (!existingUser) {
    throw new Error('❌ Database kosong! Buat user admin dulu sebelum menjalankan seed ini.');
  }

  const authorId = existingUser.id;

  // ============================================================
  // SEJARAH DESA — 5 SECTION BUILDER
  // ============================================================
  const sejarahContent = [

    // ──────────────────────────────────────────────────────────
    // 1. HERO SECTION (hero)
    //    Header dengan breadcrumb dan deskripsi singkat
    // ──────────────────────────────────────────────────────────
    {
      id: 'block-sejarah-hero',
      type: 'hero',
      data: {
        badgeText: 'WARISAN BUDAYA & SEJARAH',
        title: 'Sejarah Desa Citali',
        description:
          'Menelusuri perjalanan panjang Desa Citali dari masa lalu hingga kini, dari pemukiman tradisional hingga menjadi desa yang berkembang di Kecamatan Pamulihan yang tetap menjaga warisan budaya lokal.',
        breadcrumbCurrent: 'Sejarah Desa',
        imgUrl:
          'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=2070&auto=format&fit=crop'
      }
    },

    // ──────────────────────────────────────────────────────────
    // 2. MANDATE HISTORY SECTION (mandate_history)
    //    Narasi sejarah dengan video YouTube dan quote
    // ──────────────────────────────────────────────────────────
    {
      id: 'block-sejarah-narasi',
      type: 'mandate_history',
      data: {
        titleHtml:
          'Perjalanan <strong class="font-black text-blue-950">Desa Citali</strong> dari Zaman Dahulu hingga Era Modern',
        desc1:
          'Desa Citali memiliki sejarah yang kaya dan panjang, berakar pada peradaban masyarakat Sunda yang mendiami wilayah Pamulihan sejak berabad-abad silam. Nama "Citali" berasal dari bahasa Sunda, merujuk pada keberadaan sumber air dan alam yang melimpah di kawasan ini. Desa ini dahulu menjadi pusat pertanian tradisional dengan sistem sawah dan ladang yang dikelola secara turun-temurun oleh masyarakat lokal.',
        desc2:
          'Seiring berjalannya waktu, terutama setelah kemerdekaan Indonesia, Desa Citali berkembang menjadi desa agraris yang mandiri. Lokasinya yang strategis di Kecamatan Pamulihan menjadikannya ideal untuk pertanian holtikultura dan tanaman pangan. Transformasi ini didukung oleh semangat gotong royong warga dan dukungan pemerintah desa yang progresif dalam membangun infrastruktur dan perekonomian komunal.',
        youtubeId: 'dQw4w9WgXcQ', // Ganti dengan ID video YouTube asli tentang Desa Citali
        watermark: 'Desa Citali',
        quote:
          'Dari tanah subur hingga kemakmuran, perjalanan Citali adalah bukti nyata kekuatan kesatuan dan kerja keras masyarakat lokal.'
      }
    },

    // ──────────────────────────────────────────────────────────
    // 3. SPLIT HEADLINE SECTION (split_headline)
    //    Cerita dengan gambar di samping
    // ──────────────────────────────────────────────────────────
    {
      id: 'block-sejarah-perkembangan',
      type: 'split_headline',
      data: {
        headlineHtml:
          'Era <strong>Pembangunan Infrastruktur</strong> dan <strong>Transformasi Ekonomi</strong> Desa Citali',
        narrative:
          'Pada tahun 1970–2000, Desa Citali mengalami fase pembangunan besar-besaran dengan peningkatan infrastruktur jalan, irigasi, dan fasilitas umum. Pemerintah Desa bersama masyarakat membangun sistem irigasi untuk meningkatkan produktivitas pertanian. Kemitraan dengan kelompok tani dan koperasi mulai berkembang, menciptakan ekosistem ekonomi lokal yang lebih kuat. Pada era ini juga lahir BUMDes (Badan Usaha Milik Desa) yang menjadi motor penggerak ekonomi komunal Desa Citali.',
        imgUrl:
          'https://images.unsplash.com/photo-1574958494282-364b5c413c07?q=80&w=800&auto=format&fit=crop'
      }
    },

    // ──────────────────────────────────────────────────────────
    // 4. LEADERSHIP TEAM SECTION (leadership_team)
    //    Daftar kepala desa dari masa ke masa
    // ──────────────────────────────────────────────────────────
    {
      id: 'block-sejarah-kepala-desa',
      type: 'leadership_team',
      data: {
        badge: 'KEPEMIMPINAN DESA',
        title: 'Daftar Kepala Desa Citali Sepanjang Masa',
        period: '1950–2024',
        commissaries: [
          {
            name: 'H. Suryaman',
            role: 'Kepala Desa (1950–1965)',
            image:
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop'
          },
          {
            name: 'Sukarna',
            role: 'Kepala Desa (1965–1980)',
            image:
              'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop'
          },
          {
            name: 'H. Ahmad Kusyairi',
            role: 'Kepala Desa (1980–2000)',
            image:
              'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop'
          },
          {
            name: 'Drs. Bambang Sutrisno',
            role: 'Kepala Desa (2000–2010)',
            image:
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop'
          },
          {
            name: 'H. Samsuri, S.Sos',
            role: 'Kepala Desa (2010–2020)',
            image:
              'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop'
          },
          {
            name: 'Ir. Hendra Wijaya',
            role: 'Kepala Desa (2020–2026)',
            image:
              'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop'
          }
        ],
        directors: []
      }
    },

    // ──────────────────────────────────────────────────────────
    // 5. CTA BANNER (cta_banner)
    //    Ajakan untuk mengeksplorasi lebih lanjut
    // ──────────────────────────────────────────────────────────
    {
      id: 'block-sejarah-cta',
      type: 'cta_banner',
      data: {
        title: 'Dukung Kelestarian Warisan Budaya Citali',
        subtitle:
          'Sejarah desa kita adalah aset berharga. Mari bersama menjaga tradisi lokal sambil terus berinovasi untuk masa depan yang lebih cerah.',
        buttonText: 'Ketahui Visi & Misi Desa',
        buttonUrl: '/p/visi-misi'
      }
    }
  ];

  // ============================================================
  // UPSERT KE DATABASE
  // ============================================================
  const sejarahPage = await prisma.page.upsert({
    where: { slug: 'sejarah-desa' },
    update: {
      title: 'Sejarah Desa Citali – Dari Masa Lalu hingga Kini',
      content: JSON.stringify(sejarahContent),
      status: PostStatus.PUBLISHED,
      updatedAt: new Date()
    },
    create: {
      title: 'Sejarah Desa Citali – Dari Masa Lalu hingga Kini',
      slug: 'sejarah-desa',
      content: JSON.stringify(sejarahContent),
      status: PostStatus.PUBLISHED,
      authorId: authorId,
      publishedAt: new Date()
    }
  });

  console.log(`✅ Halaman Sejarah Desa sukses ter-seed! ID Page: ${sejarahPage.id}`);
  console.log('📦 Total blok builder yang di-seed: 5 section');
  console.log('');
  console.log('📋 Daftar blok yang berhasil dibuat:');
  console.log('    1. hero                  — Header dengan breadcrumb & deskripsi');
  console.log('    2. mandate_history       — Narasi sejarah + video YouTube');
  console.log('    3. split_headline        — Cerita perkembangan dengan gambar');
  console.log('    4. leadership_team       — Daftar 6 Kepala Desa sepanjang masa');
  console.log('    5. cta_banner            — Ajakan ke halaman Visi & Misi');
  console.log('');
  console.log('⚠️  YANG PERLU DISESUAIKAN:');
  console.log('   • youtubeId → ganti dengan ID video YouTube asli tentang Desa Citali');
  console.log('   • Nama & periode Kepala Desa → sesuaikan dengan data historis desa yang asli');
  console.log('   • Narasi sejarah → sesuaikan dengan dokumen sejarah resmi Desa Citali');
  console.log('');
  console.log('🚀 Refresh frontend untuk melihat hasilnya.');
}

main()
  .catch((e) => {
    console.error('❌ Seed gagal:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });