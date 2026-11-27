<?php

namespace App\Services;

use App\Models\CulturalDirectory;
use App\Models\LoreCard;
use App\Models\Question;
use App\Models\User;
use Illuminate\Support\Str;

class ArcaAiService
{
    /**
     * Curated Indonesian 10 OPK & Cultural Knowledge entries grounded in UU No. 5/2017.
     *
     * @var array<string, array{keywords: list<string>, title: string, answer: string, reference: string, follow_ups: list<string>}>
     */
    private array $knowledgeBase = [
        'tradisi_lisan' => [
            'keywords' => ['tradisi lisan', 'pantun', 'cerita rakyat', 'tutur', 'dongeng', 'sastra lisan', 'asal usul'],
            'title' => 'Tradisi Lisan Nusantara',
            'answer' => 'Tradisi lisan adalah cerita, pantun, mantra, tembang, dan pengetahuan yang diwariskan lewat tutur—bukan tulisan. Menurut UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan, tradisi lisan menjaga bahasa daerah, nilai moral, memori kolektif, dan sejarah komunitas lintas generasi.',
            'reference' => 'UU No. 5/2017 · Kemenbud',
            'follow_ups' => ['Fungsi pantun Nusantara', 'Contoh tradisi lisan Jawa Barat', 'Bandingkan OPK'],
        ],
        'manuskrip' => [
            'keywords' => ['manuskrip', 'naskah', 'lontar', 'babad', 'la galigo', 'aksara', 'kuno', 'kakawin'],
            'title' => 'Manuskrip & Naskah Kuno',
            'answer' => 'Manuskrip mencakup naskah kuno beraksara daerah maupun Arab-Melayu (Jawi/Pegon) yang ditulis di atas lontar, daluang, bambu, atau kulit kayu—seperti Sureq Galigo dari Bugis dan Babad Tanah Jawi. Pelestariannya meliputi digitalisasi, alih aksara, dan penerjemahan agar generasi muda dapat mengakses ilmu leluhur.',
            'reference' => 'UU No. 5/2017 · Perpusnas RI',
            'follow_ups' => ['Naskah Sureq Galigo', 'Media tulis lontar & daluang', 'Bandingkan dengan Tradisi Lisan'],
        ],
        'adat_istiadat' => [
            'keywords' => ['adat', 'istiadat', 'sasi', 'subak', 'tongkonan', 'rumah adat', 'gotong royong', 'hukum adat'],
            'title' => 'Adat Istiadat & Tata Ruang Komunal',
            'answer' => 'Adat istiadat adalah kebiasaan berbasis nilai luhur yang mengatur tata kehidupan sosial dan ekologi masyarakat, seperti sistem irigasi Subak di Bali, hukum konservasi laut Sasi di Maluku/Papua, serta tata ruang kekerabatan di rumah adat Tongkonan (Toraja) dan Rumah Gadang (Minangkabau).',
            'reference' => 'UU No. 5/2017 · Direktorat Kepercayaan & Masyarakat Adat',
            'follow_ups' => ['Makna Rumah Adat Tongkonan', 'Konservasi adat Sasi', 'Hubungan Adat dan Ritus'],
        ],
        'ritus' => [
            'keywords' => ['ritus', 'upacara', 'seren taun', 'ngaben', 'sekaten', 'rambu solo', 'kasada', 'ritual'],
            'title' => 'Ritus & Upacara Adat',
            'answer' => 'Ritus adalah tata cara pelaksanaan upacara atau ritual yang berlandaskan nilai budaya—seperti Seren Taun di Sunda sebagai syukur panen padi, Rambu Solo di Toraja sebagai penghormatan terakhir, dan Yadnya Kasada di Tengger. Ritus mempererat solidaritas sosial sekaligus menyelaraskan manusia dengan alam.',
            'reference' => 'UU No. 5/2017 · Balai Pelestarian Kebudayaan',
            'follow_ups' => ['Upacara Seren Taun', 'Rambu Solo di Toraja', 'Peran sesajen dan simbolisme'],
        ],
        'pengetahuan_tradisional' => [
            'keywords' => ['pengetahuan tradisional', 'jamu', 'pewarna alami', 'indigo', 'tenun', 'herbal', 'pranata mangsa', 'pengobatan'],
            'title' => 'Pengetahuan Tradisional & Ekologi Lokal',
            'answer' => 'Pengetahuan tradisional mencakup kearifan lokal tentang pengobatan (jamu, ramuan herbal), pewarnaan alami kain (indigo/nila, mengkudu, kulit kayu), sistem kalender tanam (Pranata Mangsa), hingga teknik meramu pangan fermentasi. Pengetahuan ini lahir dari observasi alam selama berabad-abad.',
            'reference' => 'UU No. 5/2017 · Kemenbud & BRIN',
            'follow_ups' => ['Pewarna alam indigo pada tenun', 'Kearifan jamu Nusantara', 'Karya Sanggar Ibu Ratna'],
        ],
        'teknologi_tradisional' => [
            'keywords' => ['teknologi tradisional', 'gedogan', 'phinisi', 'pinisi', 'keris', 'canting', 'kapal', 'arsitektur', 'tahan gempa'],
            'title' => 'Teknologi Tradisional Nusantara',
            'answer' => 'Teknologi tradisional adalah sarana dan rekayasa buatan tangan masyarakat untuk memudahkan hidup secara berkelanjutan—seperti alat tenun gedogan (backstrap loom), teknik perkapalan Phinisi Bulukumba tanpa paku besi utama, sistem pasak kayu rumah adat tahan gempa, dan canting tulis batik.',
            'reference' => 'UU No. 5/2017 · UNESCO Intangible Heritage',
            'follow_ups' => ['Cara kerja alat tenun gedogan', 'Kapal Phinisi Sulawesi Selatan', 'Arsitektur pasak tahan gempa'],
        ],
        'seni' => [
            'keywords' => ['seni', 'tenun', 'batik', 'ukiran', 'pa\'ssura', 'wayang', 'gamelan', 'angklung', 'tari', 'musik'],
            'title' => 'Seni Rupa, Kriya & Pertunjukan',
            'answer' => 'OPK Seni mencakup seni rupa (ukiran Toraja Pa\'ssura, lukis Kamasan), seni kriya (tenun ikat Garut, batik tulis, anyaman rotan), seni musik (gamelan, angklung, sasando), seni tari (Saman, Pendet), dan teater tutur (Wayang Kulit, Randai). Setiap motif dan nada menyimpan filosofi daerah.',
            'reference' => 'UU No. 5/2017 · Kemenbud',
            'follow_ups' => ['Filosofi Ukiran Pa\'ssura', 'Motif Tenun Ikat Garut', 'Temui perajin di Direktori'],
        ],
        'bahasa' => [
            'keywords' => ['bahasa', 'aksara', 'daerah', 'sunda', 'jawa', 'bugis', 'sasak', 'kosakata', 'dialek'],
            'title' => 'Bahasa Daerah & Keberagaman Tutur',
            'answer' => 'Indonesia memiliki lebih dari 718 bahasa daerah yang menjadi wadah identitas dan konsep berpikir lokal—misalnya tingkatan tutur (undak-usuk) dalam bahasa Jawa dan Sunda yang mencerminkan etika sosial. Melestarikan bahasa daerah berarti menjaga cara pandang unik komunitas Nusantara.',
            'reference' => 'UU No. 5/2017 · Badan Bahasa Kemendikbudristek',
            'follow_ups' => ['Mengapa bahasa daerah penting?', 'Jumlah bahasa daerah di Indonesia', 'Hubungan bahasa dan tradisi lisan'],
        ],
        'permainan_rakyat' => [
            'keywords' => ['permainan rakyat', 'congklak', 'egrang', 'gasing', 'gobak sodor', 'layang', 'bentengan'],
            'title' => 'Permainan Rakyat',
            'answer' => 'Permainan rakyat seperti congklak (dakon), egrang, gasing, dan gobak sodor bukan sekadar hiburan, tetapi melatih strategi, ketangkasan, kejujuran, dan kerja sama tanpa layar gawai. Banyak permainan rakyat memanfaatkan bahan alam seperti bambu, kayu, dan biji-bijian.',
            'reference' => 'UU No. 5/2017 · KPOTI',
            'follow_ups' => ['Filosofi permainan congklak', 'Asal usul egrang bambu', 'Olahraga tradisional Nusantara'],
        ],
        'olahraga_tradisional' => [
            'keywords' => ['olahraga tradisional', 'pencak silat', 'pacu jalur', 'lompat batu', 'fahombo', 'karapan', 'pasola'],
            'title' => 'Olahraga Tradisional',
            'answer' => 'Olahraga tradisional memadukan ketahanan fisik, keberanian, dan ritual komunitas—contohnya Pencak Silat yang diakui UNESCO, Lompat Batu (Fahombo) di Nias sebagai tanda kedewasaan, serta Pacu Jalur di Riau yang mengandalkan kekompakan puluhan pendayung di sungai.',
            'reference' => 'UU No. 5/2017 · Kemenpora & Kemenbud',
            'follow_ups' => ['Sejarah Pencak Silat', 'Pacu Jalur Kuantan Singingi', 'Bandingkan Permainan & Olahraga'],
        ],
    ];

