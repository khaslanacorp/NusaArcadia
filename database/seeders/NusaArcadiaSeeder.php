<?php

namespace Database\Seeders;

use App\Models\ArcaChatLog;
use App\Models\CulturalDirectory;
use App\Models\DirectoryProduct;
use App\Models\LoreCard;
use App\Models\PartyParticipant;
use App\Models\PartyRoom;
use App\Models\PusakaSatwa;
use App\Models\Question;
use App\Models\Quiz;
use App\Models\User;
use App\Models\UserPusakaSatwa;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class NusaArcadiaSeeder extends Seeder
{
    /**
     * Seed the NusaArcadia database with rich cultural data.
     */
    public function run(): void
    {
        $satwas = $this->seedPusakaSatwa();
        $this->seedLoreCards($satwas);
        $this->seedQuizzesAndQuestions();
        $users = $this->seedUsersAndProgress($satwas);
        $this->seedCulturalDirectories($users['dita'], $users['raka'], $users['nia']);
        $this->seedPartyRoom($users);
        $this->seedArcaLogs($users['dita']);
    }

    /**
     * @return array<string, PusakaSatwa>
     */
    private function seedPusakaSatwa(): array
    {
        $items = [
            [
                'slug' => 'sembara-rimba',
                'name' => 'Sembara Rimba',
                'species_name' => 'Crocidura umbra',
                'region' => 'Jawa Barat',
                'region_filter' => 'Jawa',
                'opk_category' => 'Tradisi Lisan',
                'rarity' => 'pusaka',
                'title_tagline' => 'Penjaga Suara Hutan',
                'description' => 'Adaptasi celurut hantu jawa endemik kawasan Gunung Gede Pangrango. Sembara menyimpan pantun, tembang, dan kisah tutur Nusantara di antara akar hutan pegunungan.',
                'unlock_requirement_text' => 'Pusaka awal setiap penjelajah',
                'unlock_quizzes_required' => 0,
                'unlock_token_cost' => 0,
                'accent_color' => '#8B5CF6',
            ],
            [
                'slug' => 'anoa-zirah',
                'name' => 'Anoa Zirah',
                'species_name' => 'Bubalus depressicornis',
                'region' => 'Sulawesi',
                'region_filter' => 'Sulawesi',
                'opk_category' => 'Adat Istiadat',
                'rarity' => 'umum',
                'title_tagline' => 'Tangguh Menjaga Budaya',
                'description' => 'Terinspirasi dari anoa dataran rendah Sulawesi yang mengenakan zirah motif ukiran leluhur. Ia melambangkan keteguhan menjaga tata adat dan musyawarah kampung.',
                'unlock_requirement_text' => 'Pusaka awal setiap penjelajah',
                'unlock_quizzes_required' => 0,
                'unlock_token_cost' => 0,
                'accent_color' => '#B45309',
            ],
            [
                'slug' => 'ora-sebae',
                'name' => 'Ora Sebae',
                'species_name' => 'Varanus komodoensis',
                'region' => 'Nusa Tenggara',
                'region_filter' => 'NTT',
                'opk_category' => 'Pengetahuan Tradisional',
                'rarity' => 'langka',
                'title_tagline' => 'Penjelajah Pulau Purba',
                'description' => 'Adaptasi komodo dari kepulauan Nusa Tenggara Timur. Ora Sebae peka membaca tanda alam, musim angin laut, serta kearifan tenun dan ekologi kepulauan.',
                'unlock_requirement_text' => 'Pusaka awal setiap penjelajah',
                'unlock_quizzes_required' => 0,
                'unlock_token_cost' => 0,
                'accent_color' => '#D97757',
            ],
            [
                'slug' => 'enggang-gading',
                'name' => 'Enggang Gading',
                'species_name' => 'Rhinoplax vigil',
                'region' => 'Kalimantan',
                'region_filter' => 'Jawa',
                'opk_category' => 'Ritus',
                'rarity' => 'pusaka',
                'title_tagline' => 'Utusan Langit Borneo',
                'description' => 'Burung suci masyarakat Dayak yang melambangkan kesetiaan, kepemimpinan bijak, dan penghubung harmoni antara manusia dengan alam rimba Kalimantan.',
                'unlock_requirement_text' => 'Selesaikan 3 kuis lagi atau gunakan 2 Token Artha',
                'unlock_quizzes_required' => 3,
                'unlock_token_cost' => 2,
                'accent_color' => '#0F766E',
            ],
            [
                'slug' => 'harimau-andalas',
                'name' => 'Harimau Andalas',
                'species_name' => 'Panthera tigris sumatrae',
                'region' => 'Sumatra',
                'region_filter' => 'Sulawesi',
                'opk_category' => 'Olahraga Tradisional',
                'rarity' => 'langka',
                'title_tagline' => 'Pendekar Rimba Sumatra',
                'description' => 'Penjaga jurus silek tua Minangkabau dan filosofi alam takambang jadi guru. Melatih kelincahan, kehormatan, dan ketenangan batin.',
                'unlock_requirement_text' => 'Selesaikan 5 kuis atau gunakan 2 Token Artha',
                'unlock_quizzes_required' => 5,
                'unlock_token_cost' => 2,
                'accent_color' => '#EA580C',
            ],
            [
                'slug' => 'kasuari-surya',
                'name' => 'Kasuari Surya',
                'species_name' => 'Casuarius casuarius',
                'region' => 'Papua',
                'region_filter' => 'NTT',
                'opk_category' => 'Seni',
                'rarity' => 'pusaka',
                'title_tagline' => 'Penjaga Fajar Timur',
                'description' => 'Satwa gagah penyebar benih hutan Papua yang membawa irama tifa, ukiran Asmat, dan hukum konservasi adat Sasi.',
                'unlock_requirement_text' => 'Selesaikan 7 kuis atau gunakan 3 Token Artha',
                'unlock_quizzes_required' => 7,
                'unlock_token_cost' => 3,
                'accent_color' => '#2563EB',
            ],
        ];

        $result = [];
        foreach ($items as $item) {
            $result[$item['slug']] = PusakaSatwa::updateOrCreate(
                ['slug' => $item['slug']],
                $item
            );
        }

        return $result;
    }

    /**
     * @param  array<string, PusakaSatwa>  $satwas
     */
    private function seedLoreCards(array $satwas): void
    {
        $lores = [
            // Sembara Rimba (6 lore cards)
            [
                'satwa' => 'sembara-rimba',
                'order_number' => 1,
                'title' => 'Bisikan Kabut Pangrango',
                'opk_tags' => ['Tradisi Lisan', 'Bahasa'],
                'narrative' => 'Di balik lumut basah pegunungan Priangan, Sembara belajar membedakan nyanyian burung malam dari petuah kuno para sesepuh kampung.',
                'quote' => 'Bahasa yang terus dituturkan tidak akan pernah hilang ditelan kabut.',
                'reference_source' => 'Kemenbud · UU No. 5/2017',
                'unlock_stage_required' => 1,
            ],
            [
                'satwa' => 'sembara-rimba',
                'order_number' => 2,
                'title' => 'Penjaga Suara Hutan',
                'opk_tags' => ['Tradisi Lisan', 'Pengetahuan Tradisional'],
                'narrative' => 'Di malam hari, Sembara menelusuri akar Gunung Gede Pangrango. Ia menyimpan cerita yang diwariskan dari mulut ke mulut, jauh sebelum ada buku.',
                'quote' => 'Cerita yang dijaga akan menjaga yang menjaganya.',
                'reference_source' => 'Kemenbud · UU No. 5/2017',
                'unlock_stage_required' => 1,
            ],
            [
                'satwa' => 'sembara-rimba',
                'order_number' => 3,
                'title' => 'Syal Bulan & Pantun Malam',
                'opk_tags' => ['Tradisi Lisan', 'Seni'],
                'narrative' => 'Syal hijau toska berliontin bulan sabit adalah tanda ikatan Sembara dengan para juru pantun Sunda yang merangkai sejarah lewat petikan kecapi.',
                'quote' => 'Setiap bait pantun adalah kompas moral bagi generasi penerus.',
                'reference_source' => 'Balai Pelestarian Kebudayaan Wilayah IX',
                'unlock_stage_required' => 2,
            ],
            [
                'satwa' => 'sembara-rimba',
                'order_number' => 4,
                'title' => 'Aksara di Daun Lontar',
                'opk_tags' => ['Manuskrip', 'Pengetahuan Tradisional'],
                'narrative' => 'Saat suara mulai dicatat di atas daun nipah dan lontar, Sembara menjaga agar makna lisan tetap hidup di balik aksara Sunda kuno.',
                'quote' => 'Tulisan merekam jejak, suara menghidupkan rasa.',
                'reference_source' => 'Perpustakaan Nasional RI · Naskah Kuno',
                'unlock_stage_required' => 2,
            ],
            [
                'satwa' => 'sembara-rimba',
                'order_number' => 5,
                'title' => 'Seren Taun di Kaki Bukit',
                'opk_tags' => ['Ritus', 'Adat Istiadat'],
                'narrative' => 'Setiap panen raya tiba, Sembara menyaksikan warga mengarak padi ke leuit dengan iringan angklung buncis sebagai syukur atas kesuburan bumi.',
                'quote' => 'Menghormati padi berarti merawat kehidupan seluruh kampung.',
                'reference_source' => 'Kemenbud · Warisan Budaya Takbenda',
                'unlock_stage_required' => 3,
            ],
            [
                'satwa' => 'sembara-rimba',
                'order_number' => 6,
                'title' => 'Mahkota Cahaya Nusantara',
                'opk_tags' => ['Tradisi Lisan', 'Seni', 'Adat Istiadat'],
                'narrative' => 'Di tahap puncaknya, Sembara menjadi mercusuar kisah Nusantara—menghubungkan cerita lisan masa lalu dengan rasa ingin tahu generasi muda hari ini.',
                'quote' => 'Warisan bukan sekadar dikenang, melainkan dihidupi setiap hari.',
                'reference_source' => 'UU No. 5 Tahun 2017 · Pemajuan Kebudayaan',
                'unlock_stage_required' => 3,
            ],
            // Anoa Zirah
            [
                'satwa' => 'anoa-zirah',
                'order_number' => 1,
                'title' => 'Zirah Kayu & Tongkonan',
                'opk_tags' => ['Adat Istiadat', 'Teknologi Tradisional'],
                'narrative' => 'Di pegunungan Sulawesi, Anoa Zirah belajar bahwa rumah adat Tongkonan berdiri kokoh tanpa paku besi, dipersatukan oleh pasak kayu dan gotong royong.',
                'quote' => 'Kekuatan sejati tumbuh dari kebersamaan, bukan kesendirian.',
                'reference_source' => 'Kemenbud · Arsitektur Vernakular Nusantara',
                'unlock_stage_required' => 1,
            ],
            [
                'satwa' => 'anoa-zirah',
                'order_number' => 2,
                'title' => 'Layar Phinisi di Bira',
                'opk_tags' => ['Teknologi Tradisional', 'Pengetahuan Tradisional'],
                'narrative' => 'Menyusuri pesisir Bulukumba, Anoa Zirah mencatat ketelitian para panrita lopi merakit lambung perahu Phinisi hanya dengan membaca urat kayu dan arah angin.',
                'quote' => 'Leluhur membaca lautan seperti membaca halaman kitab terbuka.',
                'reference_source' => 'UNESCO Intangible Cultural Heritage · Phinisi',
                'unlock_stage_required' => 2,
            ],
            [
                'satwa' => 'anoa-zirah',
                'order_number' => 3,
                'title' => 'Epos Sureq Galigo',
                'opk_tags' => ['Manuskrip', 'Sastra'],
                'narrative' => 'Anoa Zirah menjaga gulungan naskah Bugis Sureq Galigo, salah satu karya sastra terpanjang di dunia yang merekam silsilah dan etika masyarakat Sulawesi.',
                'quote' => 'Satu naskah kuno menyimpan ribuan suara peradaban.',
                'reference_source' => 'UNESCO Memory of the World · La Galigo',
                'unlock_stage_required' => 3,
            ],
            // Ora Sebae
            [
                'satwa' => 'ora-sebae',
                'order_number' => 1,
                'title' => 'Jejak Tenun di Pulau Timur',
                'opk_tags' => ['Pengetahuan Tradisional', 'Seni'],
                'narrative' => 'Di bawah langit terakota Nusa Tenggara, Ora Sebae mengamati akar mengkudu dan daun nila direbus perlahan menjadi warna merah dan biru abadi di benang kapas.',
                'quote' => 'Kesabaran meramu warna alam menjadikan sehelai kain bernyawa.',
                'reference_source' => 'Kemenbud · Tenun Ikat Nusantara',
                'unlock_stage_required' => 1,
            ],
            [
                'satwa' => 'ora-sebae',
                'order_number' => 2,
                'title' => 'Petik Dawai Sasando',
                'opk_tags' => ['Seni', 'Teknologi Tradisional'],
                'narrative' => 'Dari daun lontar yang dibentuk menyerupai kipas, Ora Sebae mendengar denting dawai Sasando Rote mengalunkan syair kehidupan pulau karang.',
                'quote' => 'Daun lontar memberi teduh, sekaligus melahirkan nada merdu.',
                'reference_source' => 'Balai Pelestarian Kebudayaan NTT',
                'unlock_stage_required' => 2,
            ],
            [
                'satwa' => 'ora-sebae',
                'order_number' => 3,
                'title' => 'Penjaga Keseimbangan Savana',
                'opk_tags' => ['Pengetahuan Tradisional', 'Adat Istiadat'],
                'narrative' => 'Ora Sebae mewarisi kearifan masyarakat kepulauan tentang larangan menebang hutan pantai agar mata air tetap mengalir sepanjang musim kemarau.',
                'quote' => 'Siapa menjaga bumi hari ini, ia sedang menitipkan masa depan.',
                'reference_source' => 'UU No. 5/2017 · Kearifan Ekologi Lokal',
                'unlock_stage_required' => 3,
            ],
            // Enggang Gading
            [
                'satwa' => 'enggang-gading',
                'order_number' => 1,
                'title' => 'Tarian Sayap di Lamin',
                'opk_tags' => ['Ritus', 'Seni'],
                'narrative' => 'Enggang Gading terbang di atas rumah panjang Lamin, membawa pesan kesetiaan dan penghormatan terhadap arwah leluhur.',
                'quote' => 'Terbang tinggi bukan untuk menjauh, melainkan menjaga dari atas.',
                'reference_source' => 'Kemenbud · Budaya Dayak Kalimantan',
                'unlock_stage_required' => 1,
            ],
            // Harimau Andalas
            [
                'satwa' => 'harimau-andalas',
                'order_number' => 1,
                'title' => 'Gelanggang Silek Tuo',
                'opk_tags' => ['Olahraga Tradisional', 'Adat Istiadat'],
                'narrative' => 'Di surau tua kaki Bukit Barisan, Harimau Andalas berlatih langkah silat yang bukan untuk melukai, melainkan menjaga marwah dan persaudaraan.',
                'quote' => 'Lawan dicari bukan untuk dikalahkan, melainkan menguji ketenangan diri.',
                'reference_source' => 'UNESCO · Tradisi Pencak Silat',
                'unlock_stage_required' => 1,
            ],
            // Kasuari Surya
            [
                'satwa' => 'kasuari-surya',
                'order_number' => 1,
                'title' => 'Ukiran Jiwa di Tanah Timur',
                'opk_tags' => ['Seni', 'Adat Istiadat'],
                'narrative' => 'Kasuari Surya berjalan menyusuri hutan sagu sambil menjaga hukum Sasi laut dan motif ukiran kayu Asmat yang penuh makna spiritual.',
                'quote' => 'Setiap pahatan kayu adalah doa bagi hutan dan samudra.',
                'reference_source' => 'Kemenbud · Warisan Budaya Papua',
                'unlock_stage_required' => 1,
            ],
        ];

        foreach ($lores as $lore) {
            $satwa = $satwas[$lore['satwa']];
            LoreCard::updateOrCreate(
                [
                    'pusaka_satwa_id' => $satwa->id,
                    'order_number' => $lore['order_number'],
                ],
                [
                    'title' => $lore['title'],
                    'opk_tags' => $lore['opk_tags'],
                    'narrative' => $lore['narrative'],
                    'quote' => $lore['quote'],
                    'reference_source' => $lore['reference_source'],
                    'unlock_stage_required' => $lore['unlock_stage_required'],
                ]
            );
        }
    }

    private function seedQuizzesAndQuestions(): void
    {
        $dailyQuiz = Quiz::updateOrCreate(
            ['slug' => 'asal-usul-cerita'],
            [
                'title' => 'Kuis: Asal Usul Cerita',
                'opk_category' => 'Tradisi Lisan',
                'description' => 'Kenali makna di balik tradisi lisan, pantun, dan cerita rakyat Nusantara dari berbagai daerah.',
                'estimated_minutes' => 3,
                'base_exp' => 30,
                'is_daily' => true,
            ]
        );

        $topicQuizzes = [
            'manuskrip-nusantara' => Quiz::updateOrCreate(
                ['slug' => 'manuskrip-nusantara'],
                [
                    'title' => 'Kuis: Manuskrip & Aksara Kuno',
                    'opk_category' => 'Manuskrip',
                    'description' => 'Telusuri jejak naskah lontar, daluang, dan aksara daerah Nusantara.',
                    'estimated_minutes' => 3,
                    'base_exp' => 30,
                    'is_daily' => false,
                ]
            ),
            'arsitektur-adat' => Quiz::updateOrCreate(
                ['slug' => 'arsitektur-adat'],
                [
                    'title' => 'Kuis: Adat Istiadat & Ritus',
                    'opk_category' => 'Adat Istiadat',
                    'description' => 'Pelajari kearifan rumah adat, upacara syukur panen, dan tata hidup komunal.',
                    'estimated_minutes' => 3,
                    'base_exp' => 30,
                    'is_daily' => false,
                ]
            ),
            'teknologi-kriya' => Quiz::updateOrCreate(
                ['slug' => 'teknologi-kriya'],
                [
                    'title' => 'Kuis: Teknologi & Kriya Leluhur',
                    'opk_category' => 'Teknologi Tradisional',
                    'description' => 'Mengenal alat tenun gedogan, perkapalan Phinisi, dan pewarna alam.',
                    'estimated_minutes' => 3,
                    'base_exp' => 30,
                    'is_daily' => false,
                ]
            ),
            'permainan-olahraga' => Quiz::updateOrCreate(
                ['slug' => 'permainan-olahraga'],
                [
                    'title' => 'Kuis: Permainan & Olahraga Rakyat',
                    'opk_category' => 'Permainan Rakyat',
                    'description' => 'Aktivitas fisik dan permainan strategi tradisional dari Sabang hingga Merauke.',
                    'estimated_minutes' => 3,
                    'base_exp' => 30,
                    'is_daily' => false,
                ]
            ),
        ];

        $questions = [
            // Daily Quiz (5 questions - Asal Usul Cerita)
            [
                'quiz_id' => $dailyQuiz->id,
                'opk_category' => 'Tradisi Lisan',
                'region' => 'Nusantara',
                'difficulty' => 'mudah',
                'question_text' => 'Apa pengertian paling tepat dari tradisi lisan dalam kebudayaan Nusantara?',
                'option_a' => 'Arsip negara yang hanya disimpan di perpustakaan kerajaan',
                'option_b' => 'Cerita, pantun, dan pengetahuan yang diwariskan lewat tutur antargenerasi',
                'option_c' => 'Prasasti batu yang dipahat dengan aksara Pallawa',
                'option_d' => 'Catatan transaksi perdagangan di pelabuhan kuno',
                'correct_option' => 'B',
                'topic_summary' => 'Tradisi lisan sebagai warisan',
                'explanation' => 'Tradisi lisan adalah segala tuturan yang diwariskan secara turun-temurun dari mulut ke mulut, mencakup cerita rakyat, pantun, teka-teki, dan pengetahuan komunitas.',
                'reference_source' => 'UU No. 5/2017 · Kemenbud',
            ],
            [
                'quiz_id' => $dailyQuiz->id,
                'opk_category' => 'Tradisi Lisan',
                'region' => 'Nusantara',
                'difficulty' => 'mudah',
                'question_text' => 'Mengapa tradisi lisan penting bagi masyarakat Nusantara?',
                'option_a' => 'Karena hanya bisa diwariskan lewat tulisan',
                'option_b' => 'Karena menyimpan nilai dan pengetahuan antargenerasi',
                'option_c' => 'Karena menggantikan bahasa daerah',
                'option_d' => 'Karena hanya dipakai saat upacara adat',
                'correct_option' => 'B',
                'topic_summary' => 'Fungsi cerita rakyat',
                'explanation' => 'Tradisi lisan menjadi media pewarisan nilai moral, memori sejarah lokal, hukum adat, serta pengetahuan ekologi masyarakat lintas generasi.',
                'reference_source' => 'UU No. 5/2017 · Kemenbud',
            ],
            [
                'quiz_id' => $dailyQuiz->id,
                'opk_category' => 'Tradisi Lisan',
                'region' => 'Jawa Barat',
                'difficulty' => 'sedang',
                'question_text' => 'Dalam tradisi Sunda di Jawa Barat, seni tutur berirama yang dibawakan juru pantun dengan iringan alat musik petik disebut...',
                'option_a' => 'Pantun Sunda dengan kacapi',
                'option_b' => 'Didong dengan rebana',
                'option_c' => 'Mamaca dengan gong',
                'option_d' => 'Bakaba dengan saluang',
                'correct_option' => 'A',
                'topic_summary' => 'Contoh dari Jawa Barat',
                'explanation' => 'Pantun Sunda (Carita Pantun) adalah seni bertutur epik masyarakat Sunda seperti kisah Lutung Kasarung atau Ciung Wanara yang diiringi petikan kacapi.',
                'reference_source' => 'Kemenbud · Warisan Budaya Takbenda Jawa Barat',
            ],
            [
                'quiz_id' => $dailyQuiz->id,
                'opk_category' => 'Tradisi Lisan',
                'region' => 'Sumatra Barat',
                'difficulty' => 'sedang',
                'question_text' => 'Tradisi lisan khas Minangkabau berupa kisah prosa berirama yang didendangkan semalam suntuk disebut...',
                'option_a' => 'Kaba',
                'option_b' => 'Babad',
                'option_c' => 'Wayang Beber',
                'option_d' => 'Kakawin',
                'correct_option' => 'A',
                'topic_summary' => 'Seni tutur Kaba Minangkabau',
                'explanation' => 'Kaba (seperti Kaba Cindua Mato atau Anggun Nan Tungga) adalah genre sastra lisan Minangkabau yang sarat ajaran adat dan falsafah hidup.',
                'reference_source' => 'Balai Bahasa Sumatra Barat · Kemenbud',
            ],
            [
                'quiz_id' => $dailyQuiz->id,
                'opk_category' => 'Adat Istiadat',
                'region' => 'Jawa Barat',
                'difficulty' => 'mudah',
                'question_text' => 'Lumbung padi tradisional masyarakat Sunda yang dijaga dalam adat istiadat dan cerita rakyat agar ketahanan pangan terjaga disebut...',
                'option_a' => 'Pendopo',
                'option_b' => 'Leuit',
                'option_c' => 'Joglo',
                'option_d' => 'Bale Banjar',
                'correct_option' => 'B',
                'topic_summary' => 'Ketahanan pangan dalam adat Sunda',
                'explanation' => 'Leuit adalah lumbung padi komunal dan keluarga dalam tradisi masyarakat adat Sunda (seperti Kasepuhan Ciptagelar dan Baduy) untuk menyimpan gabah bertahun-tahun.',
                'reference_source' => 'UU No. 5/2017 · Masyarakat Adat Jawa Barat',
            ],

            // Manuskrip & Aksara
            [
                'quiz_id' => $topicQuizzes['manuskrip-nusantara']->id,
                'opk_category' => 'Manuskrip',
                'region' => 'Sulawesi Selatan',
                'difficulty' => 'sedang',
                'question_text' => 'Epos sastra klasik terpanjang di dunia yang ditulis dalam aksara Lontara dari Sulawesi Selatan adalah...',
                'option_a' => 'Nagarakretagama',
                'option_b' => 'Sureq Galigo (La Galigo)',
                'option_c' => 'Pararaton',
                'option_d' => 'Bujangga Manik',
                'correct_option' => 'B',
                'topic_summary' => 'Naskah Sureq Galigo',
                'explanation' => 'Sureq Galigo adalah naskah epik masyarakat Bugis yang tercatat dalam UNESCO Memory of the World.',
                'reference_source' => 'UNESCO Memory of the World · Perpusnas RI',
            ],
            [
                'quiz_id' => $topicQuizzes['manuskrip-nusantara']->id,
                'opk_category' => 'Manuskrip',
                'region' => 'Jawa Barat',
                'difficulty' => 'sedang',
                'question_text' => 'Media kertas tradisional Nusantara yang terbuat dari kulit pohon saeh (Broussonetia papyrifera) dan sering dipakai menulis naskah kuno disebut...',
                'option_a' => 'Papirus',
                'option_b' => 'Daluang',
                'option_c' => 'Perkamen',
                'option_d' => 'Kanvas',
                'correct_option' => 'B',
                'topic_summary' => 'Media tulis daluang',
                'explanation' => 'Daluang dibuat secara tradisional dari kulit dalam pohon saeh yang dipukul hingga tipis dan halus, banyak digunakan di Jawa dan Sunda.',
                'reference_source' => 'Perpustakaan Nasional RI · OPK Manuskrip',
            ],
            [
                'quiz_id' => $topicQuizzes['manuskrip-nusantara']->id,
                'opk_category' => 'Bahasa',
                'region' => 'Nusantara',
                'difficulty' => 'mudah',
                'question_text' => 'Mengapa pelestarian bahasa daerah menjadi salah satu fokus dari 10 OPK dalam UU No. 5 Tahun 2017?',
                'option_a' => 'Agar semua daerah memakai satu dialek seragam',
                'option_b' => 'Karena bahasa daerah menyimpan sistem pengetahuan dan identitas komunitas',
                'option_c' => 'Untuk membatasi komunikasi antarpulau',
                'option_d' => 'Karena bahasa daerah hanya dipakai untuk lagu pop',
                'correct_option' => 'B',
                'topic_summary' => 'Peran bahasa daerah',
                'explanation' => 'Indonesia memiliki lebih dari 700 bahasa daerah. Punahnya sebuah bahasa berarti hilangnya kosakata ekologi, sejarah, dan cara pandang lokal.',
                'reference_source' => 'Badan Bahasa · UU No. 5/2017',
            ],
            [
                'quiz_id' => $topicQuizzes['manuskrip-nusantara']->id,
                'opk_category' => 'Manuskrip',
                'region' => 'Sumatra Utara',
                'difficulty' => 'sedang',
                'question_text' => 'Naskah lipat khas masyarakat Batak yang dibuat dari kulit kayu alim (Aquilaria) dan berisi pengetahuan pengobatan serta kalender disebut...',
                'option_a' => 'Pustaha Laklak',
                'option_b' => 'Kakawin Sutasoma',
                'option_c' => 'Serat Centhini',
                'option_d' => 'Hikayat Hang Tuah',
                'correct_option' => 'A',
                'topic_summary' => 'Pustaha Laklak Batak',
                'explanation' => 'Pustaha Laklak ditulis dengan aksara Batak di atas kulit kayu yang dilipat seperti akordeon.',
                'reference_source' => 'Perpusnas RI · Naskah Batak',
            ],
            [
                'quiz_id' => $topicQuizzes['manuskrip-nusantara']->id,
                'opk_category' => 'Bahasa',
                'region' => 'Jawa Tengah',
                'difficulty' => 'mudah',
                'question_text' => 'Tingkatan tutur dalam bahasa Jawa (Ngoko, Madya, Krama) mencerminkan nilai budaya berupa...',
                'option_a' => 'Larangan berbicara bagi kaum muda',
                'option_b' => 'Sopan santun, empati, dan penghormatan terhadap lawan bicara',
                'option_c' => 'Perbedaan mata uang daerah',
                'option_d' => 'Cara menghitung musim hujan',
                'correct_option' => 'B',
                'topic_summary' => 'Etika tutur bahasa daerah',
                'explanation' => 'Undak-usuk basa adalah sistem kesantunan sosial yang menyesuaikan pilihan kata dengan kedekatan dan penghormatan antarpembicara.',
                'reference_source' => 'Badan Bahasa · Kemendikbudristek',
            ],

            // Adat Istiadat & Ritus
            [
                'quiz_id' => $topicQuizzes['arsitektur-adat']->id,
                'opk_category' => 'Adat Istiadat',
                'region' => 'Sulawesi Selatan',
                'difficulty' => 'mudah',
                'question_text' => 'Apa nama rumah adat Sulawesi Selatan yang memiliki atap melengkung menyerupai perahu khas masyarakat Toraja?',
                'option_a' => 'Tongkonan',
                'option_b' => 'Rumah Gadang',
                'option_c' => 'Joglo',
                'option_d' => 'Honai',
                'correct_option' => 'A',
                'topic_summary' => 'Rumah adat Tongkonan',
                'explanation' => 'Tongkonan berasal dari kata "tongkon" (duduk bersama/bermusyawarah), menjadi pusat ikatan kekerabatan, upacara adat, dan seni ukir Pa\'ssura di Tana Toraja.',
                'reference_source' => 'Kemenbud · Warisan Arsitektur Sulawesi',
            ],
            [
                'quiz_id' => $topicQuizzes['arsitektur-adat']->id,
                'opk_category' => 'Ritus',
                'region' => 'Jawa Barat',
                'difficulty' => 'mudah',
                'question_text' => 'Upacara adat masyarakat agraris Sunda sebagai wujud rasa syukur atas hasil panen padi yang melimpah adalah...',
                'option_a' => 'Seren Taun',
                'option_b' => 'Tabuik',
                'option_c' => 'Sekaten',
                'option_d' => 'Rambu Solo',
                'correct_option' => 'A',
                'topic_summary' => 'Ritus Seren Taun',
                'explanation' => 'Seren Taun diselenggarakan setiap tahun oleh masyarakat adat Sunda untuk mensyukuri panen dan memohon berkah musim tanam berikutnya.',
                'reference_source' => 'Kemenbud · OPK Ritus',
            ],
            [
                'quiz_id' => $topicQuizzes['arsitektur-adat']->id,
                'opk_category' => 'Adat Istiadat',
                'region' => 'Maluku',
                'difficulty' => 'sedang',
                'question_text' => 'Hukum adat di Maluku dan Papua yang melarang pengambilan hasil laut atau hutan dalam periode tertentu demi pemulihan alam disebut...',
                'option_a' => 'Subak',
                'option_b' => 'Sasi',
                'option_c' => 'Nyepi',
                'option_d' => 'Tudang Sipulung',
                'correct_option' => 'B',
                'topic_summary' => 'Konservasi adat Sasi',
                'explanation' => 'Tradisi Sasi adalah bukti nyata bagaimana adat istiadat Nusantara menjaga keberlanjutan ekosistem laut dan darat secara kolektif.',
                'reference_source' => 'UU No. 5/2017 · Kearifan Ekologi Timur',
            ],
            [
                'quiz_id' => $topicQuizzes['arsitektur-adat']->id,
                'opk_category' => 'Ritus',
                'region' => 'Bali',
                'difficulty' => 'mudah',
                'question_text' => 'Sistem pengairan sawah tradisional di Bali yang memadukan tata air, musyawarah petani, dan ritus keagamaan disebut...',
                'option_a' => 'Subak',
                'option_b' => 'Mapalus',
                'option_c' => 'Lumbung',
                'option_d' => 'Pela Gandong',
                'correct_option' => 'A',
                'topic_summary' => 'Sistem irigasi Subak',
                'explanation' => 'Subak berlandaskan filosofi Tri Hita Karana (harmoni manusia dengan Tuhan, sesama, dan alam) dan diakui sebagai Warisan Dunia UNESCO.',
                'reference_source' => 'UNESCO World Heritage · Bali',
            ],
            [
                'quiz_id' => $topicQuizzes['arsitektur-adat']->id,
                'opk_category' => 'Ritus',
                'region' => 'Jawa Timur',
                'difficulty' => 'sedang',
                'question_text' => 'Upacara larung sesaji ke kawah Gunung Bromo oleh masyarakat Tengger sebagai rasa syukur dan penghormatan leluhur dikenal sebagai...',
                'option_a' => 'Yadnya Kasada',
                'option_b' => 'Grebeg Maulud',
                'option_c' => 'Ngaben',
                'option_d' => 'Bau Nyale',
                'correct_option' => 'A',
                'topic_summary' => 'Ritus Yadnya Kasada',
                'explanation' => 'Yadnya Kasada digelar setiap bulan Kasada dalam penanggalan Tengger untuk mengenang pengorbanan Raden Kusuma dan mensyukuri hasil bumi.',
                'reference_source' => 'Kemenbud · Balai Pelestarian Kebudayaan',
            ],

            // Teknologi & Kriya
            [
                'quiz_id' => $topicQuizzes['teknologi-kriya']->id,
                'opk_category' => 'Teknologi Tradisional',
                'region' => 'Jawa Barat',
                'difficulty' => 'sedang',
                'question_text' => 'Alat tenun tradisional yang diikatkan langsung ke pinggang penenun (backstrap loom) sehingga menuntut keseimbangan tubuh adalah...',
                'option_a' => 'ATBM',
                'option_b' => 'Alat tenun gedogan',
                'option_c' => 'Canting cap',
                'option_d' => 'Mesin pintal uap',
                'correct_option' => 'B',
                'topic_summary' => 'Teknologi tenun gedogan',
                'explanation' => 'Gedogan menggunakan tubuh penenun sebagai penegang benang lungsi. Kain yang dihasilkan sangat rapat, berkarakter personal, dan sarat ketekunan.',
                'reference_source' => 'Kemenbud · Kriya Tenun Nusantara',
            ],
            [
                'quiz_id' => $topicQuizzes['teknologi-kriya']->id,
                'opk_category' => 'Pengetahuan Tradisional',
                'region' => 'Nusa Tenggara Timur',
                'difficulty' => 'sedang',
                'question_text' => 'Tanaman alami yang sejak lama diolah penenun Nusantara untuk menghasilkan warna biru pekat pada kain tenun ikat adalah...',
                'option_a' => 'Daun pandan wangi',
                'option_b' => 'Daun tarum / nila (Indigofera)',
                'option_c' => 'Kulit buah naga',
                'option_d' => 'Bunga melati',
                'correct_option' => 'B',
                'topic_summary' => 'Pewarna alam indigo',
                'explanation' => 'Daun Indigofera tinctoria (tarum/nila) difermentasi dengan kapur sirih untuk menghasilkan warna biru indigo yang tahan lama dan ramah lingkungan.',
                'reference_source' => 'BRIN · Pengetahuan Tradisional Pewarna Alam',
            ],
            [
                'quiz_id' => $topicQuizzes['teknologi-kriya']->id,
                'opk_category' => 'Teknologi Tradisional',
                'region' => 'Sulawesi Selatan',
                'difficulty' => 'mudah',
                'question_text' => 'Kapal layar kayu legendaris dari Bulukumba yang dirakit menggunakan sistem pasak kayu tanpa paku besi utama adalah...',
                'option_a' => 'Phinisi',
                'option_b' => 'Jukung',
                'option_c' => 'Sampan Lajak',
                'option_d' => 'Kora-kora',
                'correct_option' => 'A',
                'topic_summary' => 'Seni pembuatan kapal Phinisi',
                'explanation' => 'Pengetahuan maritim dan teknik pembuatan kapal Phinisi oleh masyarakat Bugis-Makassar telah ditetapkan sebagai Warisan Budaya Takbenda UNESCO.',
                'reference_source' => 'UNESCO · Seni Pembuatan Kapal Phinisi',
            ],
            [
                'quiz_id' => $topicQuizzes['teknologi-kriya']->id,
                'opk_category' => 'Seni',
                'region' => 'Sulawesi Selatan',
                'difficulty' => 'sedang',
                'question_text' => 'Seni ukiran kayu geometris khas Toraja yang memadukan warna alami hitam, merah, putih, dan kuning pada dinding Tongkonan disebut...',
                'option_a' => 'Pa\'ssura',
                'option_b' => 'Mega Mendung',
                'option_c' => 'Gorga Batak',
                'option_d' => 'Songket',
                'correct_option' => 'A',
                'topic_summary' => 'Ukiran Toraja Pa\'ssura',
                'explanation' => 'Pa\'ssura berasal dari kata "sura" (tulisan/catatan). Motifnya merekam filosofi keilahian, tata sosial, dan hubungan manusia dengan alam.',
                'reference_source' => 'Kemenbud · Seni Rupa Toraja',
            ],
            [
                'quiz_id' => $topicQuizzes['teknologi-kriya']->id,
                'opk_category' => 'Pengetahuan Tradisional',
                'region' => 'Jawa Tengah',
                'difficulty' => 'mudah',
                'question_text' => 'Sistem penanggalan musiman tradisional di Jawa yang membantu petani membaca tanda angin, hujan, dan waktu tanam disebut...',
                'option_a' => 'Pranata Mangsa',
                'option_b' => 'Catur Wulan',
                'option_c' => 'Dasawarsa',
                'option_d' => 'Kalender Hijriah',
                'correct_option' => 'A',
                'topic_summary' => 'Kearifan Pranata Mangsa',
                'explanation' => 'Pranata Mangsa membagi satu tahun menjadi 12 musim berdasarkan pengamatan flora, fauna, dan rasi bintang untuk mendukung pertanian berkelanjutan.',
                'reference_source' => 'UU No. 5/2017 · Pengetahuan Tradisional',
            ],

            // Permainan & Olahraga Tradisional + Seni
            [
                'quiz_id' => $topicQuizzes['permainan-olahraga']->id,
                'opk_category' => 'Permainan Rakyat',
                'region' => 'Nusantara',
                'difficulty' => 'mudah',
                'question_text' => 'Permainan rakyat menggunakan papan berlubang 14 atau 16 dan biji-bijian yang melatih ketelitian berhitung serta strategi adalah...',
                'option_a' => 'Congklak / Dakon',
                'option_b' => 'Egrang',
                'option_c' => 'Bentengan',
                'option_d' => 'Patok Lele',
                'correct_option' => 'A',
                'topic_summary' => 'Strategi permainan Congklak',
                'explanation' => 'Congklak (atau Dakon di Jawa, Maggaleceng di Bugis) mengajarkan perencanaan jangka panjang, kejujuran, dan ketelitian berhitung.',
                'reference_source' => 'KPOTI · OPK Permainan Rakyat',
            ],
            [
                'quiz_id' => $topicQuizzes['permainan-olahraga']->id,
                'opk_category' => 'Olahraga Tradisional',
                'region' => 'Sumatra Utara',
                'difficulty' => 'mudah',
                'question_text' => 'Tradisi lompat batu setinggi sekitar 2 meter di Pulau Nias sebagai simbol kedewasaan dan ketangkasan pemuda disebut...',
                'option_a' => 'Fahombo',
                'option_b' => 'Pasola',
                'option_c' => 'Karapan',
                'option_d' => 'Pacu Jalur',
                'correct_option' => 'A',
                'topic_summary' => 'Olahraga tradisional Fahombo',
                'explanation' => 'Fahombo Batu di Bawomataluo, Nias Selatan adalah warisan ketangkasan fisik sekaligus kebanggaan adat masyarakat Nias.',
                'reference_source' => 'Kemenbud · Olahraga Tradisional Nias',
            ],
            [
                'quiz_id' => $topicQuizzes['permainan-olahraga']->id,
                'opk_category' => 'Olahraga Tradisional',
                'region' => 'Riau',
                'difficulty' => 'sedang',
                'question_text' => 'Lomba mendayung perahu kayu panjang berhias yang melibatkan puluhan anak pacu di Sungai Kuantan, Riau adalah...',
                'option_a' => 'Pacu Jalur',
                'option_b' => 'Perahu Bidar',
                'option_c' => 'Sandeq Race',
                'option_d' => 'Jukung Hias',
                'correct_option' => 'A',
                'topic_summary' => 'Pacu Jalur Kuantan Singingi',
                'explanation' => 'Pacu Jalur melatih kekompakan irama dayung dan menjadi pesta rakyat tahunan yang menyatukan seluruh kenegerian di Kuantan Singingi.',
                'reference_source' => 'Kemenbud · Warisan Budaya Riau',
            ],
            [
                'quiz_id' => $topicQuizzes['permainan-olahraga']->id,
                'opk_category' => 'Seni',
                'region' => 'Nusa Tenggara Timur',
                'difficulty' => 'sedang',
                'question_text' => 'Alat musik petik tradisional dari Pulau Rote, Nusa Tenggara Timur yang menggunakan daun lontar sebagai resonator suara adalah...',
                'option_a' => 'Sasando',
                'option_b' => 'Kolintang',
                'option_c' => 'Tifa',
                'option_d' => 'Saluang',
                'correct_option' => 'A',
                'topic_summary' => 'Alat musik Sasando Rote',
                'explanation' => 'Sasando menggabungkan kecerdikan teknologi pemanfaatan daun lontar (haik) dengan keindahan melodi pentatonis maupun diatonis.',
                'reference_source' => 'Kemenbud · Seni Musik NTT',
            ],
            [
                'quiz_id' => $topicQuizzes['permainan-olahraga']->id,
                'opk_category' => 'Permainan Rakyat',
                'region' => 'Jawa & Nusantara',
                'difficulty' => 'mudah',
                'question_text' => 'Permainan beregu yang menguji kelincahan dan kerja sama tim untuk menembus garis pertahanan lawan yang dijaga berbaris disebut...',
                'option_a' => 'Gobak Sodor / Hadang',
                'option_b' => 'Bekel',
                'option_c' => 'Gasing',
                'option_d' => 'Yoyo kayu',
                'correct_option' => 'A',
                'topic_summary' => 'Permainan tim Gobak Sodor',
                'explanation' => 'Gobak Sodor (Hadang) mengasah komunikasi nonverbal, keberanian mengambil keputusan cepat, dan sportivitas tim.',
                'reference_source' => 'KPOTI · Kemenpora & Kemenbud',
            ],
        ];

        foreach ($questions as $q) {
            Question::updateOrCreate(
                ['question_text' => $q['question_text']],
                $q
            );
        }
    }

    /**
     * @param  array<string, PusakaSatwa>  $satwas
     * @return array<string, User>
     */
    private function seedUsersAndProgress(array $satwas): array
    {
        $dita = User::updateOrCreate(
            ['email' => 'dita@nusaarcadia.id'],
            [
                'name' => 'Dita',
                'password' => Hash::make('nusaarcadia-demo'),
                'email_verified_at' => now(),
                'role' => 'cultural_actor',
                'province' => 'Jawa Barat',
                'level' => 7,
                'exp' => 1690,
                'rank_points' => 1240,
                'token_artha' => 12,
                'streak_count' => 5,
                'last_activity_date' => now()->subDay()->toDateString(),
                'streak_days' => [true, true, true, true, true, false, false],
                'is_nusapass' => false,
                'arca_daily_quota_used' => 2,
                'arca_quota_reset_date' => now()->toDateString(),
                'accuracy_rate' => 72,
            ]
        );

        // Give Dita Sembara Tahap 2 (340/900 EXP), Anoa Zirah Tahap 1, Ora Sebae Tahap 1
        UserPusakaSatwa::updateOrCreate(
            ['user_id' => $dita->id, 'pusaka_satwa_id' => $satwas['sembara-rimba']->id],
            ['current_stage' => 2, 'current_exp' => 340, 'next_stage_exp' => 900, 'is_active' => true, 'unlocked_at' => now()->subDays(10)]
        );
        UserPusakaSatwa::updateOrCreate(
            ['user_id' => $dita->id, 'pusaka_satwa_id' => $satwas['anoa-zirah']->id],
            ['current_stage' => 1, 'current_exp' => 180, 'next_stage_exp' => 450, 'is_active' => false, 'unlocked_at' => now()->subDays(8)]
        );
        UserPusakaSatwa::updateOrCreate(
            ['user_id' => $dita->id, 'pusaka_satwa_id' => $satwas['ora-sebae']->id],
            ['current_stage' => 1, 'current_exp' => 110, 'next_stage_exp' => 450, 'is_active' => false, 'unlocked_at' => now()->subDays(5)]
        );

        $raka = User::updateOrCreate(
            ['email' => 'raka@nusaarcadia.id'],
            [
                'name' => 'Raka',
                'password' => Hash::make('nusaarcadia-demo'),
                'email_verified_at' => now(),
                'role' => 'learner',
                'province' => 'Sulawesi Selatan',
                'level' => 8,
                'exp' => 1950,
                'rank_points' => 1240,
                'token_artha' => 9,
                'streak_count' => 7,
                'streak_days' => [true, true, true, true, true, true, true],
                'accuracy_rate' => 70,
            ]
        );
        UserPusakaSatwa::updateOrCreate(
            ['user_id' => $raka->id, 'pusaka_satwa_id' => $satwas['anoa-zirah']->id],
            ['current_stage' => 2, 'current_exp' => 520, 'next_stage_exp' => 900, 'is_active' => true, 'unlocked_at' => now()->subDays(12)]
        );

        $nia = User::updateOrCreate(
            ['email' => 'nia@nusaarcadia.id'],
            [
                'name' => 'Nia',
                'password' => Hash::make('nusaarcadia-demo'),
                'email_verified_at' => now(),
                'role' => 'learner',
                'province' => 'Nusa Tenggara Timur',
                'level' => 6,
                'exp' => 1420,
                'rank_points' => 1180,
                'token_artha' => 6,
                'streak_count' => 4,
                'streak_days' => [true, true, true, true, false, false, false],
                'accuracy_rate' => 74,
            ]
        );
        UserPusakaSatwa::updateOrCreate(
            ['user_id' => $nia->id, 'pusaka_satwa_id' => $satwas['ora-sebae']->id],
            ['current_stage' => 1, 'current_exp' => 290, 'next_stage_exp' => 450, 'is_active' => true, 'unlocked_at' => now()->subDays(6)]
        );

        $bima = User::updateOrCreate(
            ['email' => 'bima@nusaarcadia.id'],
            [
                'name' => 'Bima',
                'password' => Hash::make('nusaarcadia-demo'),
                'email_verified_at' => now(),
                'role' => 'learner',
                'province' => 'DI Yogyakarta',
                'level' => 5,
                'exp' => 1180,
                'rank_points' => 1090,
                'token_artha' => 4,
                'streak_count' => 3,
                'streak_days' => [true, true, true, false, false, false, false],
                'accuracy_rate' => 68,
            ]
        );
        UserPusakaSatwa::updateOrCreate(
            ['user_id' => $bima->id, 'pusaka_satwa_id' => $satwas['sembara-rimba']->id],
            ['current_stage' => 1, 'current_exp' => 210, 'next_stage_exp' => 450, 'is_active' => true, 'unlocked_at' => now()->subDays(4)]
        );

        $buSari = User::updateOrCreate(
            ['email' => 'busari@nusaarcadia.id'],
            [
                'name' => 'Bu Sari',
                'password' => Hash::make('nusaarcadia-demo'),
                'email_verified_at' => now(),
                'role' => 'learner',
                'province' => 'Jawa Tengah',
                'level' => 9,
                'exp' => 2210,
                'rank_points' => 1050,
                'token_artha' => 15,
                'streak_count' => 10,
                'streak_days' => [true, true, true, true, true, true, true],
                'accuracy_rate' => 84,
            ]
        );
        UserPusakaSatwa::updateOrCreate(
            ['user_id' => $buSari->id, 'pusaka_satwa_id' => $satwas['ora-sebae']->id],
            ['current_stage' => 2, 'current_exp' => 640, 'next_stage_exp' => 900, 'is_active' => true, 'unlocked_at' => now()->subDays(15)]
        );

        return compact('dita', 'raka', 'nia', 'bima', 'buSari');
    }

    private function seedCulturalDirectories(User $dita, User $raka, User $nia): void
    {
        $ibuRatna = CulturalDirectory::updateOrCreate(
            ['slug' => 'sanggar-tenun-gedogan-ibu-ratna'],
            [
                'user_id' => $dita->id,
                'business_name' => 'Sanggar Tenun Gedogan Ibu Ratna',
                'maestro_name' => 'Ibu Ratna Ningsih',
                'province' => 'Jawa Barat',
                'city' => 'Garut',
                'category' => 'Kriya',
                'opk_categories' => ['Kriya', 'Pengetahuan Tradisional', 'Tradisi Lisan'],
                'lore_story' => 'Sejak 1985, Ibu Ratna merawat warisan tenun ikat Garut. Benang kapas ditenun dengan gedogan, diwarnai bahan alami, lalu dirangkai menjadi motif identitas kampung.',
                'quote' => 'Setiap helai benang menyimpan doa dan identitas kampung halaman kami.',
                'contact_link' => 'https://wa.me/628123456789',
                'illustration_key' => 'tenun-gedogan',
                'is_verified' => true,
                'status' => 'published',
                'consent_agreed_at' => now()->subDays(20),
                'views_count' => 148,
                'contact_clicks_count' => 32,
            ]
        );

        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $ibuRatna->id, 'name' => 'Kain Tenun Motif Merak'],
            ['price_range' => 'Rp350.000–Rp650.000']
        );
        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $ibuRatna->id, 'name' => 'Selendang Pewarna Alam'],
            ['price_range' => 'Rp175.000–Rp300.000']
        );

        // Draft entry owned by Dita (matching Page 13)
        CulturalDirectory::updateOrCreate(
            ['slug' => 'lokakarya-pewarna-alam-indigo'],
            [
                'user_id' => $dita->id,
                'business_name' => 'Lokakarya Pewarna Alam Indigo',
                'maestro_name' => 'Ibu Ratna Ningsih',
                'province' => 'Jawa Barat',
                'city' => 'Garut',
                'category' => 'Kriya',
                'opk_categories' => ['Pengetahuan Tradisional'],
                'lore_story' => 'Lokakarya akhir pekan untuk mengenal proses fermentasi daun nila (Indigofera) dan pencelupan benang kapas secara alami bersama perajin Garut.',
                'quote' => 'Warna biru nila lahir dari kesabaran merawat alam.',
                'contact_link' => 'https://wa.me/628123456789',
                'illustration_key' => 'tenun-gedogan',
                'is_verified' => false,
                'status' => 'draft',
                'consent_agreed_at' => now()->subDays(2),
                'views_count' => 0,
                'contact_clicks_count' => 0,
            ]
        );

        $toraja = CulturalDirectory::updateOrCreate(
            ['slug' => 'ukiran-toraja-passura'],
            [
                'user_id' => $raka->id,
                'business_name' => "Ukiran Toraja Pa'ssura",
                'maestro_name' => "Ne' Buntu Karua",
                'province' => 'Sulawesi Selatan',
                'city' => 'Toraja Utara',
                'category' => 'Seni Rupa',
                'opk_categories' => ['Seni', 'Adat Istiadat'],
                'lore_story' => 'Ukiran penuh makna, menjaga pesan leluhur dalam setiap guratan kayu nangka dan pewarna tanah liat alam khas Tana Toraja.',
                'quote' => 'Setiap garis Pa\'ssura adalah aksara kebijaksanaan yang dipahat di kayu.',
                'contact_link' => 'https://wa.me/628129876543',
                'illustration_key' => 'ukiran-toraja',
                'is_verified' => true,
                'status' => 'published',
                'consent_agreed_at' => now()->subDays(18),
                'views_count' => 112,
                'contact_clicks_count' => 24,
            ]
        );
        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $toraja->id, 'name' => 'Panel Ukiran Pa\'barre Allo'],
            ['price_range' => 'Rp420.000–Rp950.000']
        );
        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $toraja->id, 'name' => 'Mangkuk Kayu Ukir Mini'],
            ['price_range' => 'Rp150.000–Rp280.000']
        );

        $lontara = CulturalDirectory::updateOrCreate(
            ['slug' => 'komunitas-aksara-lontara-makassar'],
            [
                'user_id' => $raka->id,
                'business_name' => 'Komunitas Aksara Lontara Makassar',
                'maestro_name' => 'Daeng Mallewai',
                'province' => 'Sulawesi Selatan',
                'city' => 'Makassar',
                'category' => 'Sastra',
                'opk_categories' => ['Manuskrip', 'Bahasa', 'Tradisi Lisan'],
                'lore_story' => 'Merawat tradisi baca-tulis aksara Lontara dan melantunkan kisah klasik Bugis-Makassar agar tetap akrab bagi pelajar dan mahasiswa.',
                'quote' => 'Aksara daerah adalah rumah bagi ingatan kolektif kita.',
                'contact_link' => 'https://wa.me/628135554433',
                'illustration_key' => 'sastra-lontara',
                'is_verified' => true,
                'status' => 'published',
                'consent_agreed_at' => now()->subDays(14),
                'views_count' => 89,
                'contact_clicks_count' => 19,
            ]
        );
        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $lontara->id, 'name' => 'Kaligrafi Lontara di Atas Lontar'],
            ['price_range' => 'Rp120.000–Rp250.000']
        );

        $jamu = CulturalDirectory::updateOrCreate(
            ['slug' => 'dapur-jamu-mbok-rahayu'],
            [
                'user_id' => $nia->id,
                'business_name' => 'Dapur Jamu & Pangan Mbok Rahayu',
                'maestro_name' => 'Ibu Sri Rahayu',
                'province' => 'DI Yogyakarta',
                'city' => 'Bantul',
                'category' => 'Kuliner',
                'opk_categories' => ['Pengetahuan Tradisional', 'Tradisi Lisan'],
                'lore_story' => 'Meracik jamu cekok, beras kencur, dan wedang uwuh dengan resep turun-temurun dari rimpang kebun warga tanpa pengawet.',
                'quote' => 'Alam sudah menyiapkan penawar di halaman rumah kita sendiri.',
                'contact_link' => 'https://wa.me/628178889900',
                'illustration_key' => 'kuliner-jamu',
                'is_verified' => true,
                'status' => 'published',
                'consent_agreed_at' => now()->subDays(12),
                'views_count' => 97,
                'contact_clicks_count' => 27,
            ]
        );
        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $jamu->id, 'name' => 'Paket Wedang Uwuh Rempah'],
            ['price_range' => 'Rp45.000–Rp95.000']
        );

        $angklung = CulturalDirectory::updateOrCreate(
            ['slug' => 'padepokan-angklung-ki-galuh'],
            [
                'user_id' => $dita->id,
                'business_name' => 'Padepokan Angklung & Tari Ki Galuh',
                'maestro_name' => 'Abah Galuh Pratama',
                'province' => 'Jawa Barat',
                'city' => 'Bandung',
                'category' => 'Pertunjukan',
                'opk_categories' => ['Seni', 'Tradisi Lisan', 'Permainan Rakyat'],
                'lore_story' => 'Sanggar terbuka yang mengajarkan cara membuat angklung bambu hitam, memainkan nada pentatonis Sunda, serta pementasan cerita rakyat bagi anak muda.',
                'quote' => 'Bambu bergetar bersama saat dimainkan dalam harmoni.',
                'contact_link' => 'https://wa.me/628156677889',
                'illustration_key' => 'pertunjukan-angklung',
                'is_verified' => true,
                'status' => 'published',
                'consent_agreed_at' => now()->subDays(10),
                'views_count' => 134,
                'contact_clicks_count' => 29,
            ]
        );
        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $angklung->id, 'name' => 'Set Angklung Sarinande Bambu Hitam'],
            ['price_range' => 'Rp250.000–Rp480.000']
        );

        $sikka = CulturalDirectory::updateOrCreate(
            ['slug' => 'tenun-ikat-sikka-maumere'],
            [
                'user_id' => $nia->id,
                'business_name' => 'Kelompok Tenun Ikat Sikka Maumere',
                'maestro_name' => 'Mama Alfonsa',
                'province' => 'Nusa Tenggara Timur',
                'city' => 'Sikka',
                'category' => 'Kriya',
                'opk_categories' => ['Kriya', 'Teknologi Tradisional', 'Pengetahuan Tradisional'],
                'lore_story' => 'Melestarikan tenun ikat motif kuno Sikka dengan benang pintal tangan dan pewarna alami akar mengkudu serta kulit kemiri.',
                'quote' => 'Satu helai sarung tenun Sikka membutuhkan kesabaran berbulan-bulan.',
                'contact_link' => 'https://wa.me/628191122334',
                'illustration_key' => 'tenun-gedogan',
                'is_verified' => true,
                'status' => 'published',
                'consent_agreed_at' => now()->subDays(9),
                'views_count' => 76,
                'contact_clicks_count' => 16,
            ]
        );
        DirectoryProduct::updateOrCreate(
            ['cultural_directory_id' => $sikka->id, 'name' => 'Kain Tenun Utan Sikka'],
            ['price_range' => 'Rp500.000–Rp1.200.000']
        );
    }

    /**
     * @param  array<string, User>  $users
     */
    private function seedPartyRoom(array $users): void
    {
        $room = PartyRoom::updateOrCreate(
            ['room_code' => 'NUSA24'],
            [
                'host_id' => $users['buSari']->id,
                'opk_category' => 'Acak (10 OPK)',
                'question_count' => 5,
                'seconds_per_question' => 20,
                'mode' => 'Mode kelas',
                'status' => 'waiting',
            ]
        );

        $participants = [
            ['user_id' => $users['buSari']->id, 'display_name' => 'Bu Sari', 'avatar_color' => '#136F5C', 'is_host' => true, 'status' => 'ready'],
            ['user_id' => $users['raka']->id, 'display_name' => 'Raka', 'avatar_color' => '#0F766E', 'is_host' => false, 'status' => 'ready'],
            ['user_id' => $users['nia']->id, 'display_name' => 'Nia', 'avatar_color' => '#7C3AED', 'is_host' => false, 'status' => 'ready'],
            ['user_id' => $users['bima']->id, 'display_name' => 'Bima', 'avatar_color' => '#0284C7', 'is_host' => false, 'status' => 'waiting'],
        ];

        foreach ($participants as $p) {
            PartyParticipant::updateOrCreate(
                ['party_room_id' => $room->id, 'display_name' => $p['display_name']],
                $p
            );
        }
    }

    private function seedArcaLogs(User $dita): void
    {
        if (ArcaChatLog::where('user_id', $dita->id)->exists()) {
            return;
        }

        ArcaChatLog::create([
            'user_id' => $dita->id,
            'user_message' => 'Apa itu tradisi lisan, dan kenapa penting?',
            'ai_response' => 'Tradisi lisan adalah cerita, pantun, dan pengetahuan yang diwariskan lewat tutur—bukan tulisan. Ia menjaga bahasa, nilai, dan sejarah komunitas.',
            'references_cited' => ['UU No. 5/2017 · Kemenbud'],
            'follow_up_topics' => ['Tenun ikat', 'Rumah adat', 'Bandingkan OPK'],
            'context_type' => 'opk_topic',
        ]);
    }
}