    /**
     * Generate a grounded cultural assistant reply using DB records + curated 10 OPK knowledge.
     *
     * @return array{answer: string, references: list<string>, follow_ups: list<string>, context_type: string}
     */
    public function answer(User $user, string $message): array
    {
        $normalized = Str::lower(trim($message));

        // 1. Check if message references a specific Pusaka Satwa or Lore
        $pusakaMatch = LoreCard::with('pusakaSatwa')
            ->get()
            ->first(function (LoreCard $lore) use ($normalized) {
                $satwaName = Str::lower($lore->pusakaSatwa->name);
                $loreTitle = Str::lower($lore->title);

                return str_contains($normalized, $satwaName)
                    || str_contains($normalized, explode(' ', $satwaName)[0])
                    || str_contains($normalized, $loreTitle);
            });

        if ($pusakaMatch) {
            $satwa = $pusakaMatch->pusakaSatwa;

            return [
                'answer' => "{$satwa->name} ({$satwa->species_name}) berasal dari {$satwa->region} dan menjadi simbol pelestarian {$satwa->opk_category}. Dalam kisahnya \"{$pusakaMatch->title}\": {$pusakaMatch->narrative} Pesan hikmahnya: \"{$pusakaMatch->quote}\"",
                'references' => [$pusakaMatch->reference_source, 'Kurasi Lore NusaArcadia'],
                'follow_ups' => ['Ceritakan OPK '.$satwa->opk_category, 'Perajin dari '.$satwa->region, 'Bandingkan Pusaka Nusantara'],
                'context_type' => 'lore',
            ];
        }

        // 2. Check if message references a Cultural Directory artisan / studio
        $directoryMatch = CulturalDirectory::query()
            ->where('status', 'published')
            ->get()
            ->first(function (CulturalDirectory $dir) use ($normalized) {
                return str_contains($normalized, Str::lower($dir->business_name))
                    || str_contains($normalized, Str::lower($dir->maestro_name))
                    || str_contains($normalized, Str::lower($dir->city))
                    || (str_contains($normalized, 'ratna') && str_contains(Str::lower($dir->business_name), 'ratna'))
                    || (str_contains($normalized, 'toraja') && str_contains(Str::lower($dir->business_name), 'toraja'));
            });

        if ($directoryMatch) {
            $opks = implode(', ', $directoryMatch->opk_categories ?? []);

            return [
                'answer' => "{$directoryMatch->business_name} yang diasuh oleh {$directoryMatch->maestro_name} di {$directoryMatch->city}, {$directoryMatch->province} menjaga warisan {$opks}. {$directoryMatch->lore_story} Mendukung karya mereka secara langsung membantu keberlanjutan ekonomi pelaku budaya lokal.",
                'references' => ['Direktori Niaga Budaya NusaArcadia', 'UU No. 5/2017 · Ekosistem Ekonomi Budaya'],
                'follow_ups' => ['Apa itu alat tenun gedogan?', 'Mengapa pewarna alam penting?', 'Lihat daftar 10 OPK'],
                'context_type' => 'directory',
            ];
        }

        // 3. Check if message matches a quiz question in the database
        $questionMatch = Question::query()
            ->get()
            ->first(function (Question $q) use ($normalized) {
                $snippet = Str::lower(Str::limit($q->question_text, 28, ''));

                return str_contains($normalized, $snippet)
                    || str_contains($normalized, Str::lower($q->topic_summary));
            });

        if ($questionMatch) {
            return [
                'answer' => "Mengenai topik \"{$questionMatch->topic_summary}\" ({$questionMatch->opk_category} · {$questionMatch->region}): {$questionMatch->explanation}",
                'references' => [$questionMatch->reference_source],
                'follow_ups' => ['Contoh lain dari '.$questionMatch->region, 'Jelaskan OPK '.$questionMatch->opk_category, 'Apa saja 10 OPK?'],
                'context_type' => 'quiz',
            ];
        }

        // 4. Compare or list all 10 OPK if asked
        if (str_contains($normalized, '10 opk') || str_contains($normalized, 'bandingkan opk') || str_contains($normalized, 'daftar opk') || str_contains($normalized, 'objek pemajuan')) {
            return [
                'answer' => 'UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan menetapkan 10 Objek Pemajuan Kebudayaan (OPK): (1) Tradisi Lisan, (2) Manuskrip, (3) Adat Istiadat, (4) Ritus, (5) Pengetahuan Tradisional, (6) Teknologi Tradisional, (7) Seni, (8) Bahasa, (9) Permainan Rakyat, dan (10) Olahraga Tradisional. Kesepuluhnya saling terhubung—misalnya tenun ikat menggabungkan Seni, Pengetahuan Tradisional (pewarna alam), dan Teknologi Tradisional (alat gedogan).',
                'references' => ['UU No. 5 Tahun 2017 Pasal 5 · Kemenbud'],
                'follow_ups' => ['Apa itu tradisi lisan?', 'Contoh teknologi tradisional', 'Hubungan seni dan pengetahuan tradisional'],
                'context_type' => 'opk_overview',
            ];
        }

        // 5. Match against curated 10 OPK knowledge base
        foreach ($this->knowledgeBase as $entry) {
            foreach ($entry['keywords'] as $kw) {
                if (str_contains($normalized, $kw)) {
                    return [
                        'answer' => $entry['answer'],
                        'references' => [$entry['reference']],
                        'follow_ups' => $entry['follow_ups'],
                        'context_type' => 'opk_topic',
                    ];
                }
            }
        }

        // 6. Polite grounded cultural fallback (keeps scope strictly on Indonesian culture & 10 OPK)
        return [
            'answer' => 'Sebagai asisten budaya NusaArcadia, Arca fokus membahas warisan budaya Indonesia dan 10 Objek Pemajuan Kebudayaan (UU No. 5/2017): mulai dari Tradisi Lisan, Manuskrip, Adat Istiadat, Ritus, Pengetahuan & Teknologi Tradisional, Seni, Bahasa, hingga Permainan & Olahraga Tradisional. Kamu bisa menanyakan makna suatu tradisi, kisah Pusaka Satwa (Sembara, Anoa Zirah, Ora Sebae), atau profil perajin di Direktori!',
            'references' => ['UU No. 5/2017 · Pedoman Pemajuan Kebudayaan Kemenbud'],
            'follow_ups' => ['Apa itu tradisi lisan?', 'Apa saja 10 OPK?', 'Ceritakan kisah Sembara Rimba'],
            'context_type' => 'general',
        ];
    }
}
