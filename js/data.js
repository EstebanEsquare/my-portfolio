// ─── SINGLE-SOURCE DATASETS (TR / EN) ───

const translations = {
  tr: {
    nav_title: "Proje Lideri · CNC Sistem Mimarisi",
    nav_home: "Portfolyo",
    nav_cases: "Vakalar",
    nav_decisions: "Kararlar",
    nav_tools: "Hesaplama",
    nav_lab: "Laboratuvar",
    nav_architecture: "CNC Mimarisi",
    nav_blog: "Bilgi Bankası",
    nav_profile: "Profil",
    suite_tools: "Hesaplama Konsolu",
    suite_lab: "Mühendislik Laboratuvarı",
    suite_arch: "CNC Sistem Mimarisi",
    cases_kicker: "MÜHENDİSLİK VAKA ANALİZLERİ",
    cases_title: "MÜHENDİSLİK<br><span>VAKA ANALİZLERİ</span>",
    cases_sub: "Gerçek sistem geliştirme vakalarını problem → mühendislik kararı → çözüm → doğrulama → sonuç akışıyla inceleyen teknik vaka motoru.",
    cases_filter_all: "Tüm Vakalar", cases_filter_rd: "Ar-Ge", cases_filter_arch: "Mimari", cases_filter_val: "Doğrulama",
    decisions_kicker: "MÜHENDİSLİK KARAR GÜNLÜĞÜ",
    decisions_title: "MÜHENDİSLİK<br><span>KARARLARI</span>",
    decisions_sub: "Bir mühendislik kararını yalnızca sonuç üzerinden değil; alternatifler, kriterler, riskler ve doğrulama planı üzerinden inceleyen karar günlüğü.",
    decisions_all: "TÜM KARARLAR", decisions_arch: "MİMARİ", decisions_motion: "HAREKET", decisions_mfg: "ÜRETİM",
    decisions_live: "KARAR ÇERÇEVESİ",
    lab_kicker: "MÜHENDİSLİK LABORATUVARI",
    lab_title: "MÜHENDİSLİK<br><span>LABORATUVARI</span>",
    arch_kicker: "CNC SİSTEM MİMARİSİ",
    arch_title: "CNC SİSTEM<br><span>MİMARİSİ</span>",
    arch_node_kicker: "MİMARİ DÜĞÜM",
    report2_kicker: "TEKNİK DOĞRULAMA DOKÜMANI",
    profile_kicker: "MÜHENDİSLİK FELSEFESİ",
    profile_title: "MÜHENDİSLİK<br><span>YAKLAŞIMIM</span>",
    profile_lead: "Mühendisliği yalnızca doğru parçayı üretmek olarak değil; problemi sistem seviyesinde tanımlamak, seçenekleri ölçülebilir kriterlerle elemek, varsayımları doğrulamak ve sonucu sahada kanıtlamak olarak ele alıyorum.",
    profile_stat_years: "YILLIK DENEYİM", profile_stat_rd: "TÜBİTAK AR-GE PROJESİ", profile_stat_axis: "EKSENLİ CNC PLATFORM", profile_stat_msc: "MÜHENDİSLİK YÖNETİMİ",
    profile_command_label: "TEKNİK KİMLİK", profile_command_title: "Sistem Mimarı + Teknik Lider", profile_command_copy: "Mekanik tasarım, CNC sistem mimarisi, Ar-Ge programları ve teknik ekip liderliğini tek karar çerçevesinde birleştiren profesyonel profil.", profile_contact_btn: "İletişim", profile_print_btn: "Yazdır / PDF",
    profile_philosophy_label: "MÜHENDİSLİK FELSEFESİ", profile_philosophy_title: "DÜŞÜNME<br><span>ÇERÇEVEM</span>", profile_philosophy_sub: "Kararları sezgiye bırakmak yerine; sistem davranışı, doğrulanabilir hesap, üretilebilirlik ve saha geri bildirimi üzerinden ilerleyen bir mühendislik döngüsü.",
    profile_arch_label: "MESLEKİ GELİŞİM", profile_arch_title: "SAHA →<br><span>SİSTEM → LİDERLİK</span>", profile_arch_sub: "Kariyerin farklı aşamalarını tek bir mesleki dönüşüm içinde okuyabileceğiniz üç katmanlı profil.",
    profile_arc1_title: "Sahada Öğren", profile_arc1_copy: "Montaj, ölçüm, CNC operasyonları ve üretim kısıtlarını doğrudan yaşayarak tasarım kararlarının gerçek maliyetini öğren.", profile_arc1_tag: "ÖNCE SAHA GERÇEĞİ",
    profile_arc2_title: "Sistemi Kur", profile_arc2_copy: "Tekil parçalardan makine mimarisine geç; eksen, tahrik, yapı, kontrol ve üretim ilişkisini birlikte düşün.", profile_arc2_tag: "DETAYDAN ÖNCE SİSTEM",
    profile_arc3_title: "Ekibi Hizala", profile_arc3_copy: "Teknik kararları standartlar, doğrulama ve ortak hedefler üzerinden ekipler arasında görünür ve tekrar edilebilir hale getir.", profile_arc3_tag: "NETLİK HIZ KAZANDIRIR",
    profile_cv_label: "YAZDIRILABİLİR ÖZGEÇMİŞ", profile_cv_sub: "Web profilinden yazdırılabilir sade CV görünümü. Tarayıcıdaki “Yazdır / PDF” düğmesiyle PDF olarak kaydedilebilir.", profile_cv_role: "PROJE LİDERİ (MAKİNE TASARIMI) · CNC SİSTEM MİMARİSİ", profile_cv_summary_h: "ÖZET", profile_cv_summary: "15+ yıllık makine tasarımı ve Ar-Ge deneyimini; 4 ve 5 eksenli CNC sistemleri, TÜBİTAK 1501 (3140118 & 3180059) proje yürütücülükleri, Faydalı Model Tescilli (TR 2014 01271 Y) mekanizma geliştirme ve mühendislik ekip liderliği ekseninde birleştiren Proje Lideri.", profile_cv_experience_h: "DENEYİM DÖNEMLERİ", profile_cv_exp1: "İmalat ve profil destek; kaynak destek kalıpları ve Faydalı Model Tescilli (TR 2014 01271 Y) tek kafa kesim makinesi çıta profili mekanizması/kalıbı.", profile_cv_exp2: "Ar-Ge ve CNC platform mimarisi; kurumun ilk yerli tasarım 4-eksenli CNC platformu (ZC 3010, TÜBİTAK 1501 — 3140118), ZC 3020 ve ZC 4040.", profile_cv_exp3: "Proje Lideri (Makine Tasarımı); 13,5 m 5-eksenli CNC (ZC 3050, TÜBİTAK 1501 — 3180059), modüler CNC ailesi ve tasarım otomasyonu.", profile_cv_certs_h: "MESLEKİ EĞİTİMLER & TESCİL", profile_cv_cert1: "Faydalı Model Tescilli — Tek kafa kesim makinesi çıta profili mekanizması / kalıbı.", profile_cv_cert2: "Proje Yönetimi (PMP Metodolojisi) Eğitim Programı (36 Saat).", profile_cv_cert3: "MSC Apex (FEA), GD&T (MMO), DFMEA & İleri Kaizen, TRIZ, Ar-Ge Mühendisliği Uzmanlık Sertifikası, APQP Katılım Sertifikası (Kasım 2026), AS9100 Kalite Yönetim Sistemi Eğitimi (Devam Ediyor).", profile_cv_core_h: "TEMEL UZMANLIKLAR", profile_cv_education_h: "EĞİTİM", profile_cv_edu1: "Mühendislik Yönetimi — Marmara Üniversitesi", profile_cv_edu2: "Makine Mühendisliği — Aksaray Üniversitesi", profile_cv_focus_h: "ODAK", profile_cv_focus: "CNC platformlarını fikirden prototipe, doğrulamadan saha kabulüne taşıyan sistem liderliği.",

    nav_contact: "İletişim",
    m_lang_label: "Dil / Language",
    hero_badge: "CNC SİSTEMLERİ GELİŞTİREN TEKNİK LİDER",
    hero_title: "CNC Platformları<br>Ar-Ge ve Ekip Liderliği",
    hero_desc: "15+ yıllık saha, tasarım ve Ar-Ge deneyimini; 4 ve 5 eksenli CNC sistemleri geliştirme, TÜBİTAK projelerini yönetme ve mühendislik ekiplerini konseptten ticarileşen makine platformlarına taşıma odağında birleştiren teknik lider.",
    proof_1: "CNC Sistem Geliştirme",
    proof_2: "TÜBİTAK Ar-Ge Liderliği",
    proof_3: "4 & 5 Eksenli Platformlar",
    proof_4: "Teknik Ekip Yönetimi",
    btn_tools: "Hesaplama Araçları",
    btn_blog: "Bilgi Bankası",
    positioning_kicker: "Konumlandırma",
    positioning_title: "CNC platformlarını fikirden sahaya taşıyan teknik liderlik",
    positioning_copy: "Mustafa Üner'in uzmanlığı tekil parça tasarımının ötesinde; makine mimarisi, eksen kinematiği, üretim doğrulaması, TÜBİTAK Ar-Ge yönetimi ve mühendislik ekiplerini aynı hedefe hizalayan sistem liderliği üzerine kuruludur.",
    positioning_item_1_title: "CNC Sistem Geliştirme",
    positioning_item_1_desc: "4 ve 5 eksenli profil işleme merkezlerini konsept, tasarım, prototip ve saha devreye alma çizgisinde geliştirme.",
    positioning_item_2_title: "Ar-Ge Program Liderliği",
    positioning_item_2_desc: "TÜBİTAK 1501 projelerinde teknik problemi, çözüm mimarisini, ticarileşme katkısını ve ekip koordinasyonunu yönetme.",
    positioning_item_3_title: "Mühendislik Ekip Liderliği",
    positioning_item_3_desc: "Tasarım, üretim, otomasyon ve devreye alma ekiplerini ortak standartlar ve karar mekanizmaları etrafında hizalama.",
    journey_label: "Teknik Liderlik Rotası",
    journey_title: "SAHADAN<br><span>SİSTEM LİDERLİĞİNE</span>",
    journey_sub: "Atölye deneyiminden CNC platform mimarisine, akademik yönetim bilgisinden Ar-Ge ekip liderliğine uzanan 15+ yıllık dönüşüm.",
    portfolio_label: "CNC Platform Kanıtları",
    portfolio_title: "GELİŞTİRİLEN<br><span>SİSTEMLER</span>",
    portfolio_sub: "2013'ten bugüne tasarım, doğrulama, prototip, üretim ve devreye alma süreçlerinde rol alınan ticarileşmiş CNC ve üretim teknolojisi platformları.",
    tubitak_sec_label: "Ticarileşen Ar-Ge Liderliği",
    tubitak_sec_title: "TÜBİTAK Ar-Ge<br><span>SİSTEM VAKALARI</span>",
    tubitak_sec_sub: "Proje Yürütücüsü olarak yönetilen; teknik belirsizliği CNC ürün ailesine, standart tasarım kılavuzlarına ve pazarda karşılığı olan makine platformlarına dönüştüren Ar-Ge programları.",
    blog_sec_label: "Teknik Liderlik Notları",
    blog_sec_title: "MÜHENDİSLİK<br><span>BİLGİ BANKASI</span>",
    blog_sec_sub: "Tasarım kararları, hesaplamalı mühendislik, saha tecrübesi ve üretim teknolojileri liderliği üzerine teknik yazılar.",
    blog_sidebar_title: "YAZILAR",
    tools_sec_label: "Mühendislik Doğrulama Araçları",
     lab_sub: "CNC sistem geliştirme, mekanik tasarım ve tolerans doğrulaması için tek merkezde mühendislik araçları.",
     arch_sub: "Bir CNC platformunu; kinematik, tahrik, kontrol, mekanik ve geri besleme katmanlarının birlikte çalıştığı bir sistem olarak inceleyen etkileşimli mimari harita.",
     arch_live: "SİSTEM HARİTASI / ETKİLEŞİMLİ",
     arch_note: "Bu bir ürün resmi değildir; bir CNC platformunu mühendislik kararı verirken nasıl sistem seviyesinde parçalara ayırdığımı gösteren düşünme modelidir.",
     arch_stack_title: "SİSTEM ZİNCİRİ",
     arch_cta_label: "SİSTEM MİMARİSİ",
     arch_cta_title: "CNC MİMARİSİ / ETKİLEŞİMLİ SİSTEM HARİTASI",
     lab_cnc_title: "CNC & Hareket Sistemleri",
     lab_cnc_desc: "Kesme parametreleri, motor torku ve vidalı mil tahrik davranışını hızlıca ön doğrulama.",
     lab_mech_title: "Mekanik Sistemler",
     lab_mech_desc: "Aktüatör kuvveti, dişli geometrisi ve yapısal sehim gibi temel mekanik kontroller.",
     lab_val_title: "Tolerans & Doğrulama",
     lab_val_desc: "Montaj toleranslarını Worst Case ve RSS yöntemleriyle inceleyerek tasarım riskini görünür hale getirme.",
     lab_console_label: "CANLI ARAÇ KUTUSU",
     lab_console_title: "MÜHENDİSLİK DOĞRULAMA KONSOLU",
    tools_sec_title: "TEKNİK<br><span>DOĞRULAMA PANELİ</span>",
    tools_sec_sub: "CNC sistem tasarımında karar hızını artıran, ISO ve DIN standartlarına dayalı hesaplama ve ön doğrulama arayüzleri.",
    t_vc_tab: "Kesme Hızı",
    t_piston_tab: "Piston Kuvveti",
    t_helis_tab: "Helis Dişli",
    t_tork_tab: "Motor Tork",
    t_vidali_tab: "Vidalı Mil",
    t_tolerance_tab: "Tolerans Analizi",
    t_timingbelt_tab: "Triger Kayış",
    t_timingbelt_title: "Triger Kayış & Kasnak Analizi",
    t_timingbelt_ratio_kicker: "İKİLİ SİSTEM / İLETİM ORANI",
    t_timingbelt_ratio_title: "Döndüren → Döndürülen",
    t_timingbelt_rpm: "Döndüren Devir n₁ (dev/dk)",
    t_timingbelt_pitch: "Kayış Adımı t (mm)",
    t_timingbelt_z1: "Döndüren Dişli Z₁",
    t_timingbelt_z2: "Döndürülen Dişli Z₂",
    t_timingbelt_ratio: "İletim Oranı",
    t_timingbelt_n2: "Z₂ Deviri",
    t_timingbelt_travel: "Z₁ 1 dk'da Yol",
    t_timingbelt_turn_path: "Z₁ 1 Turda Yol",
    t_timingbelt_driver: "Döndüren kasnak",
    t_timingbelt_driven: "Döndürülen kasnak",
    t_timingbelt_pitch_result: "Bölüm dairesi Ødₚ₁",
    t_timingbelt_pitch_result2: "Bölüm dairesi Ødₚ₂",
    t_timingbelt_out_d1_short: "Diş üstü Ødₐ₁",
    t_timingbelt_out_d2_short: "Diş üstü Ødₐ₂",
    t_timingbelt_out_d1: "Z₁ Diş Üstü Ødₐ₁",
    t_timingbelt_out_d2: "Z₂ Diş Üstü Ødₐ₂",
    t_timingbelt_length_kicker: "AÇIK KAYIŞ / EKSENLER ARASI",
    t_timingbelt_length_title: "Yaklaşık Kayış Boyu",
    t_timingbelt_c: "Eksenler Arası C (mm)",
    t_timingbelt_note: "Hesap Çapı",
    t_timingbelt_pitch_dia: "Bölüm dairesi çapı Ødₚ",
    t_timingbelt_length: "~ Kayış Boyu Lₚ",
    t_timingbelt_note_text: "Kayış boyu bölüm dairesi çapları üzerinden hesaplanır. Diş üstü çapı burada AT profiline göre yaklaşık olarak tahmin edilir; gerçek kasnak geometrisi için üretici profil ölçüleri esas alınmalıdır.",
    t_beam_tab: "Sehim Analizi",
    t_vc_title: "Kesme Hızı Analizi — Vc",
    t_unit_label: "Birim: m/dak",
    t_vc_unit: "Metre / Dakika",
    t_vc_input_d: "İşleme Çapı D (mm)",
    t_vc_input_n: "Devir n (rpm)",
    t_piston_title: "Piston Kuvvet Analizi — ISO 6431",
    t_piston_bore: "Piston Çapı / Bore (mm)",
    t_piston_rod: "Mil Çapı / Rod (mm)",
    t_piston_pressure: "Çalışma Basıncı (Bar)",
    t_piston_unit: "Çıktı Birimi",
    t_piston_unit_kg: "Kilogram-kuvvet (kgf)",
    t_piston_push: "İtme Kuvveti",
    t_piston_pull: "Çekme Kuvveti",
    t_helis_title: "Helis Dişli Analizi",
    t_helis_m: "Modül m",
    t_helis_z: "Diş Sayısı z",
    t_helis_d: "Bölüm Çapı",
    t_helis_da: "Dış Çap da",
    t_helis_c: "Merkez Mes.",
    t_tork_title: "Motor Tork Hesabı",
    t_unit_label_nm: "Birim: Nm",
    t_tork_unit: "Newton · Metre",
    t_tork_power: "Motor Gücü P (Watt)",
    t_tork_rpm: "Devir n (rpm)",
    t_vidali_title: "Vidalı Mil Tahrik Analizi",
    t_vidali_power: "Motor Gücü P (W)",
    t_vidali_rpm: "Devir n (rpm)",
    t_vidali_lead: "Hatve h (mm/devir)",
    t_vidali_tork_out: "Tork",
    t_vidali_force_out: "İtme Kuvveti",
    t_vidali_speed_out: "Hız",
    t_tolerance_title: "Dinamik Tolerans Yığılma Analizi",
    t_tolerance_add: "YENİ PARÇA EKLE",
    t_tolerance_wc: "En Kötü Durum (WC)",
    t_tolerance_rss: "İstatistiksel (RSS)",
    t_beam_title: "Kiriş Sehim Analizi",
    t_beam_formula_sub: "Ortadan Tekil Yük, İki Ucu Sabit",
    t_beam_unit: "Milimetre (mm)",
    t_beam_f: "Kuvvet F (Newton)",
    t_beam_l: "Açıklık L (mm)",
    t_beam_e: "Elastisite Modülü E (GPa)",
    t_beam_e_steel: "Çelik (210 GPa)",
    t_beam_e_alum: "Alüminyum (70 GPa)",
    t_beam_e_titan: "Titanyum (110 GPa)",
    t_beam_i: "Atalet Momenti I (cm⁴)",
    t_mc_tab: "Monte Carlo",
    t_mc_title: "Monte Carlo Tolerans Yığılma Analizi",
    t_mc_setup: "SİMÜLASYON AYARLARI",
    t_mc_samples: "Numune Sayısı",
    t_mc_dist: "Dağılım",
    t_mc_uniform: "Uniform",
    t_mc_normal3: "Normal — ±3σ",
    t_mc_target: "Montaj Hedefi ± (mm)",
    t_mc_seed: "Tekrarlanabilirlik",
    t_mc_seed_fixed: "Sabit sonuç",
    t_mc_seed_random: "Rastgele",
    t_mc_help: "Monte Carlo, mevcut tolerans zincirindeki her parçadan rastgele sapmalar üretir. Uniform dağılımda parçanın tüm tolerans aralığı eşit olasılıklı; Normal ±3σ seçiminde tolerans sınırları yaklaşık ±3σ kabul edilir. Dağılım varsayımı gerçek proses verisiyle doğrulanmalıdır.",
    t_mc_components: "BİLEŞEN",
    t_mc_run: "SİMÜLASYONU ÇALIŞTIR",
    t_mc_distribution: "SONUÇ DAĞILIMI",
    t_mc_mean: "ORTALAMA",
    t_mc_sigma: "σ",
    t_mc_p95: "P95 ARALIĞI",
    t_mc_yield: "HEDEF İÇİN VERİM",
    btn_copy_report: "TEKNİK RAPORU KOPYALA",
    report2_copy: "RAPORU KOPYALA",
    report2_download: "TXT İNDİR",
    disclaimer_title: "Mühendislik Sorumluluk Reddi",
    disclaimer_desc: "Bu platformdaki tüm algoritmalar ve hesaplama araçları, ön tasarım (konsept) süreçlerini hızlandırmak amacıyla hazırlanmıştır. Nihai imalat ve üretim kararlarında ilgili uluslararası standartların (ISO, DIN vb.) ve makine mühendisliği emniyet faktörlerinin bizzat uygulanması kullanıcının sorumluluğundadır. Bu verilerin doğrudan tasarıma entegrasyonundan doğacak uyuşmazlıklarda geliştirici sorumlu tutulamaz.",
    footer_title: "Proje Lideri (Makine Tasarımı) · İstanbul, TR",
    btn_close: "Kapat"
  },
  en: {
    nav_title: "Project Leader · CNC System Architecture",
    nav_home: "Portfolio",
    nav_cases: "Cases",
    nav_decisions: "Decisions",
    nav_tools: "Calculators",
    nav_lab: "Engineering Lab",
    nav_architecture: "CNC Architecture",
    nav_blog: "Articles",
    nav_profile: "Profile",
    suite_tools: "Calculation Console",
    suite_lab: "Engineering Lab",
    suite_arch: "CNC System Architecture",
    cases_kicker: "ENGINEERING CASE STUDIES",
    cases_title: "ENGINEERING<br><span>CASE STUDIES</span>",
    cases_sub: "A technical case engine mapping real system development through problem → engineering decision → solution → validation → outcome.",
    cases_filter_all: "All Cases", cases_filter_rd: "R&D", cases_filter_arch: "Architecture", cases_filter_val: "Validation",
    decisions_kicker: "ENGINEERING DECISION LOG",
    decisions_title: "ENGINEERING<br><span>DECISIONS</span>",
    decisions_sub: "A decision log that examines engineering choices through alternatives, criteria, risks, and verification plans—not outcomes alone.",
    decisions_all: "ALL DECISIONS", decisions_arch: "ARCHITECTURE", decisions_motion: "MOTION", decisions_mfg: "MANUFACTURING",
    decisions_live: "DECISION FRAMEWORK",
    lab_kicker: "ENGINEERING LAB",
    lab_title: "ENGINEERING<br><span>LAB</span>",
    arch_kicker: "CNC SYSTEM ARCHITECTURE",
    arch_title: "CNC SYSTEM<br><span>ARCHITECTURE</span>",
    arch_node_kicker: "ARCHITECTURE NODE",
    report2_kicker: "TECHNICAL VALIDATION DOCUMENT",
    profile_kicker: "ENGINEERING PHILOSOPHY",
    profile_title: "HOW I<br><span>ENGINEER</span>",
    profile_lead: "I treat engineering not simply as producing the right part, but as defining the problem at system level, eliminating options against measurable criteria, validating assumptions, and proving the result in the field.",
    profile_stat_years: "YEARS EXPERIENCE", profile_stat_rd: "TÜBİTAK R&D PROJECTS", profile_stat_axis: "AXIS CNC PLATFORMS", profile_stat_msc: "ENGINEERING MANAGEMENT",
    profile_command_label: "TECHNICAL IDENTITY", profile_command_title: "System Architect + Technical Leader", profile_command_copy: "A professional profile combining mechanical design, CNC system architecture, R&D programs, and engineering team leadership within one decision framework.", profile_contact_btn: "Contact", profile_print_btn: "Print / PDF",
    profile_philosophy_label: "ENGINEERING PHILOSOPHY", profile_philosophy_title: "MY THINKING<br><span>FRAMEWORK</span>", profile_philosophy_sub: "An engineering loop built around system behavior, verifiable calculations, manufacturability, and field feedback instead of intuition alone.",
    profile_arch_label: "PROFESSIONAL ARC", profile_arch_title: "FIELD →<br><span>SYSTEM → LEADERSHIP</span>", profile_arch_sub: "A three-layer view of the professional transformation across field experience, system architecture, and leadership.",
    profile_arc1_title: "Learn in the Field", profile_arc1_copy: "Experience assembly, measurement, CNC operations, and production constraints directly to understand the real cost of design decisions.", profile_arc1_tag: "REALITY FIRST",
    profile_arc2_title: "Build the System", profile_arc2_copy: "Move from individual parts to machine architecture; think about axes, drives, structure, control, and manufacturing as one system.", profile_arc2_tag: "SYSTEM BEFORE DETAIL",
    profile_arc3_title: "Align the Team", profile_arc3_copy: "Make technical decisions visible and repeatable across teams through standards, validation, and shared objectives.", profile_arc3_tag: "CLARITY CREATES SPEED",
    profile_cv_label: "PRINTABLE RESUME", profile_cv_sub: "A clean, printable CV view derived from the web profile. Use “Print / PDF” in the browser to save as PDF.", profile_cv_role: "PROJECT LEADER (MECHANICAL DESIGN) · CNC SYSTEM ARCHITECTURE", profile_cv_summary_h: "SUMMARY", profile_cv_summary: "Project Leader combining 15+ years of mechanical design and R&D experience across 4- and 5-axis CNC systems, TÜBİTAK 1501 (3140118 & 3180059) project leadership, Utility Model registered (TR 2014 01271 Y) mechanism design, and engineering team coordination.", profile_cv_experience_h: "EXPERIENCE ARC", profile_cv_exp1: "Manufacturing and profile support; welding counter-blocks and Utility Model registered (TR 2014 01271 Y) single-head saw bead-cutting mechanism/die.", profile_cv_exp2: "R&D and CNC platform architecture; the company's first locally engineered 4-axis CNC platform (ZC 3010, TÜBİTAK 1501 — 3140118), ZC 3020, and ZC 4040.", profile_cv_exp3: "Project Leader (Mechanical Design); 13.5 m 5-axis CNC (ZC 3050, TÜBİTAK 1501 — 3180059), modular CNC product family, and design automation.", profile_cv_certs_h: "PROFESSIONAL TRAINING & REGISTRATION", profile_cv_cert1: "Utility Model Registered — Single-head cutting machine glazing-bead mechanism / die.", profile_cv_cert2: "ITU Project Management (PMP Methodology) Training Program (36 Hours).", profile_cv_cert3: "MSC Apex (FEA), GD&T (MMO), DFMEA & Advanced Kaizen, TRIZ, R&D Engineering Specialist Certificate, APQP Participation Certificate (Nov 2026), AS9100 Quality Management System Training (In Progress).", profile_cv_core_h: "CORE DOMAINS", profile_cv_education_h: "EDUCATION", profile_cv_edu1: "Engineering Management — Marmara University", profile_cv_edu2: "Mechanical Engineering — Aksaray University", profile_cv_focus_h: "FOCUS", profile_cv_focus: "System leadership carrying CNC platforms from concept to prototype, validation, and field acceptance.",

    nav_contact: "Contact",
    m_lang_label: "Language / Dil",
    hero_badge: "TECHNICAL LEADER IN CNC SYSTEMS DEVELOPMENT",
    hero_title: "CNC Platforms<br>R&D and Team Leadership",
    hero_desc: "A technical leader combining 15+ years of shop-floor, design, and R&D experience to develop 4- and 5-axis CNC systems, lead TÜBİTAK programs, and guide engineering teams from concept to commercial machine platforms.",
    proof_1: "CNC Systems Development",
    proof_2: "TÜBİTAK R&D Leadership",
    proof_3: "4 & 5-Axis Platforms",
    proof_4: "Technical Team Leadership",
    btn_tools: "Calculation Tools",
    btn_blog: "Knowledge Base",
    positioning_kicker: "Positioning",
    positioning_title: "Technical leadership that carries CNC platforms from idea to factory floor",
    positioning_copy: "Mustafa Üner's expertise extends beyond individual mechanical design: it is built on machine architecture, axis kinematics, production validation, TÜBİTAK R&D management, and system leadership that aligns engineering teams around a shared technical target.",
    positioning_item_1_title: "CNC Systems Development",
    positioning_item_1_desc: "Developing 4- and 5-axis profile machining centers across concept, design, prototype, and field commissioning stages.",
    positioning_item_2_title: "R&D Program Leadership",
    positioning_item_2_desc: "Managing the technical problem, solution architecture, commercialization value, and team coordination in TÜBİTAK 1501 programs.",
    positioning_item_3_title: "Engineering Team Leadership",
    positioning_item_3_desc: "Aligning design, production, automation, and commissioning teams around shared standards and decision systems.",
    journey_label: "Technical Leadership Track",
    journey_title: "FROM SHOP FLOOR<br><span>TO SYSTEM LEADERSHIP</span>",
    journey_sub: "A 15+ year transformation from workshop experience to CNC platform architecture, engineering management, and R&D team leadership.",
    portfolio_label: "CNC Platform Evidence",
    portfolio_title: "DEVELOPED<br><span>SYSTEMS</span>",
    portfolio_sub: "Commercialized CNC and manufacturing technology platforms shaped across design, validation, prototyping, production, and commissioning since 2013.",
    tubitak_sec_label: "Commercialized R&D Leadership",
    tubitak_sec_title: "TÜBİTAK R&D<br><span>SYSTEM CASES</span>",
    tubitak_sec_sub: "R&D programs managed as Project Leader, transforming technical uncertainty into CNC product families, standard design guides, and market-proven machine platforms.",
    blog_sec_label: "Technical Leadership Notes",
    blog_sec_title: "ENGINEERING<br><span>KNOWLEDGE BASE</span>",
    blog_sec_sub: "Technical writing on design decisions, computational engineering, field experience, and manufacturing technology leadership.",
    blog_sidebar_title: "ARTICLES",
    tools_sec_label: "Engineering Validation Tools",
     lab_sub: "A focused engineering toolbox for CNC system development, mechanical design, and tolerance validation.",
     arch_sub: "An interactive system map that examines a CNC platform as a coordinated stack of kinematics, drives, control, mechanics, and feedback.",
     arch_live: "SYSTEM MAP / INTERACTIVE",
     arch_note: "This is not a product drawing; it is a system-level thinking model showing how a CNC platform can be decomposed when making engineering decisions.",
     arch_stack_title: "SYSTEM CHAIN",
     arch_cta_label: "SYSTEM ARCHITECTURE",
     arch_cta_title: "CNC ARCHITECTURE / INTERACTIVE SYSTEM MAP",
     lab_cnc_title: "CNC & Motion Systems",
     lab_cnc_desc: "Rapid preliminary checks for cutting parameters, motor torque, and ball-screw drive behavior.",
     lab_mech_title: "Mechanical Systems",
     lab_mech_desc: "Core mechanical checks covering actuator force, gear geometry, and structural deflection.",
     lab_val_title: "Tolerance & Validation",
     lab_val_desc: "Make assembly tolerance risk visible using Worst Case and RSS stack-up methods.",
     lab_console_label: "LIVE TOOLBOX",
     lab_console_title: "ENGINEERING VALIDATION CONSOLE",
    tools_sec_title: "TECHNICAL<br><span>VALIDATION PANEL</span>",
    tools_sec_sub: "Calculation and preliminary validation interfaces based on ISO and DIN standards, built to accelerate decisions in CNC system design.",
    t_vc_tab: "Cutting Speed",
    t_piston_tab: "Piston Force",
    t_helis_tab: "Helical Gear",
    t_tork_tab: "Motor Torque",
    t_vidali_tab: "Ball Screw",
    t_tolerance_tab: "Tolerance Analysis",
    t_timingbelt_tab: "Timing Belt",
    t_timingbelt_title: "Timing Belt & Pulley Analysis",
    t_timingbelt_ratio_kicker: "TWO-PULLEY SYSTEM / TRANSMISSION",
    t_timingbelt_ratio_title: "Driver → Driven",
    t_timingbelt_rpm: "Driver Speed n₁ (rpm)",
    t_timingbelt_pitch: "Belt Pitch t (mm)",
    t_timingbelt_z1: "Driver Pulley Teeth Z₁",
    t_timingbelt_z2: "Driven Pulley Teeth Z₂",
    t_timingbelt_ratio: "Transmission Ratio",
    t_timingbelt_n2: "Driven Speed",
    t_timingbelt_travel: "Z₁ Travel / min",
    t_timingbelt_turn_path: "Z₁ Travel / rev",
    t_timingbelt_driver: "Driver pulley",
    t_timingbelt_driven: "Driven pulley",
    t_timingbelt_pitch_result: "Pitch circle Ødₚ₁",
    t_timingbelt_pitch_result2: "Pitch circle Ødₚ₂",
    t_timingbelt_out_d1_short: "Outside Ødₐ₁",
    t_timingbelt_out_d2_short: "Outside Ødₐ₂",
    t_timingbelt_out_d1: "Z₁ Outside Ødₐ₁",
    t_timingbelt_out_d2: "Z₂ Outside Ødₐ₂",
    t_timingbelt_length_kicker: "OPEN BELT / CENTER DISTANCE",
    t_timingbelt_length_title: "Approx. Belt Pitch Length",
    t_timingbelt_c: "Center Distance C (mm)",
    t_timingbelt_note: "Diameter Basis",
    t_timingbelt_pitch_dia: "Pitch circle diameter Ødₚ",
    t_timingbelt_length: "~ Belt Pitch Length Lₚ",
    t_timingbelt_note_text: "The belt-length calculation uses pitch-circle diameters. Actual pulley outside diameter depends on the tooth profile such as AT or HTD and should be checked separately.",
    t_beam_tab: "Deflection Analysis",
    t_vc_title: "Cutting Speed Analysis — Vc",
    t_unit_label: "Unit: m/min",
    t_vc_unit: "Meters / Minute",
    t_vc_input_d: "Machining Diameter D (mm)",
    t_vc_input_n: "Speed n (rpm)",
    t_piston_title: "Piston Force Analysis — ISO 6431",
    t_piston_bore: "Piston Bore Diameter (mm)",
    t_piston_rod: "Piston Rod Diameter (mm)",
    t_piston_pressure: "Working Pressure (Bar)",
    t_piston_unit: "Output Unit",
    t_piston_unit_kg: "Kilogram-force (kgf)",
    t_piston_push: "Push Force",
    t_piston_pull: "Pull Force",
    t_helis_title: "Helical Gear Analysis",
    t_helis_m: "Module m",
    t_helis_z: "Number of Teeth z",
    t_helis_d: "Pitch Circle Dia.",
    t_helis_da: "Outer Dia. da",
    t_helis_c: "Center Distance",
    t_tork_title: "Motor Torque Calculation",
    t_unit_label_nm: "Unit: Nm",
    t_tork_unit: "Newton · Meter",
    t_tork_power: "Motor Power P (Watt)",
    t_tork_rpm: "Speed n (rpm)",
    t_vidali_title: "Ball Screw Drive Analysis",
    t_vidali_power: "Motor Power P (W)",
    t_vidali_rpm: "Speed n (rpm)",
    t_vidali_lead: "Lead h (mm/rev)",
    t_vidali_tork_out: "Torque",
    t_vidali_force_out: "Thrust Force",
    t_vidali_speed_out: "Speed",
    t_tolerance_title: "Dynamic Tolerance Stack-up Analysis",
    t_tolerance_add: "ADD NEW PART",
    t_tolerance_wc: "Worst Case (WC)",
    t_tolerance_rss: "Statistical (RSS)",
    t_beam_title: "Beam Deflection Analysis",
    t_beam_formula_sub: "Central Point Load, Fixed at Both Ends",
    t_beam_unit: "Millimeter (mm)",
    t_beam_f: "Force F (Newton)",
    t_beam_l: "Span L (mm)",
    t_beam_e: "Modulus of Elasticity E (GPa)",
    t_beam_e_steel: "Steel (210 GPa)",
    t_beam_e_alum: "Aluminum (70 GPa)",
    t_beam_e_titan: "Titanium (110 GPa)",
    t_beam_i: "Moment of Inertia I (cm⁴)",
    btn_copy_report: "COPY TECHNICAL REPORT",
    report2_copy: "COPY REPORT",
    report2_download: "DOWNLOAD TXT",
    disclaimer_title: "Engineering Disclaimer",
    disclaimer_desc: "All algorithms and calculation tools on this platform have been prepared to accelerate preliminary design (concept) processes. Implementing international standards (ISO, DIN, etc.) and engineering safety factors during final manufacturing design is the sole responsibility of the user. The developer cannot be held responsible for discrepancies arising from direct integration of these figures.",
    footer_title: "Project Leader (Mechanical Design) · Istanbul, TR",
    btn_close: "Close"
  }
};

let currentLanguage = "tr";

// ─── STREAMING_CHUNK:Setting up dynamic translated datasets... ───
// Dynamic Multilingual Journey Data
const journeyData = {
  tr: [
    { year: "2009", heading: "MÜHENDİSLİK MEZUNİYETİ", desc: "Aksaray Üniversitesi Makine Mühendisliği lisans mezuniyetiyle (2004–2009) analitik düşünce, mekanik sistem davranışı ve üretilebilir tasarım temelinin kurulması.", tag: "B.Sc. Mezuniyet" },
    { year: "2011", heading: "SAHA VE ÜRETİM OKULU", desc: "Ocak 2011'de Kaban Makina'da iş başlangıcı; imalat sahasında mekanik montaj, hassas ölçüm, CNC operasyonları ve gerçek üretim kısıtlarının doğrudan öğrenilmesi.", tag: "İmalat & Profil Destek" },
    { year: "2012", heading: "PROSES AR-GE & FAYDALI MODEL", desc: "Tek kafa kesim makinesinde kasa/kanat kesen testereyi çıta profili kesecek hale getiren Faydalı Model Tescilli (TR 2014 01271 Y) mekanizma/kalıp ve özel kaynak destek kalıplarının geliştirilmesi.", tag: "TR 2014 01271 Y" },
    { year: "2013", heading: "CNC PLATFORM MİMARİSİ", desc: "Kurumun ilk yerli tasarım 4-eksenli alüminyum profil işleme merkezi ZC 3010 (TÜBİTAK 1501 — 3140118) ile CNC sistem mimarisi, eksen yapısı ve ürün standardının kurulması.", tag: "TÜBİTAK 3140118" },
    { year: "2018", heading: "PROJE LİDERİ & 5-EKSEN AR-GE", desc: "13,5 m stroklu 5-eksenli ZC 3050 (TÜBİTAK 1501 — 3180059) proje yürütücülüğü ve modüler CNC ailesiyle Proje Lideri (Makine Tasarımı) sorumluluk dönemine geçiş; Marmara Üni. Mühendislik Yönetimi M.Sc. (2018–2019).", tag: "TÜBİTAK 3180059 · M.Sc.", highlight: true },
    { year: "GÜNÜMÜZ", heading: "PROJE LİDERİ (MAKİNE TASARIMI)", desc: "Kaban Makina bünyesinde çok eksenli CNC profil işleme merkezleri, robotik otomasyon hatları ve tasarım otomasyonu araçlarını tasarımdan saha kabulüne taşıyan ekip koordinasyonu.", tag: "Proje Lideri", highlight: true, active: true }
  ],
  en: [
    { year: "2009", heading: "ENGINEERING GRADUATION", desc: "B.Sc. in Mechanical Engineering from Aksaray University (2004–2009), establishing analytical rigor, mechanical system behavior, and design-for-manufacturing foundations.", tag: "B.Sc. Graduation" },
    { year: "2011", heading: "SHOP-FLOOR SCHOOL", desc: "Started at Kaban Makina in January 2011; direct experience in mechanical assembly, precision measurement, CNC operations, and real production constraints.", tag: "Mfg. & Profile Support" },
    { year: "2012", heading: "PROCESS R&D & UTILITY MODEL", desc: "Developed the Utility Model registered (TR 2014 01271 Y) mechanism/die enabling a single-head frame/sash saw to cut glazing-bead profiles, alongside specialized welding counter-blocks.", tag: "TR 2014 01271 Y" },
    { year: "2013", heading: "CNC PLATFORM ARCHITECTURE", desc: "Defined CNC system architecture, axis layout, and product standards through ZC 3010, the company's first locally engineered 4-axis aluminum profile machining center (TÜBİTAK 1501 — 3140118).", tag: "TÜBİTAK 3140118" },
    { year: "2018", heading: "PROJECT LEADER & 5-AXIS R&D", desc: "Official Project Leader for the 13.5 m 5-axis ZC 3050 (TÜBİTAK 1501 — 3180059) and modular CNC family, combined with M.Sc. in Engineering Management at Marmara University (2018–2019).", tag: "TÜBİTAK 3180059 · M.Sc.", highlight: true },
    { year: "CURRENT", heading: "PROJECT LEADER (MECHANICAL DESIGN)", desc: "Cross-functional technical coordination carrying multi-axis CNC profile machining centers, robotic automation lines, and design-automation workflows from design to field acceptance at Kaban Makina.", tag: "Project Leader", highlight: true, active: true }
  ]
};

// Dynamic Multilingual Portfolio Projects
const portfolioData = {
  tr: [
    { id: "P_uIFpvk1SM", num: "01", title: "ZC 3010", desc: "Kurumun ilk yerli tasarım alüminyum CNC platformunun sistem mimarisi" },
    { id: "O4QWRVjYops", num: "02", title: "ZC 3020", desc: "Hassas seri üretim için ölçeklenen CNC ürün platformu" },
    { id: "2rBsAK_WqiY", num: "03", title: "ZC 3050", desc: "13.5m stroklu 5 eksenli TÜBİTAK 1501 (3180059) Ar-Ge platformu", start: 13 },
    { id: "jspCnwaKgOM", num: "04", title: "ZF 3010", desc: "Yüksek hızlı profil frezeleme için üretim odaklı sistem" },
    { id: "B8S7bgEGUkw", num: "05", title: "ZE 3010", desc: "Robotik kesim merkezi ve otomasyon hattı çözümü" },
    { id: "5RSI86l4cfw", num: "06", title: "ZC 3062-64", desc: "Modüler çok eksenli CNC üretim ailesi", badge: "Amiral Gemi", start: 5 },
    { id: "7VxKh9M_qys", num: "07", title: "ZC 4040", desc: "Endüstriyel profil işleme için 4 eksenli CNC sistem" },
    { id: "2rBsAK_WqiY", num: "08", title: "ZC 3052-54", desc: "5 eksenli performans CNC ürün serisi", badge: "Amiral Gemi" },
    { id: "WUrf8N120SU", num: "09", title: "AC 20XX SERİSİ", desc: "Alüminyum kesiminde yüksek performanslı ürün ailesi", badge: "Yeni Seri", featured: true, start: 18 }
  ],
  en: [
    { id: "P_uIFpvk1SM", num: "01", title: "ZC 3010", desc: "System architecture for the company's first locally engineered aluminum CNC platform" },
    { id: "O4QWRVjYops", num: "02", title: "ZC 3020", desc: "CNC product platform scaled for precision serial production" },
    { id: "2rBsAK_WqiY", num: "03", title: "ZC 3050", desc: "5-axis TÜBİTAK 1501 (3180059) R&D platform with 13.5m stroke", start: 13 },
    { id: "jspCnwaKgOM", num: "04", title: "ZF 3010", desc: "Production-focused system for high-speed profile milling" },
    { id: "B8S7bgEGUkw", num: "05", title: "ZE 3010", desc: "Robotic cutting center and automation-line solution" },
    { id: "5RSI86l4cfw", num: "06", title: "ZC 3062-64", desc: "Modular multi-axis CNC production family", badge: "Flagship", start: 5 },
    { id: "7VxKh9M_qys", num: "07", title: "ZC 4040", desc: "4-axis CNC system for industrial profile machining" },
    { id: "2rBsAK_WqiY", num: "08", title: "ZC 3052-54", desc: "High-performance 5-axis CNC product series", badge: "Flagship" },
    { id: "WUrf8N120SU", num: "09", title: "AC 20XX SERIES", desc: "High-performance product family for aluminum cutting", badge: "New Release", featured: true, start: 18 }
  ]
};

// Dynamic Multilingual TÜBİTAK Case Studies
const tubitakData = {
  tr: {
    badge_program: "Program: 1501",
    badge_leader: "Resmi Proje Yürütücüsü",
    badge_status: "Tamamlandı",
    case1_code: "Proje No: 3180059 · 07/2018–02/2020",
    case1_title: "ZC 3050 – 5 Eksenli Alüminyum Profil İşleme Merkezi",
    case1_prob_title: "Sistem Problemi",
    case1_prob: "Geleneksel 4 eksenli sistemlerin profil uçlarında ve açılı yüzeylerde ihtiyaç duyulan karmaşık operasyonları tek bağlamada yapamaması, üretim hattında duraksamalara ve firelere yol açmaktaydı.",
    case1_sol_title: "Liderlik Edilen Çözüm",
    case1_sol: "Entegre dairesel testere modülüne ve çift istasyonlu dinamik çalışma alanına sahip 5 eksenli CNC platform mimarisi oluşturuldu. 764.155 TL (2018 dönemi) bütçeli proje kapsamında eksen kinematiği, spindle davranışı ve servo mekanik salınımları sanal analizlerle doğrulanarak ekipler arası tasarım kararları netleştirildi.",
    case1_res_title: "Ticarileşen Katkı",
    case1_res: "TÜBİTAK 1501 (3180059) kapsamında başarıyla tamamlanan proje, kurumun ilk 5 eksenli CNC makinesinin yerli tasarım olarak geliştirilmesinin ötesinde yeni nesil CNC ürün ailesi için teknik liderlik modeli ve pazara açılan bir platform oluşturdu.",
    case2_code: "Proje No: 3140118 · 06/2014–03/2015",
    case2_title: "ZC 3010 – 4 Eksenli Alüminyum İşleme Merkezi",
    case2_prob_title: "Kurumsal Sistem Problemi",
    case2_prob: "Kurumun daha önce CNC geliştirme tecrübesinin olmaması; kaynaklı gövdelerin gerilim giderme süreçleri, doğrusal kızak hassasiyetleri ve eksen tork optimizasyonu gibi konularda kurumsal bilgi birikiminin eksikliği.",
    case2_sol_title: "Liderlik Edilen Çözüm",
    case2_sol: "Tüm gövde sonlu elemanlar yöntemiyle (FEA) statik ve dinamik burulma analizlerine tabi tutuldu. Kaynaklı gövde gerilim giderme standartları ve optimize edilmiş profil tasarımları kullanılarak stabil bir kinematik altyapı oluşturuldu.",
    case2_res_title: "Standartlaşan Katkı",
    case2_res: "TÜBİTAK 1501 (3140118) kapsamında Proje ve Maliyet Erişim Yetkilisi olarak başarıyla tamamlanan proje, kurumun ilk yerli tasarım 4-eksenli CNC makinesini ticarileştirmenin yanında sonraki tüm CNC platformları için tasarım standardı ve kalite protokolünün temelini attı."
  },
  en: {
    badge_program: "Program: 1501",
    badge_leader: "Official Project Leader",
    badge_status: "Completed",
    case1_code: "Project No: 3180059 · 07/2018–02/2020",
    case1_title: "ZC 3050 – 5-Axis Aluminum Profile Machining Center",
    case1_prob_title: "System Problem",
    case1_prob: "Traditional 4-axis systems could not process complex multi-angle operations and profile-end cuts in a single setup, which caused bottlenecks and scrap parts in dynamic production lines.",
    case1_sol_title: "Led Solution",
    case1_sol: "Created a 5-axis CNC platform architecture equipped with an integrated circular saw module and dynamic double-station layout. Within the 764,155 TL (2018 period) R&D project, axis kinematics, spindle behavior, and servo vibration profiles were verified through virtual analyses to align cross-functional design decisions.",
    case1_res_title: "Commercialized Contribution",
    case1_res: "Completed under TÜBİTAK 1501 (3180059), this program developed the company's first locally engineered 5-axis CNC machine and established a technical leadership model and platform for the next CNC product family.",
    case2_code: "Project No: 3140118 · 06/2014–03/2015",
    case2_title: "ZC 3010 – 4-Axis Aluminum Machining Center",
    case2_prob_title: "Institutional System Problem",
    case2_prob: "No prior institutional CNC development history; lack of corporate know-how regarding welded frame stress relieving, linear rail parallelism alignments, and axis torque calculations.",
    case2_sol_title: "Led Solution",
    case2_sol: "Subjected the entire machine bed to static and dynamic torsional finite element analysis (FEA). Developed standard welded-frame stress-relieving parameters and optimized profile structural designs to achieve a rigid kinematic foundation.",
    case2_res_title: "Standardized Contribution",
    case2_res: "Completed under TÜBİTAK 1501 (3140118) as Project Leader (Project & Cost Access Authority), this project commercialized the company's first locally engineered 4-axis CNC machine and laid the foundation for standardized design guides and quality protocols."
  }
};

const caseStudyData = {
  tr: [
    {
      id:'zc3050', category:['r_and_d','architecture','validation'], num:'01', year:'TÜBİTAK 1501 · 3180059',
      title:'ZC 3050 – 5 Eksenli Alüminyum Profil İşleme Merkezi',
      summary:'Tek bağlamada daha karmaşık profil uçları ve açılı yüzey operasyonlarını mümkün kılmak için 5 eksenli platform mimarisi geliştirildi.',
      chips:['5 AXIS','KINEMATICS','SPINDLE','SERVO','R&D'],
      metrics:[['5 AXIS','Eksen mimarisi'],['3180059','TÜBİTAK 1501'],['13.5 m','Strok / portföy tanımı']],
      steps:[
        ['01','PROBLEM','Geleneksel 4 eksenli sistemlerin profil uçlarında ve açılı yüzeylerde ihtiyaç duyulan karmaşık operasyonları tek bağlamada yapamaması, üretim hattında duraksamalara ve firelere yol açmaktaydı.'],
        ['02','MÜHENDİSLİK KARARI','5 eksenli CNC platform mimarisi, entegre dairesel testere modülü ve çift istasyonlu dinamik çalışma alanı etrafında kurgulandı.'],
        ['03','ÇÖZÜM','Eksen kinematiği, spindle davranışı ve servo mekanik salınımlar dikkate alınarak sistem mimarisi oluşturuldu; sanal analizlerle tasarım kararları netleştirildi.'],
        ['04','SONUÇ','TÜBİTAK 1501 (3180059) kapsamında başarıyla tamamlanan proje, kurumun ilk yerli tasarım 5 eksenli CNC makinesinin geliştirilmesine ve yeni nesil CNC ürün ailesi için bir platform oluşturulmasına katkı verdi.']
      ],
      source:'tubitak'
    },
    {
      id:'zc3010', category:['r_and_d','architecture','validation'], num:'02', year:'TÜBİTAK 1501 · 3140118',
      title:'ZC 3010 – 4 Eksenli Alüminyum İşleme Merkezi',
      summary:'Kurumun ilk yerli tasarım CNC geliştirme sürecinde gövde, kızak hassasiyeti ve eksen torku gibi temel mühendislik disiplinleri sistemleştirildi.',
      chips:['4 AXIS','FEA','STRUCTURE','LINEAR GUIDES','TORQUE'],
      metrics:[['4 AXIS','Eksen mimarisi'],['3140118','TÜBİTAK 1501'],['STANDARD','Kurumsal çıktı']],
      steps:[
        ['01','PROBLEM','Daha önce CNC geliştirme tecrübesinin olmaması; kaynaklı gövdelerin gerilim giderme süreçleri, doğrusal kızak hassasiyetleri ve eksen tork optimizasyonu gibi konularda kurumsal bilgi birikiminin eksikliği.'],
        ['02','MÜHENDİSLİK KARARI','Makine gövdesi ve kinematik altyapı, ölçülebilir yapısal davranış ve standart tasarım parametreleri üzerinden ele alındı.'],
        ['03','ÇÖZÜM','Tüm gövde FEA ile statik ve dinamik burulma testlerine tabi tutuldu; kaynaklı gövde gerilim giderme standartları ve optimize profil tasarımları uygulandı.'],
        ['04','SONUÇ','Kurumun ilk yerli tasarım 4-eksenli CNC makinesinin ticarileşmesinin yanında sonraki CNC platformları için tasarım standardı, kalite protokolü ve ortak teknik dilin temelini attı.']
      ],
      source:'tubitak'
    },
    {
      id:'platform-standard', category:['architecture'], num:'03', year:'2013 →',
      title:'CNC Platform Mimarisi – Ürün Ailesine Geçiş',
      summary:'ZC 3010 ile başlayan sistem mimarisi yaklaşımı; eksen yapısı, ürün standardı ve sonraki CNC platformlarına taşınan ortak mühendislik dili ekseninde konumlandı.',
      chips:['SYSTEM ARCHITECTURE','AXIS LAYOUT','PRODUCT STANDARD','PLATFORM'],
      metrics:[['2013','Başlangıç noktası'],['MULTI-AXIS','Portföy odağı'],['PLATFORM','Mimari yaklaşım']],
      steps:[
        ['01','PROBLEM','Tek bir makineyi tasarlamakla kalmayıp, sonraki CNC ürünlerinde tekrar kullanılabilecek bir sistem yaklaşımına ihtiyaç vardı.'],
        ['02','MÜHENDİSLİK KARARI','Mekanik tasarım; eksen yapısı, sistem mimarisi ve ürün standardı ile birlikte ele alındı.'],
        ['03','ÇÖZÜM','Sistem mimarisi bakışı, sonraki çok eksenli CNC platformları ve robotik otomasyon çalışmalarına taşındı.'],
        ['04','SONUÇ','Portföy, tekil makine çözümlerinden ürün ailesi ve sistem standardizasyonu perspektifine doğru genişledi.']
      ],
      source:'portfolio'
    }
  ],
  en: [
    {
      id:'zc3050', category:['r_and_d','architecture','validation'], num:'01', year:'TÜBİTAK 1501 · 3180059',
      title:'ZC 3050 – 5-Axis Aluminum Profile Machining Center',
      summary:'A 5-axis platform architecture was developed to enable complex profile-end and angled-surface operations in a single setup.',
      chips:['5 AXIS','KINEMATICS','SPINDLE','SERVO','R&D'],
      metrics:[['5 AXIS','Axis architecture'],['3180059','TÜBİTAK 1501'],['13.5 m','Portfolio stroke'],],
      steps:[
        ['01','PROBLEM','Traditional 4-axis systems could not process complex multi-angle operations and profile-end cuts in a single setup, creating bottlenecks and scrap.'],
        ['02','ENGINEERING DECISION','A 5-axis CNC platform was structured around an integrated circular saw module and dynamic double-station layout.'],
        ['03','SOLUTION','System architecture considered axis kinematics, spindle behavior and servo mechanical vibration profiles, with virtual analysis used to align design decisions.'],
        ['04','OUTCOME','The TÜBİTAK 1501 (3180059) project was successfully completed and developed the company\'s first locally engineered 5-axis CNC machine, establishing a platform for the next product family.']
      ],
      source:'tubitak'
    },
    {
      id:'zc3010', category:['r_and_d','architecture','validation'], num:'02', year:'TÜBİTAK 1501 · 3140118',
      title:'ZC 3010 – 4-Axis Aluminum Machining Center',
      summary:'Core engineering disciplines around frame behavior, rail precision and axis torque were systematized for the company\'s first locally engineered CNC development.',
      chips:['4 AXIS','FEA','STRUCTURE','LINEAR GUIDES','TORQUE'],
      metrics:[['4 AXIS','Axis architecture'],['3140118','TÜBİTAK 1501'],['STANDARD','Organizational output']],
      steps:[
        ['01','PROBLEM','There was no prior institutional CNC development history and limited know-how around welded-frame stress relieving, linear-rail precision and axis torque optimization.'],
        ['02','ENGINEERING DECISION','Machine structure and kinematic foundations were addressed through measurable structural behavior and standardized design parameters.'],
        ['03','SOLUTION','The machine bed was subjected to static and dynamic torsional FEA; welded-frame stress-relieving standards and optimized profile designs were applied.'],
        ['04','OUTCOME','Beyond commercializing the company\'s first locally engineered 4-axis CNC machine, the project established a foundation for design standards, quality protocols and a shared technical language.']
      ],
      source:'tubitak'
    },
    {
      id:'platform-standard', category:['architecture'], num:'03', year:'2013 →',
      title:'CNC Platform Architecture – From Machine to Product Family',
      summary:'The system-architecture approach that started with ZC 3010 expanded toward reusable axis structures, product standards and a shared engineering language.',
      chips:['SYSTEM ARCHITECTURE','AXIS LAYOUT','PRODUCT STANDARD','PLATFORM'],
      metrics:[['2013','Starting point'],['MULTI-AXIS','Portfolio focus'],['PLATFORM','Architecture view']],
      steps:[
        ['01','PROBLEM','The objective needed to move beyond one-off machine design toward a reusable system approach for subsequent CNC products.'],
        ['02','ENGINEERING DECISION','Mechanical design was handled together with axis layout, system architecture and product standards.'],
        ['03','SOLUTION','The system-architecture perspective was carried into subsequent multi-axis CNC platforms and robotic automation work.'],
        ['04','OUTCOME','The portfolio expanded from individual machine solutions toward product-family and system-standardization thinking.']
      ],
      source:'portfolio'
    }
  ]
};

const articles = {
  tr: [
    {
      id: "art-gdt",
      date: "28 NİSAN 2026",
      tags: ["GD&T", "İMALAT", "METROLOJİ"],
      title: "Geometrik Boyutlandırma ve Toleranslandırma (GD&T): İmalatın Kusursuz Dili",
      readTime: "15 Dk",
      content: `
        <h2>Klasik Ölçülendirme (±) Neden Yetmez?</h2>
        <p>Teknik resim kağıdında mükemmel düzlükte çizilmiş bir silindirik mil düşünün. Çapına <strong>10.00 ±0.05 mm</strong> tolerans verdiniz. İmalattan gelen parçayı kumpas veya mikrometre ile on farklı yerinden ölçtünüz ve hepsinde 10.02 mm okudunuz. Parça teknik resme "boyutsal" olarak tam uygundur. Peki, bu mili 10.10 mm'lik hassas bir deliğe sokmaya çalıştığınızda neden sıkışır?</p>
  
        <p>Çünkü kumpas sadece karşılıklı iki nokta arasındaki mesafeyi (boyutu) ölçer; parçanın eğriliğini (formunu) ölçemez. Parçanız bir "muz" gibi eğilmiş olabilir! S.B. Parker'ın 1938'de tespit ettiği temel sorun da tam olarak buydu. İmalat teknolojileri geliştikçe sadece boyut vermek yetersiz kaldı; <strong>şekil, yönelim, konum ve yalpalama</strong> unsurlarını da evrensel bir dille kısıtlamak gerekti. İşte <strong>GD&T (Geometric Dimensioning and Tolerancing)</strong> bu ihtiyacın bir sonucudur.</p>
  
        <div class="tech-diagram-wrap">
          <svg width="400" height="160" viewBox="0 0 400 160" fill="none">
            <ellipse cx="40" cy="75" rx="8" ry="15" fill="var(--ink-2)" stroke="var(--mist)" stroke-width="2"/>
            <path d="M 40 60 Q 200 -20 360 60 A 8 15 0 0 1 360 90 Q 200 10 40 90 A 8 15 0 0 0 40 60" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="2"/>
            <line x1="200" y1="20" x2="200" y2="50" stroke="var(--danger)" stroke-width="2"/>
            <polygon points="200,20 196,26 204,26" fill="var(--danger)"/>
            <polygon points="200,50 196,44 204,44" fill="var(--danger)"/>
            <text x="212" y="39" fill="var(--danger)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12" font-weight="bold">Çap (⌀): 10.02</text>
            <text x="10" y="125" fill="var(--white)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11">Kumpas her yerde 10.02 mm okur (boyut doğrudur),</text>
            <text x="10" y="145" fill="var(--danger)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11">ancak parça eğik (muz formunda) olduğu için montaj YAPILAMAZ!</text>
          </svg>
        </div>
  
        <h2>Tolerans Çerçevesi (Feature Control Frame)</h2>
        <p>Tüm geometrik kısıtlamalar, teknik resimde "Tolerans Çerçevesi" adı verilen kutucuklarla ifade edilir. Bu çerçeve üç temel soruyu cevaplar: <em>Neyi kısıtlıyorsun? Ne kadar tolerans veriyorsun? Nereye göre referans alıyorsun?</em></p>
  
        <div class="tech-diagram-wrap">
          <svg width="400" height="130" viewBox="0 0 400 130">
            <rect x="50" y="45" width="300" height="40" fill="var(--ink-4)" stroke="var(--amber)" stroke-width="2"/>
            <line x1="100" y1="45" x2="100" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <line x1="220" y1="45" x2="220" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <line x1="260" y1="45" x2="260" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <line x1="300" y1="45" x2="300" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <circle cx="75" cy="65" r="10" fill="none" stroke="var(--white)" stroke-width="2"/>
            <line x1="60" y1="65" x2="90" y2="65" stroke="var(--white)" stroke-width="2"/>
            <line x1="75" y1="50" x2="75" y2="80" stroke="var(--white)" stroke-width="2"/>
            <text x="115" y="72" fill="var(--white)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18">⌀ 0.1</text>
            <circle cx="195" cy="65" r="9" fill="none" stroke="var(--mist)" stroke-width="1.5"/>
            <text x="190" y="69" fill="var(--mist)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12">M</text>
            <text x="233" y="72" fill="var(--amber)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18" font-weight="bold">A</text>
            <text x="273" y="72" fill="var(--amber)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18" font-weight="bold">B</text>
            <text x="319" y="72" fill="var(--amber)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18" font-weight="bold">C</text>
            <path d="M 75 45 L 75 25 L 10 25" stroke="var(--mist)" stroke-width="1" fill="none"/>
            <text x="10" y="20" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">1. KARAKTERİSTİK (Konum)</text>
            <path d="M 160 85 L 160 105 L 10 105" stroke="var(--mist)" stroke-width="1" fill="none"/>
            <text x="10" y="120" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">2. TOLERANS BÖLGESİ (Çap 0.1, MMC ile)</text>
            <path d="M 285 45 L 285 25 L 390 25" stroke="var(--mist)" stroke-width="1" fill="none"/>
            <text x="390" y="20" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="end">3. DATUM REFERANSLARI</text>
          </svg>
        </div>
  
        <h2>Datum Sistemi: Uzayda Kilitlenmek (3-2-1 Kuralı)</h2>
        <p>Uzayda serbest halde duran bir parçanın 6 serbestlik derecesi (3 öteleme, 3 dönme) vardır. Montaj sırasında bir parçayı doğru yere konumlandırmak için bu hareketleri kısıtlamamız gerekir. Buna <strong>3-2-1 Datum Prensibi</strong> denir:</p>
        <ul>
          <li><strong>Birincil Datum (A):</strong> Parçanın oturduğu ana yüzeydir. 3 noktadan temas eder, 3 serbestlik derecesini (1 öteleme, 2 dönme) kilitler.</li>
          <li><strong>İkincil Datum (B):</strong> Parçanın dayandığı ikinci yüzeydir. 2 noktadan temas eder, 2 serbestlik derecesini daha kilitler.</li>
          <li><strong>Üçüncül Datum (C):</strong> Parçayı tamamen sabitleyen son noktadır. Kalan son öteleme hareketini kilitler.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="200" viewBox="0 0 400 200" fill="none">
            <rect x="120" y="60" width="160" height="100" rx="3" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="2"/>
            <rect x="50" y="160" width="300" height="20" rx="2" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1.5"/>
            <circle cx="200" cy="80" r="12" fill="none" stroke="var(--white)" stroke-width="2"/>
            <text x="193" y="84" fill="var(--white)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">A</text>
            <rect x="115" y="60" width="5" height="100" fill="var(--amber)" opacity="0.6"/>
            <text x="90" y="84" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">DATUM A</text>
            <rect x="120" y="55" width="160" height="5" fill="var(--amber)" opacity="0.4"/>
            <text x="280" y="63" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">DATUM B</text>
            <rect x="320" y="60" width="5" height="100" fill="var(--amber)" opacity="0.4"/>
            <text x="330" y="115" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">DATUM C</text>
            <text x="130" y="195" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">3-2-1: 6 serbestlik derecesinin tamamı kilitlenir</text>
          </svg>
        </div>

        <h2>Form Toleransları: Parçanın Kişiliği</h2>
        <p>Form toleransları, bir parçanın kendi başına (datum referansı olmadan) sahip olması gereken geometrik doğruluğu tanımlar. Dört temel form toleransı vardır:</p>
        <ul>
          <li><strong>Düzlük (Flatness):</strong> Bir yüzeyin ideal düzlemden ne kadar sapabileceğini belirtir. CMM ölçümünde yüzey noktalarının en yüksek ve en düşük değerleri arasındaki fark olarak hesaplanır. Örneğin bir flanş yüzeyinde ⌀0.05 düzlük toleransı, yüzeyin ideal düzlemden en fazla 0.05 mm sapabileceği anlamına gelir.</li>
          <li><strong>Düzdoğrusallık (Straightness):</strong> Bir çizgi unsurunun ideal doğru boyunca ne kadar sapabileceğini belirtir. Mil yüzeylerinde vekılavuz raylarda kritik öneme sahiptir.</li>
          <li><strong>Dairesellik (Circularity/Roundness):</strong> Bir dairesel kesitin ideal çemberden ne kadar sapabileceğini belirtir. Rulman yatakları ve segman oluklarında hassas kontrol gerektirir.</li>
          <li><strong> Silindiriklik (Cylindricity):</strong> Bir silindirik yüzeyin ideal silindirden ne kadar sapabileceğini belirtir. Hem dairesellik hem de düz doğrusallığı aynı anda kontrol eden bir 3-boyutlu toleranstır.</li>
        </ul>

        <h2>Yönelim Toleransları: Açısal Doğruluk</h2>
        <p>Yönelim toleransları, bir unsurun datum referansına göre açısal konumunu kontrol eder. Üç temel türü vardır:</p>
        <ul>
          <li><strong>Paralellik (Parallelism):</strong> Bir yüzeyin veya eksenin, referans datumına paralel olma derecesini belirtir. CNC tezgah kızaklarında ve tabla yüzeylerinde kritik parametredir.</li>
          <li><strong>Diklik (Perpendicularity/Squareness):</strong> Bir unsurun referans datumına 90° açıyla ne kadar doğru konumlandığını belirtir. Özellikle köşe birleştirme yüzeylerinde montaj kalitesini doğrudan etkiler.</li>
          <li><strong>Eğrilik (Angularity):</strong> Bir unsurun referans datumına belirli bir açıyla ne kadar doğru konumlandığını belirtir. Konik yüzeyler ve eğimli montaj flanşlarında kullanılır.</li>
        </ul>

        <h2>Konum Toleransları: Yerleşim Hassasiyeti</h2>
        <p>Konum toleransları, bir unsurun (delik, slot, pim vb.) nominal konumundan ne kadar sapabileceğini tanımlar. GD&T\'nin en güçlü ve en çok kullanılan aracıdır.</p>
        <ul>
          <li><strong>Konum (Position):</strong> Bir eksen veya merkez noktasının ideal konumundan ne kadar sapabileceğini belirtir. Tolerans bölgesi tipik olarak silindirik (delikler için) veya dikdörtgensel (slotlar için) olarak tanımlanır.</li>
          <li><strong>Konsantriklik (Concentricity):</strong> İki eksen arasındaki uzaklığı kontrol eder. Torna aynasında işlenen parçalarda kritik öneme sahiptir.</li>
          <li><strong>Simetri (Symmetry):</strong> Bir unsurun merkez düzleminin, datum merkez düzlemine göre konumunu kontrol eder.</li>
        </ul>

        <h2>MMC ve LMC: Malzeme Durumu Bonus\'u</h2>
        <p>GD&T\'nin en güçlü kavramlarından biri <strong>Malzeme Durumu Modifikatörleri</strong>\'dir. Bir deliğe konum toleransı verirken:</p>
        <ul>
          <li><strong>MMC (Maximum Material Condition — Ⓜ):</strong> Delik en küçük çapındayken (malzeme maksimum) tolerans bölgesi en küçük olmalıdır. Ancak delik büyütüldükçe (imalat hatası, honlama vb.) "bonus" tolerans kazanılır. Bu, üretilebilirliği artıran kritik bir optimizasyondur.</li>
          <li><strong>LMC (Least Material Condition — Ⓛ):</strong> Delik en büyük çapındayken (malzeme minimum) tolerans bölgesi tanımlanır. Duvar kalınlığı kontrolü ve sızdırmazlık gerektiren uygulamalarda tercih edilir.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="160" viewBox="0 0 400 160" fill="none">
            <rect x="30" y="40" width="340" height="80" rx="4" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="1"/>
            <circle cx="120" cy="80" r="25" fill="none" stroke="var(--amber)" stroke-width="2"/>
            <circle cx="120" cy="80" r="28" fill="none" stroke="var(--amber)" stroke-width="1" stroke-dasharray="4 2"/>
            <text x="108" y="84" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">MMC</text>
            <circle cx="280" cy="80" r="30" fill="none" stroke="var(--amber)" stroke-width="2"/>
            <circle cx="280" cy="80" r="33" fill="none" stroke="var(--amber)" stroke-width="1" stroke-dasharray="4 2"/>
            <text x="268" y="84" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">LMC</text>
            <path d="M150 80 L248 80" stroke="var(--mist)" stroke-width="1" marker-end="url(#arrowhead)"/>
            <text x="175" y="72" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Bonus tolerans artar →</text>
            <text x="80" y="135" fill="var(--white)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Delik büyüdükçe konum toleransı "bonus" kazanır</text>
          </svg>
        </div>

        <h2>Yalpalama ve Yüzey Profili</h2>
        <p>Yalpalama toleransları, bir parçanın dönerken yüzeyindeki varyasyonu kontrol eder. İki temel türü vardır:</p>
        <ul>
          <li><strong>Çapsal Yalpalama (Circular Runout):</strong> Bir silindirik yüzeyin bir datum eksenine göre dönerken gösterdiği toplam salgı miktarını kontrol eder. Torna ve taşlama operasyonlarında kritik bir kalite göstergesidir.</li>
          <li><strong>Toplam Yalpalama (Total Runout):</strong> Tüm silindirik yüzey boyunca, bir datum eksenine göre dönerken gösterilen toplam varyasyonu kontrol eder. Yüksek hassasiyet gerektiren mil yataklarında ve dişli montaj yüzeylerinde kullanılır.</li>
        </ul>

        <h2>Pratik Uygulama: CNC İşleme Merkezinde GD&T</h2>
        <p>CNC tezgah operatörleri ve kalite mühendisleri için GD&T\'nin günlük pratikteki yansıması:</p>
        <ul>
          <li><strong>İşleme stratejisi:</strong> Düz toleransı sıkı bir parçada, önce kaba talaş kaldırma, sonra ince geçiş (finish pass) yapılmalıdır. Datum yüzeyleri her zaman ilk operasyonda işlenir.</li>
          <li><strong>ölçüm planı:</strong> GD&T callout\'larına göre CMM programı yazılır. Datum sırası (A → B → C) ölçümün yapısal iskelesidir.</li>
          <li><strong>Kabul/red kriterleri:</strong> MMC bonus\'u hesaba katılmadan basit ± tolerans ile red kararı vermek, aslında kabul edilebilir parçaları hurdaya ayırmanıza neden olabilir.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="120" viewBox="0 0 400 120" fill="none">
            <rect x="20" y="20" width="360" height="80" rx="4" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1"/>
            <text x="40" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">ISO 1101</text>
            <text x="40" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Geometrik toleranslama için temel standart</text>
            <text x="220" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">ASME Y14.5</text>
            <text x="220" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">ABD endüstri standardı, 2018 revizyonu</text>
            <text x="40" y="95" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Her iki standart da aynı geometrik prensipleri farklı terminolojiyle ifade eder.</text>
          </svg>
        </div>
      `
    },
    {
      id: "art-bolts",
      date: "12 NİSAN 2026",
      tags: ["DİNAMİK DAYANIM", "CIVATA TASARIMI", "AR-GE"],
      title: "Cıvata Bağlantılarında Dinamik Dayanım: Neden Gevşer, Neden Kopar?",
      readTime: "10 Dk",
      content: `
        <h2>Tasarım Felsefesi ve Bağlantının Dinamiği</h2>
        <p>Birçok tasarımcı için cıvata seçimi; katalogdan bir çap seçip yanına "10.9" yazmaktan ibarettir. Ancak makine çalışmaya başladığında işler değişir. Statik yükte devleşen o cıvatalar, dinamik yükler altında neden kağıt gibi kopuyor veya kendiliğinden gevşiyor?</p>
  
        <h2>1. Altın Kural: Cıvata Bir Yaydır</h2>
        <p>Cıvatayı sıktığınızda aslında onu bir yay gibi gerersiniz. Bu <strong>ön gerilme (pre-load)</strong>, bağlantının hayatta kalma garantisidir. Dinamik bir yük geldiğinde, bu yükün tamamı cıvataya binmez. Eğer bağlantınız doğru tasarlanmışsa, dış yükün büyük kısmı parçaların arasındaki basma kuvvetini azaltmaya harcanır.</p>
  
        <div class="tech-diagram-wrap">
          <svg width="300" height="150" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="100" y="20" width="100" height="110" rx="4" fill="var(--ink-2)" stroke="var(--mist)" stroke-width="2"/>
            <line x1="150" y1="10" x2="150" y2="140" stroke="var(--amber)" stroke-width="4" stroke-dasharray="4 2"/>
            <path d="M130 30 C 140 30, 140 40, 150 40 S 160 30, 170 30" stroke="var(--amber)" stroke-width="2" fill="none"/>
            <path d="M130 50 C 140 50, 140 60, 150 60 S 160 50, 170 50" stroke="var(--amber)" stroke-width="2" fill="none"/>
            <path d="M130 70 C 140 70, 140 80, 150 80 S 160 70, 170 70" stroke="var(--amber)" stroke-width="2" fill="none"/>
            <text x="10" y="80" fill="var(--mist)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10">YAY ETKİSİ</text>
          </svg>
        </div>

        <h2>2. Bağlantı Diyagramı: Kuvvet Nasıl Dağılır?</h2>
        <p>Cıvata bağlantısının davranışını anlamanın en güçlü aracı <strong>bağlantı diyagramı (joint diagram)</strong>\'dır. Bu diyagram, cıvata ve parçaların elastik deformasyonlarını aynı grafik üzerinde gösterir:</p>
        <ul>
          <li><strong>Cıvata eğrisi (k_b):</strong> Cıvatının yük-deformasyon eğridir. Eğimi cıvata rijitliğini (stiffness) temsil eder. Daha kısa ve kalın cıvatalar daha rijittir (dik eğri).</li>
          <li><strong>Parça eğrisi (k_c):</strong> Bağlantı parçalarının toplam rijitliğini temsil eder. Tipik olarak cıvatadan 3-5 kat daha rijitdir, bu nedenle eğimi daha diktir.</li>
          <li><strong>Ayrılma noktası:</strong> Dış yük, parçalar arasındaki sıkma kuvvetini sıfıra düşürdüğü noktadır. Bu noktadan sonra tüm yük cıvataya biner ve bağlantı "açılmış" olur.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="220" viewBox="0 0 400 220" fill="none">
            <line x1="60" y1="190" x2="380" y2="190" stroke="var(--mist)" stroke-width="1"/>
            <line x1="60" y1="190" x2="60" y2="20" stroke="var(--mist)" stroke-width="1"/>
            <text x="190" y="210" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Deformasyon (δ)</text>
            <text x="20" y="110" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" transform="rotate(-90, 20, 110)">Kuvvet (F)</text>
            <path d="M80 180 L250 40" stroke="var(--amber)" stroke-width="2.5"/>
            <path d="M80 180 L320 40" stroke="var(--teal)" stroke-width="2.5"/>
            <text x="260" y="35" fill="var(--amber)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Cıvata (k_b)</text>
            <text x="330" y="35" fill="var(--teal)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Parça (k_c)</text>
            <circle cx="160" cy="120" r="4" fill="var(--danger)"/>
            <text x="170" y="118" fill="var(--danger)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Ön gerilme (F_i)</text>
            <circle cx="210" cy="70" r="4" fill="var(--white)"/>
            <text x="220" y="68" fill="var(--white)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Ayrılma noktası</text>
            <path d="M80 180 Q200 160 250 40" stroke="var(--amber)" stroke-width="1" stroke-dasharray="3 3" fill="none"/>
          </svg>
        </div>

        <h2>3. Yorulma (Fatigue): Görünmez Katil</h2>
        <p>Cıvata bağlantılarındaki en yaygın arıza modu <strong>yorulma kırılması</strong>\'dır. Statik dayanımı mükemmel olan bir cıvata, neden tekrarlayan yükler altında kırılır?</p>
        <ul>
          <li><strong>Gerilme genliği (σ_a):</strong> Her yük döngüsünde cıvataya binen gerilme değişimidir. Ön gerilme ne kadar yüksekse, dış yük değişiminden cıvataya aktarılan gerilme genliği o kadar düşüktür. Bu, ön gerilmenin neden hayat kurtarıcı olduğunu açıklar.</li>
          <li><strong>Ortalama gerilme (σ_m):
</strong> Yük döngüsü boyunca cıvatadaki ortalama gerilme seviyesidir. Ön gerilme bu değeri belirler.</li>
          <li><strong> Goodman diyagramı:</strong> σ_a ve σ_m değerlerini birlikte değerlendirerek cıvatanın yorulma ömrünü tahmin etmemizi sağlar. Emniyetli bölgede kalmak, tasarımın temel hedefidir.</li>
        </ul>

        <h2>4. Neden Gevşer? — Titreşim ve Dönme Mekanizmaları</h2>
        <p>Cıvata gevşemesi iki temel mekanizma ile gerçekleşir:</p>
        <ul>
          <li><strong>Dönerek gevşeme (rotational loosening):</strong> Junker\'ın 1969 tarihli çalışmasına göre, titreşim kaynaklı yatay (transversal) yer değiştirme, cıvata somununda döndürücü bir tork oluşturur. Bu mekanizma özellikle M10\'dan küçük cıvatalarda ve titreşimi yüksek ortamlarda (CNC tezgah spindleları, kompresörler) kritik bir sorundur.</li>
          <li><strong>Dönme olmadan gevşeme (non-rotational):
</strong> Plastik deformasyon (relaxation), creep ve termal genleşme-sonuşma döngüleri sonucunda ön gerilme kaybı yaşanır. Özellikle alüminyum parçalarda ve yüksek sıcaklık ortamlarında belirgindir.</li>
        </ul>

        <h2>5. Pratik Çözümler ve Tasarım Kuralları</h2>
        <p>Mühendislik pratiğinde cıvata bağlantılarını güçlendiren temel stratejiler:</p>
        <ul>
          <li><strong>Kilitleme yöntemleri:</strong> Yay rondelası (DIN 127), naylon insertli somun (DIN 985), diş dolgulu yapıştırıcı (Loctite 243/263), ve Nord-Lock kama rondelası sistemleri. Her birinin titreşim spektrumuna göre farklı etkinlik seviyeleri vardır.</li>
          <li><strong>Doğru torklama:</strong> Tork anahtarı ile kontrollü sıkma, hidrolik gerdirme (hydraulic tensioning) veya dönüş açısı yöntemi (turn-of-nut) kullanılarak optimum ön gerilme sağlanmalıdır. Aşırı sıkma, cıvata akmasına neden olur.</li>
          <li><strong>Parça rijitliği artırma:
</strong> Bağlantı rijitlik oranı (Φ = k_b / (k_b + k_c)) düşük tutulmalıdır. Daha rijit parçalar, dış yükün cıvataya aktarım oranını azaltır. Geniş flanş temas alanı ve kısa cıvata boyu bu oranı iyileştirir.</li>
          <li><strong>Düzenli kontrol:
</strong> Kritik bağlantılarda (CNC spindle montajı, pres gövdesi) periyodik tork kontrolü ve yeniden sıkma protokolleri uygulanmalıdır.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="130" viewBox="0 0 400 130" fill="none">
            <rect x="20" y="20" width="360" height="90" rx="4" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1"/>
            <text x="40" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">VDI 2230</text>
            <text x="40" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Sistematik cıvata hesaplama standardı</text>
            <text x="220" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">ISO 898-1</text>
            <text x="220" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Mekanik performans sınıfları (8.8, 10.9, 12.9)</text>
            <text x="40" y="95" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Her iki standart birlikte kullanıldığında güvenilir cıvata tasarımı mümkün olur.</text>
          </svg>
        </div>
      `
    },
    {
      id: "art-3dprint",
      date: "24 HAZİRAN 2026",
      tags: ["3D BASKI", "ADDITIVE", "TASARIM"],
      title: "3D Yazıcılar ve Mühendislik: Tasarımcılar İçin Uygulamalı Rehber",
      readTime: "12 Dk",
      content: `
        <h2>3D Baskı Nedir ve Neden Önemlidir?</h2>
        <p>Geleneksel imalat yöntemlerinde (torna, freze, döküm) malzeme, bloktan kaldırılarak istenen forma ulaşır — bu “subtractive” yaklaşımdır. <strong>Eklemeli imalat (Additive Manufacturing — AM)</strong> ise tam tersi prensiple çalışır: Malzeme, katman katman eklenerek sıfırdan inşa edilir. Bu temel fark, tasarımcıya daha önce imkansız olan geometrik serbestlikler sunar.</p>

        <p>3D baskının endüstrideki önemi hızla artıyor. Wohlers Associates 2024 raporuna göre küresel AM pazarı 20 milyar doları aşmış durumda. Havacılık, medikal, otomotiv ve kalıp sektörleri bu teknolojiyi aktif olarak üretim süreçlerine entegre ediyor. Bir makine mühendisi veya tasarımcı olarak bu teknolojiyi anlamak, artık “opsiyonel” değil “zorunlu” bir yetkinliktir.</p>

        <h2>Temel Baskı Teknolojileri</h2>
        <p>Piyasada çok sayıda 3D baskı teknolojisi olmakla birlikte, makine mühendisliği ve tasarım alanında en çok kullanılan yöntemler şunlardır:</p>

        <h3>FDM/FFF (Fused Deposition Modeling)</h3>
        <p>En yaygın ve ekonomik yöntemdir. Termoplastik filament (PLA, ABS, PETG, Nylon, PC) bir nozülde eritilerek katman katman yatırılır. Prototipleme, kavram doğrulama ve bazı fonksiyonel parçalar için uygundur. Katman kalınlığı tipik olarak 0.1–0.3 mm aralığındadır.</p>
        <ul>
          <li><strong>Avantajlar:</strong> Düşük maliyet, geniş malzeme yelpazesi, kolay erişim.</li>
          <li><strong>Sınırlamalar:</strong> Anizotropik mekanik özellikler (katmanlar arası bağ zayıf), yüzey pürüzlülüğü, destek yapıları gerektiren geometriler.</li>
          <li><strong>Tipik uygulamalar:</strong> Konsept modeller, montaj kontrolü aparatları, kavram tasarımları.</li>
        </ul>

        <h3>SLA/DLP (Stereolithography / Digital Light Processing)</h3>
        <p>Sıvı reçine, UV lazer veya projektör ile katman katman kürlenerek sertleştirilir. FDM\'e kıyasla çok daha yüksek yüzey kalitesi ve detay hassasiyeti sağlar. Tipik katman kalınlığı 0.025–0.1 mm aralığındadır.</p>
        <ul>
          <li><strong>Avantajlar:</n</strong> Üstün yüzey kalitesi, ince detay, yüksek doğruluk.</li>
          <li><strong>Sınırlamalar:</strong> Mekanik dayanım genellikle düşüktür (akrilik reçineler), UV hassasiyeti, destek yapıları, son kürlenme gerektirir.</li>
          <li><strong>Tipik uygulamalar:</strong> Mücevher kalıpları, diş protezleri, minyatür modeller, kayıp mum döküm master\'ları.</li>
        </ul>

        <h3>SLS/SLM (Selective Laser Sintering / Melting)</h3>
        <p>Toz yatağında metal veya polimer toz partikülleri, lazer ile seçici olarak eritilerek/sinterlenerek birleştirilir. Gerçek fonksiyonel metal parçalar üretmek için en yaygın AM yöntemidir. Titanyum (Ti6Al4V), paslanmaz çelik (316L, 17-4 PH), Inconel 718, alüminyum (AlSi10Mg) gibi mühendislik malzemeleri kullanılabilir.</p>
        <ul>
          <li><strong>Avantajlar:</strong> Gerçek mühendislik malzemeleri, karmaşık iç geometriler (soğutma kanalları), son kullanım parçaları.</li>
          <li><strong>Sınırlamalar:</strong> Yüksek maliyet, destek yapıları, toz yönetimi, ısıl işlem gerektirir.</li>
          <li><strong>Tipik uygulamalar:</strong> Havacılık bileşenleri, implantlar, enjeksiyon kalıp soğutma kanalları, turbo parçaları.</li>
        </ul>

        <h2>Malzeme Seçimi: Hangi Filament/Reçine Ne İşe Yarar?</h2>
        <p>Doğru malzeme seçimi, baskılı parçanın fonksiyonelliğini doğrudan belirler. Makine mühendisliği uygulamaları için kritik malzeme karşılaştırması:</p>

        <table class="article-table">
          <thead>
            <tr><th>Malzeme</th><th>Yükseklik Mukavemeti</th><th>Sıcaklık Dayanımı</th><th>Tipik Kullanım</th></tr>
          </thead>
          <tbody>
            <tr><td>PLA</td><td>Düşük (60°C deforme olur)</td><td>Düşük</td><td>Prototipleme, görsel modeller</td></tr>
            <tr><td>ABS</td><td>Orta (100°C)</td><td>Orta</td><td>Fonksiyonel prototipler, aparatlar</td></tr>
            <tr><td>PETG</td><td>Orta (80°C)</td><td>Orta</td><td>Mekanik parçalar, muhafazalar</td></tr>
            <tr><td>Nylon (PA)</td><td>Yüksek (120°C)</td><td>Yüksek</td><td>Dişliler, kayış kasnakları, aşınma parçaları</td></tr>
            <tr><td>PC (Polikarbonat)</td><td>Yüksek (140°C)</td><td>Yüksek</td><td>Yüksek darbe dayanımı gerektiren parçalar</td></tr>
            <tr><td>ASA</td><td>Orta-Yüksek (100°C)</td><td>Yüksek UV</td><td>Dış mekan, otomotiv</td></tr>
            <tr><td>CF-Nylon</td><td>Çok Yüksek</td><td>Yüksek</td><td>Yüksek rijitlik gerektiren yapısal parçalar</td></tr>
          </tbody>
        </table>

        <h2>Tasarımcılar İçin DFM Kuralları (Design for AM)</h2>
        <p>3D baskıya uygun tasarım yapmak, geleneksel DFM\'den farklı kurallar gerektirir. Aşağıdaki kurallar, baskılı parçalarınızın başarısını doğrudan etkiler:</p>
        <ul>
          <li><strong>Aşırı konsolları önleyin:</strong> FDM\'de 45°\'den büyük konsol açıları destek yapısı gerektirir. Mümkün olduğunca 45° kuralına uyun veya kendi kendini destekleyen geometriler tasarlayın.</li>
          <li><strong>Duvar kalınlığı:</strong> Minimum duvar kalınlığı nozzle çapının 2-3 katı olmalıdır (FDM için tipik olarak ≥0.8 mm). Çok ince duvarlar baskı sırasında kırılır veya görünmez.</li>
          <li><strong>Yuvarlak köşeler ve radius:</strong> Keskin iç köşeler stres konsantratörü oluşturur. Minimum 1 mm radius ekleyerek hem mekanik dayanımı artırın hem de baskı kalitesini iyileştirin.</li>
          <li><strong>Baskı yönü optimizasyonu:</strong> FDM parçaları Z ekseninde (katmanlar arası) en zayıftır. Kritik yük altındaki bölgeleri yatay yönde baskılacak şekilde orient edin.</li>
          <li><strong>Tolerans planlaması:</strong> FDM tipik olarak ±0.2–0.5 mm tolerans sağlar. Hassas montaj yüzeyleri için talaşlı imalat payı (0.5–1.0 mm) bırakın.</li>
          <li><strong>Destek yapılarını minimize edin:</strong> Destek malzemesi hem maliyeti artırır hem de yüzey kalitesini düşürür. Tasarımda destek ihtiyacını azaltacak geometrik optimasyonlar yapın.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="180" viewBox="0 0 400 180" fill="none">
            <rect x="30" y="20" width="340" height="140" rx="6" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="1"/>
            <path d="M80 140 L80 60 L160 60 L160 140" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="2"/>
            <path d="M80 60 L120 40 L200 40 L160 60" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1.5"/>
            <path d="M160 60 L200 40 L200 120 L160 140" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1.5"/>
            <text x="90" y="105" fill="var(--amber)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">45°</text>
            <path d="M80 140 L80 140 L120 100" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="4 2"/>
            <line x1="120" y1="100" x2="80" y2="100" stroke="var(--amber)" stroke-width="1"/>
            <text x="220" y="50" fill="var(--white)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">DFM Kuralları</text>
            <text x="220" y="70" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• 45° konsol kuralı</text>
            <text x="220" y="85" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Min duvar: 0.8 mm</text>
            <text x="220" y="100" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Radius ≥ 1 mm</text>
            <text x="220" y="115" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Baskı yönü kritik</text>
            <text x="220" y="130" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Talaş payı bırakın</text>
            <text x="220" y="145" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Destek minimize</text>
          </svg>
        </div>

        <h2>CNC ile 3D Baskı Entegrasyonu: Hibrit İmalat</h2>
        <p>Modern üretimde 3D baskı ve CNC talaşlı imalat birbirinin rakibi değil, tamamlayıcısıdır. <strong>Hibrit imalat</strong> yaklaşımında:</p>
        <ul>
          <li><strong>Konsept aşaması:</strong> 3D baskı ile hızlı prototipleme → tasarım doğrulama → 24 saat içinde fiziksel test.</li>
          <li><strong>Kalıp imalatı:</strong> Enjeksiyon kalıplarında conformal cooling (uydu soğutma) kanalları 3D baskı ile üretilir, kalıp yüzeyleri CNC ile son işlenir. Soğutma süresi %30-50 kısalır.</li>
          <li><strong>Yedek parça:</strong> Stokta bulunmayan parçalar, tersine mühendislik + 3D baskı ile günler içinde üretilir. Havacılık ve savunma sektöründe bu yaklaşım lojistik maliyetleri dramatik şekilde düşürür.</li>
          <li><strong>Jig ve fikstürler:</strong> Üretim hattı için özel aparatlar 3D baskı ile üretilir, CNC ile hassas temas yüzeyleri son işlenir.</li>
        </ul>

        <h2>Sonuç: Tasarımcının Yeni Gücü</h2>
        <p>3D baskı, makine mühendisliğinin "imkansız" dediği geometrileri artık mümkün kılıyor. İç içe geçen parçalar, tek parçada montaj, conformal soğutma kanalları, kafes yapılar (lattice structures) — bunların hepsi eklemeli imalatın doğal avantajlarıdır. Ancak unutmayın: 3D baskı bir "sihirli değnek" değildir. Malzeme özelliklerini, baskı yönü etkilerini ve tolerans sınırlamalarını bilmeden tasarlanan bir parça, geleneksel imalattan daha kötü sonuç verebilir.</p>

        <p>Bir tasarımcı olarak yapmanız gereken, 3D baskıyı "alternatif bir imalat yöntemi" olarak değil, "tasarım düşünme şeklinizi değiştiren bir araç" olarak görmektir. Tasarım serbestliğini bilinçli kullanın, malzeme bilgisine yatırım yapın ve prototipleme sürecini üretim sürecinizin doğal bir parçası haline getirin.</p>
      `
    },
    {
      id: "art-dfm",
      date: "15 TEMMUZ 2026",
      tags: ["DFM", "IMALAT", "MALIYET"],
      title: "Üretilebilirlik İçin Tasarım (DFM): Maliyetleri Düşürmenin ve Başarıyı Garantilemenin Yolu",
      readTime: "14 Dk",
      content: `
        <p>Bir ürün fikrini hayata geçirirken harika bir tasarım yapmak madalyonun sadece bir yüzüdür. Diğer yüzü ise bu tasarımın gerçek dünyada, minimum maliyetle ve en yüksek kalitede nasıl üretileceğidir.</p>
        
        <p>İşte tam bu noktada devreye <strong>DFM (Design for Manufacturing - Üretilebilirlik İçin Tasarım)</strong> giriyor. Bu yazımızda, endüstriyel tasarımdan seri üretime geçişte köprü görevi gören DFM felsefesini, avantajlarını ve temel ilkelerini ele alıyoruz.</p>

        <h2>1. DFM (Design for Manufacturing) Nedir?</h2>
        <p>DFM, bir ürünün henüz tasarım aşamasındayken, üretim süreçlerini (talaşlı imalat, enjeksiyon kalıplama, sac metal şekillendirme vb.) kolaylaştıracak, hızlandıracak ve maliyetini düşürecek şekilde planlanması felsefesidir.</p>
        
        <p>Kısacası DFM: <em>"Biz bunu tasarladık ama atölyede/fabrikada nasıl üreteceğiz?"</em> sorusuna ürün henüz bilgisayar ekranındayken (CAD ortamında) yanıt arama sürecidir.</p>

        <div class="tech-diagram-wrap">
          <svg width="400" height="140" viewBox="0 0 400 140" fill="none">
            <rect x="20" y="20" width="360" height="100" rx="6" fill="var(--ink-4)" stroke="var(--amber)" stroke-width="1.5"/>
            <circle cx="80" cy="70" r="25" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="2"/>
            <text x="80" y="65" fill="var(--white)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">CAD</text>
            <text x="80" y="80" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">TASARIM</text>
            <path d="M110 70 L140 70" stroke="var(--amber)" stroke-width="2" marker-end="url(#arrowhead)"/>
            <rect x="150" y="45" width="100" height="50" rx="4" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="2"/>
            <text x="200" y="65" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle" font-weight="bold">DFM</text>
            <text x="200" y="82" fill="var(--mist)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">OPTİMİZASYON</text>
            <path d="M255 70 L285 70" stroke="var(--amber)" stroke-width="2" marker-end="url(#arrowhead)"/>
            <polygon points="340,70 320,55 320,85" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="2"/>
            <text x="330" y="65" fill="var(--white)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">ÜRÜN</text>
            <text x="330" y="80" fill="var(--amber)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">ÜRETİM</text>
            <text x="200" y="115" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">DFM: Tasarım → Üretilebilirlik → Başarı</text>
          </svg>
        </div>

        <h2>2. Tasarımcılar ve Üreticiler Neden DFM'e Odaklanmalı?</h2>
        <p>Bir ürünün toplam maliyetinin yaklaşık <strong>%70 ila %80'i</strong> tasarım aşamasında kilitlenir. Üretim bandına geçildikten sonra yapılan değişiklikler, tasarım aşamasında yapılanlara göre <strong>10 kat daha maliyetlidir</strong>.</p>

        <h3>DFM'in Sağladığı Temel Avantajlar:</h3>
        <ul>
          <li><strong>Maliyetleri Aşağı Çeker:</strong> Gereksiz hassasiyetlerden, karmaşık geometrilerden ve pahalı malzeme seçimlerinden kaçınarak parça başı maliyeti düşürür.</li>
          <li><strong>Pazara Çıkış Süresini (Time-to-Market) Kısaltır:</strong> Üretim esnasında yaşanacak sürpriz hata ve revizyonları sıfıra indirerek zaman kazandırır.</li>
          <li><strong>Kaliteyi ve Standartı Artırır:</strong> Üretimi kolay olan bir parçanın hata payı da düşük olur. Bu da sürdürülebilir bir kalite demektir.</li>
          <li><strong>Montajı Kolaylaştırır (DFA):</strong> Parça sayısını optimize ederek montaj hattındaki işçilik süresini ve insan kaynaklı hataları azaltır.</li>
        </ul>

        <table class="article-table">
          <thead>
            <tr><th>Aşama</th><th>Değişiklik Maliyeti</th><th>Etki</th></tr>
          </thead>
          <tbody>
            <tr><td>Kavram Tasarımı</td><td>1x (Referans)</td><td>Minimal etki, maksimum esneklik</td></tr>
            <tr><td>Detay Tasarımı</td><td>3-5x</td><td>CAD revizyonu gerekli</td></tr>
            <tr><td>Prototip</td><td>10x</td><td>Kalıp/aparat değişikliği</td></tr>
            <tr><td>Seri Üretim</td><td>50-100x</td><td>Üretim durdurma, hurda, recall riski</td></tr>
          </tbody>
        </table>

        <h2>3. Altın Değerinde DFM İlkeleri</h2>
        <p>Başarılı bir DFM süreci için tasarım masasında şu kurallara dikkat etmek gerekir:</p>

        <h3>1. Parça Sayısını Azaltın (Sadelik En Büyük Akıllılıktır)</h3>
        <p>Bir üründe ne kadar az parça varsa; o kadar az envanter, o kadar az montaj süresi ve o kadar az hata riski vardır. Mümkünse birden fazla işlevi olan entegre parçalar tasarlayın.</p>
        
        <p><strong>Örnek:</strong> 10 vidalı bir montaj yerine, snap-fit (geçmeli) veya tek parça esnek tasarım kullanarak montaj süresini %80 azaltabilirsiniz.</p>

        <h3>2. Standart Parçalar Kullanın</h3>
        <p>Özel üretim cıvatalar, somunlar veya rulmanlar tasarlamak yerine piyasada kolayca bulunan standart (off-the-shelf) bileşenleri tercih edin. Bu, tedarik zinciri risklerini ve maliyeti doğrudan düşürür.</p>
        
        <p><strong>Pratik Kural:</strong> Her özel parça için "Bunu standart bir parçayla değiştirebilir miyim?" sorusunu sorun.</p>

        <h3>3. Toleransları Optimize Edin (Gereksiz Hassasiyetten Kaçının)</h3>
        <p>"Her yer mikron mertebesinde hassas olsun" düşüncesi, üretim maliyetlerini geometrik olarak artırır. Sadece kritik fonksiyonel yüzeylerde dar tolerans kullanın; diğer alanlarda tezgahların standart işleme toleranslarına sadık kalın.</p>
        
        <div class="tech-diagram-wrap">
          <svg width="400" height="120" viewBox="0 0 400 120" fill="none">
            <rect x="20" y="20" width="360" height="80" rx="4" fill="var(--ink-3)" stroke="var(--mist)" stroke-width="1"/>
            <text x="40" y="45" fill="var(--danger)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">YANLIŞ:</text>
            <text x="120" y="45" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Tüm yüzeyler ±0.01 mm</text>
            <text x="280" y="45" fill="var(--danger)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">→ Maliyet: 100%</text>
            <text x="40" y="70" fill="var(--terminal-green)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">DOĞRU:</text>
            <text x="120" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Kritik yüzey ±0.01 mm, diğerleri ±0.1 mm</text>
            <text x="280" y="70" fill="var(--terminal-green)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">→ Maliyet: %35</text>
            <text x="40" y="95" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Kural: Toleransı sadece fonksiyon gerektirdiği yerde sıkılaştırın!</text>
          </svg>
        </div>

        <h3>4. Malzeme ve Üretim Yöntemi Uyumu</h3>
        <p>Seçtiğiniz malzeme ile üretim yönteminin (CNC, 3D Baskı, Enjeksiyon Kalıplama) birbiriyle uyumlu olduğundan emin olun. Örneğin, CNC'de işlenecek bir parça için derin ve keskin iç köşeler bırakmaktan kaçının; çünkü döner kesici takımlar (freze) doğası gereği yarıçap (radüs) bırakır.</p>
        
        <p><strong>CNC için DFM ipuçları:</strong></p>
        <ul>
          <li>İç köşelerde minimum radüs: Kesici takım çapının en az %25'i</li>
          <li>Derinlik/genişlik oranı: 4:1'i geçmemeye çalışın</li>
          <li>İnce duvarlar: Alüminyum için min. 0.8 mm, çelik için min. 1.5 mm</li>
        </ul>

        <h2>4. DFM Sürecinde Başarı İçin "Eşzamanlı Mühendislik"</h2>
        <p>DFM'i sadece bir kontrol listesi olarak görmemek gerekir. En verimli sonuçlar, tasarım mühendisleri, imalat sorumluları ve satın alma ekiplerinin projenin en başından itibaren birlikte çalışmasıyla (<strong>Concurrent Engineering</strong>) elde edilir.</p>
        
        <p><strong>Eşzamanlı Mühendislik Faydaları:</strong></p>
        <ul>
          <li>Erken problem tespiti: Üretim sorunları CAD aşamasında çözülür</li>
          <li>Tedarik zinciri optimizasyonu: Malzeme seçimi satın alma ekibiyle koordine edilir</li>
          <li>Hızlı karar alma: Disiplinler arası iletişim gecikmeleri ortadan kalkar</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="160" viewBox="0 0 400 160" fill="none">
            <circle cx="200" cy="80" r="60" fill="var(--ink-4)" stroke="var(--amber)" stroke-width="2"/>
            <text x="200" y="75" fill="var(--amber)" font-size="12" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle" font-weight="bold">DFM</text>
            <text x="200" y="92" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">MERKEZ</text>
            <circle cx="200" cy="30" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="200" y="34" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">TASARIM</text>
            <circle cx="260" cy="80" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="260" y="84" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">İMALAT</text>
            <circle cx="200" cy="130" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="200" y="134" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">SATIN ALMA</text>
            <circle cx="140" cy="80" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="140" y="84" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">KALITE</text>
            <line x1="200" y1="50" x2="200" y2="60" stroke="var(--amber)" stroke-width="1"/>
            <line x1="240" y1="80" x2="220" y2="80" stroke="var(--amber)" stroke-width="1"/>
            <line x1="200" y1="110" x2="200" y2="120" stroke="var(--amber)" stroke-width="1"/>
            <line x1="160" y1="80" x2="180" y2="80" stroke="var(--amber)" stroke-width="1"/>
            <text x="200" y="155" fill="var(--amber)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">Eşzamanlı Mühendislik: Tüm ekipler erken dahil olur</text>
          </svg>
        </div>

        <h2>Sonuç: Rekabette Öne Geçin</h2>
        <p>Günümüz pazarında hız ve maliyet avantajı her şeydir. Tasarımlarınıza DFM perspektifiyle yaklaşmak, şirketinize hem finansal güç kazandırır hem de mühendislik kalitenizi küresel standartlara taşır.</p>
        
        <p><strong>Unutmayın:</strong> En iyi tasarım, sadece bilgisayarda kusursuz görünen değil; üretim hattından en az fire ve en yüksek verimle çıkan tasarımdır.</p>
        
        <p>Bir sonraki projenizde <em>"Nasıl üreteceğiz?"</em> sorusunu ilk çizgiyi atarken sormaya başlayın!</p>
      `
    }
  ],
  en: [
    {
      id: "art-gdt",
      date: "APRIL 28, 2026",
      tags: ["GD&T", "MANUFACTURING", "METROLOGY"],
      title: "Geometric Dimensioning & Tolerancing (GD&T): The Flawless Language of Industry",
      readTime: "15 Min",
      content: `
        <h2>Why Traditional Plus-Minus (±) Tolerances Fail?</h2>
        <p>Imagine a cylindrical shaft drawn perfectly straight on paper. You specified a diameter tolerance of <strong>10.00 ±0.05 mm</strong>. The shop floor measures the manufactured part with a standard caliper at ten different spots and gets 10.02 mm every single time. Dimensional compliance is technically flawless. Yet, when you try to insert this shaft into a precision 10.10 mm hole, why does it jam?</p>
  
        <p>Because calipers only measure two-point local distances (size); they cannot detect form deviations. Your shaft might actually be warped like a banana! This was the key physical limitation identified by S.B. Parker back in 1938. As high-speed assembly lines evolved, simple dimensional limits proved insufficient, demanding a unified mathematical framework to constrain <strong>form, orientation, location, and runout</strong>. Thus, <strong>GD&T (Geometric Dimensioning and Tolerancing)</strong> was born.</p>
  
        <div class="tech-diagram-wrap">
          <svg width="400" height="160" viewBox="0 0 400 160" fill="none">
            <ellipse cx="40" cy="75" rx="8" ry="15" fill="var(--ink-2)" stroke="var(--mist)" stroke-width="2"/>
            <path d="M 40 60 Q 200 -20 360 60 A 8 15 0 0 1 360 90 Q 200 10 40 90 A 8 15 0 0 0 40 60" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="2"/>
            <line x1="200" y1="20" x2="200" y2="50" stroke="var(--danger)" stroke-width="2"/>
            <polygon points="200,20 196,26 204,26" fill="var(--danger)"/>
            <polygon points="200,50 196,44 204,44" fill="var(--danger)"/>
            <text x="212" y="39" fill="var(--danger)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12" font-weight="bold">Dia (⌀): 10.02</text>
            <text x="10" y="125" fill="var(--white)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11">Caliper reads 10.02 mm everywhere (correct size),</text>
            <text x="10" y="145" fill="var(--danger)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="11">but banana-like bending prevents mechanical assembly!</text>
          </svg>
        </div>
  
        <h2>Anatomy of the Feature Control Frame</h2>
        <p>All geometric callouts are specified using a structured box on blueprints called the 'Feature Control Frame'. It answers three key engineering questions: <em>What geometric constraint is active? How large is the tolerance zone? What are the relative datum references?</em></p>
  
        <div class="tech-diagram-wrap">
          <svg width="400" height="130" viewBox="0 0 400 130">
            <rect x="50" y="45" width="300" height="40" fill="var(--ink-4)" stroke="var(--amber)" stroke-width="2"/>
            <line x1="100" y1="45" x2="100" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <line x1="220" y1="45" x2="220" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <line x1="260" y1="45" x2="260" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <line x1="300" y1="45" x2="300" y2="85" stroke="var(--amber)" stroke-width="2"/>
            <circle cx="75" cy="65" r="10" fill="none" stroke="var(--white)" stroke-width="2"/>
            <line x1="60" y1="65" x2="90" y2="65" stroke="var(--white)" stroke-width="2"/>
            <line x1="75" y1="50" x2="75" y2="80" stroke="var(--white)" stroke-width="2"/>
            <text x="115" y="72" fill="var(--white)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18">⌀ 0.1</text>
            <circle cx="195" cy="65" r="9" fill="none" stroke="var(--mist)" stroke-width="1.5"/>
            <text x="190" y="69" fill="var(--mist)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12">M</text>
            <text x="233" y="72" fill="var(--amber)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18" font-weight="bold">A</text>
            <text x="273" y="72" fill="var(--amber)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18" font-weight="bold">B</text>
            <text x="319" y="72" fill="var(--amber)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="18" font-weight="bold">C</text>
            <path d="M 75 45 L 75 25 L 10 25" stroke="var(--mist)" stroke-width="1" fill="none"/>
            <text x="10" y="20" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">1. CHARACTERISTIC (Position)</text>
            <path d="M 160 85 L 160 105 L 10 105" stroke="var(--mist)" stroke-width="1" fill="none"/>
            <text x="10" y="120" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">2. TOLERANCE ZONE (Dia 0.1 at MMC)</text>
            <path d="M 285 45 L 285 25 L 390 25" stroke="var(--mist)" stroke-width="1" fill="none"/>
            <text x="390" y="20" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="end">3. DATUM REFERENCES</text>
          </svg>
        </div>

        <h2>The Datum System: Locking Down in Space (3-2-1 Rule)</h2>
        <p>A free body in 3D space has 6 degrees of freedom (3 translational, 3 rotational). To properly locate a part during assembly, we must constrain these movements. This is known as the <strong>3-2-1 Datum Principle</strong>:</p>
        <ul>
          <li><strong>Primary Datum (A):</strong> The main reference surface the part rests on. Contacting at 3 points, it locks 3 degrees of freedom (1 translational, 2 rotational).</li>
          <li><strong>Secondary Datum (B):</strong> The second reference surface. Contacting at 2 points, it locks 2 additional degrees of freedom.</li>
          <li><strong>Tertiary Datum (C):</strong> The final constraint point. It locks the remaining translational movement.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="200" viewBox="0 0 400 200" fill="none">
            <rect x="120" y="60" width="160" height="100" rx="3" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="2"/>
            <rect x="50" y="160" width="300" height="20" rx="2" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1.5"/>
            <circle cx="200" cy="80" r="12" fill="none" stroke="var(--white)" stroke-width="2"/>
            <text x="193" y="84" fill="var(--white)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">A</text>
            <rect x="115" y="60" width="5" height="100" fill="var(--amber)" opacity="0.6"/>
            <text x="90" y="84" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">DATUM A</text>
            <rect x="120" y="55" width="160" height="5" fill="var(--amber)" opacity="0.4"/>
            <text x="280" y="63" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">DATUM B</text>
            <rect x="320" y="60" width="5" height="100" fill="var(--amber)" opacity="0.4"/>
            <text x="330" y="115" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">DATUM C</text>
            <text x="130" y="195" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">3-2-1: All 6 degrees of freedom constrained</text>
          </svg>
        </div>

        <h2>Form Tolerances: The Part's Personality</h2>
        <p>Form tolerances define the geometric accuracy a feature must possess on its own, without any datum reference. There are four fundamental form tolerances:</p>
        <ul>
          <li><strong>Flatness:</strong> Specifies how much a surface can deviate from an ideal plane. On a CMM, it is calculated as the range between the highest and lowest surface points. For example, a flatness tolerance of ⌀0.05 on a flange surface means the surface can deviate at most 0.05 mm from the ideal plane.</li>
          <li><strong>Straightness:</strong> Specifies how much a line feature can deviate from an ideal straight line. Critical for shaft surfaces and linear guide rails.</li>
          <li><strong>Circularity (Roundness):</strong> Specifies how much a circular cross-section can deviate from an ideal circle. Requires precise control at bearing seats and piston ring grooves.</li>
          <li><strong>Cylindricity:</strong> Specifies how much a cylindrical surface can deviate from an ideal cylinder. It simultaneously controls both circularity and straightness as a 3D tolerance.</li>
        </ul>

        <h2>Orientation Tolerances: Angular Accuracy</h2>
        <p>Orientation tolerances control the angular position of a feature relative to a datum reference. There are three main types:</p>
        <ul>
          <li><strong>Parallelism:</strong> Specifies the degree to which a surface or axis must be parallel to a reference datum. A critical parameter for CNC machine slideways and table surfaces.</li>
          <li><strong>Perpendicularity (Squareness):</strong> Specifies how accurately a feature must be positioned at 90° to a reference datum. Directly affects assembly quality at corner joints.</li>
          <li><strong>Angularity:</strong> Specifies how accurately a feature must be positioned at a specific angle to a reference datum. Used for conical surfaces and angled mounting flanges.</li>
        </ul>

        <h2>Position Tolerances: Locational Precision</h2>
        <p>Position tolerances define how much a feature (hole, slot, pin, etc.) can deviate from its nominal location. It is the most powerful and most widely used GD&T tool.</p>
        <ul>
          <li><strong>Position:</strong> Specifies how much an axis or center point can deviate from its ideal location. The tolerance zone is typically cylindrical (for holes) or rectangular (for slots).</li>
          <li><strong>Concentricity:</strong> Controls the distance between two axes. Critical for parts machined in a lathe chuck.</li>
          <li><strong>Symmetry:</strong> Controls the position of a feature's center plane relative to a datum center plane.</li>
        </ul>

        <h2>MMC and LMC: Material Condition Bonus</h2>
        <p>One of GD&T's most powerful concepts is <strong>Material Condition Modifiers</strong>. When specifying a position tolerance for a hole:</p>
        <ul>
          <li><strong>MMC (Maximum Material Condition — Ⓜ):</strong> The tolerance zone is smallest when the hole is at its smallest diameter (maximum material). As the hole is enlarged (through manufacturing variation, honing, etc.), "bonus" tolerance is gained. This is a critical optimization that improves manufacturability.</li>
          <li><strong>LMC (Least Material Condition — Ⓛ):</strong> The tolerance zone is defined when the hole is at its largest diameter (minimum material). Preferred for wall thickness control and sealing applications.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="160" viewBox="0 0 400 160" fill="none">
            <rect x="30" y="40" width="340" height="80" rx="4" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="1"/>
            <circle cx="120" cy="80" r="25" fill="none" stroke="var(--amber)" stroke-width="2"/>
            <circle cx="120" cy="80" r="28" fill="none" stroke="var(--amber)" stroke-width="1" stroke-dasharray="4 2"/>
            <text x="108" y="84" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">MMC</text>
            <circle cx="280" cy="80" r="30" fill="none" stroke="var(--amber)" stroke-width="2"/>
            <circle cx="280" cy="80" r="33" fill="none" stroke="var(--amber)" stroke-width="1" stroke-dasharray="4 2"/>
            <text x="268" y="84" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">LMC</text>
            <path d="M150 80 L248 80" stroke="var(--mist)" stroke-width="1"/>
            <text x="175" y="72" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Bonus tolerance increases →</text>
            <text x="80" y="135" fill="var(--white)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">As the hole grows, position tolerance gains "bonus"</text>
          </svg>
        </div>

        <h2>Runout and Surface Profile</h2>
        <p>Runout tolerances control surface variation as a part rotates. There are two fundamental types:</p>
        <ul>
          <li><strong>Circular Runout:</strong> Controls the total runout of a cylindrical surface relative to a datum axis as the part rotates one full revolution. A critical quality indicator in turning and grinding operations.</li>
          <li><strong>Total Runout:</strong> Controls the total variation along the entire cylindrical surface relative to a datum axis during rotation. Used for high-precision shaft journals and gear mounting surfaces.</li>
        </ul>

        <h2>Practical Application: GD&T in CNC Machining</h2>
        <p>Daily implications of GD&T for CNC operators and quality engineers:</p>
        <ul>
          <li><strong>Machining strategy:</strong> For parts with tight flatness tolerances, roughing passes should precede finishing passes. Datum surfaces are always machined in the first operation.</li>
          <li><strong>Measurement planning:</strong> CMM programs are written according to GD&T callouts. The datum sequence (A → B → C) is the structural backbone of the measurement.</li>
          <li><strong>Accept/reject criteria:</strong> Making rejection decisions based solely on simple ± tolerances without accounting for MMC bonus can unnecessarily scrap perfectly acceptable parts.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="120" viewBox="0 0 400 120" fill="none">
            <rect x="20" y="20" width="360" height="80" rx="4" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1"/>
            <text x="40" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">ISO 1101</text>
            <text x="40" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Fundamental standard for geometric tolerancing</text>
            <text x="220" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">ASME Y14.5</text>
            <text x="220" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">US industry standard, 2018 revision</text>
            <text x="40" y="95" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Both standards express the same geometric principles with different terminology.</text>
          </svg>
        </div>
      `
    },
    {
      id: "art-bolts",
      date: "APRIL 12, 2026",
      tags: ["DYNAMIC STRENGTH", "BOLT DESIGN", "R&D"],
      title: "Dynamic Strength in Threaded Fasteners: Why Bolts Lose Clamp and Fail",
      readTime: "10 Min",
      content: `
        <h2>Tensioning Philosophy & Fastener Dynamics</h2>
        <p>For many engineers, selecting a bolt is simple: pick a thread size from a catalog, and write '10.9 class' next to it. But things change when machinery experiences operational cycles. Why do bolts with high static limits fail instantly under cyclic shear loads?</p>
  
        <h2>1. Golden Rule: A Bolt Is a Spring</h2>
        <p>When you tighten a bolt, you are pulling it into elastic tension. This <strong>preload</strong> acts as a safety buffer. When external forces try to pull the joint apart, most of the dynamic load is absorbed by relieving clamp forces in the mating parts, rather than directly stretching the bolt.</p>
  
        <div class="tech-diagram-wrap">
          <svg width="300" height="150" viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="100" y="20" width="100" height="110" rx="4" fill="var(--ink-2)" stroke="var(--mist)" stroke-width="2"/>
            <line x1="150" y1="10" x2="150" y2="140" stroke="var(--amber)" stroke-width="4" stroke-dasharray="4 2"/>
            <path d="M130 30 C 140 30, 140 40, 150 40 S 160 30, 170 30" stroke="var(--amber)" stroke-width="2" fill="none"/>
            <path d="M130 50 C 140 50, 140 60, 150 60 S 160 50, 170 50" stroke="var(--amber)" stroke-width="2" fill="none"/>
            <path d="M130 70 C 140 70, 140 80, 150 80 S 160 70, 170 70" stroke="var(--amber)" stroke-width="2" fill="none"/>
            <text x="10" y="80" fill="var(--mist)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="10">SPRING EFFECT</text>
          </svg>
        </div>

        <h2>2. The Joint Diagram: How Forces Distribute</h2>
        <p>The most powerful tool for understanding bolted joint behavior is the <strong>joint diagram</strong>. This diagram plots the elastic deformations of both the bolt and the clamped parts on the same graph:</p>
        <ul>
          <li><strong>Bolt curve (k_b):</strong> The load-deformation curve of the bolt. Its slope represents bolt stiffness. Shorter, thicker bolts are steeper (stiffer).</li>
          <li><strong>Clamped parts curve (k_c):</strong> Represents the combined stiffness of all clamped components. Typically 3-5 times stiffer than the bolt, resulting in a steeper slope.</li>
          <li><strong>Separation point:</strong> The point at which external load reduces the clamp force between parts to zero. Beyond this point, all load transfers to the bolt and the joint is "open".</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="220" viewBox="0 0 400 220" fill="none">
            <line x1="60" y1="190" x2="380" y2="190" stroke="var(--mist)" stroke-width="1"/>
            <line x1="60" y1="190" x2="60" y2="20" stroke="var(--mist)" stroke-width="1"/>
            <text x="190" y="210" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Deformation (δ)</text>
            <text x="20" y="110" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" transform="rotate(-90, 20, 110)">Force (F)</text>
            <path d="M80 180 L250 40" stroke="var(--amber)" stroke-width="2.5"/>
            <path d="M80 180 L320 40" stroke="var(--teal)" stroke-width="2.5"/>
            <text x="260" y="35" fill="var(--amber)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Bolt (k_b)</text>
            <text x="330" y="35" fill="var(--teal)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Parts (k_c)</text>
            <circle cx="160" cy="120" r="4" fill="var(--danger)"/>
            <text x="170" y="118" fill="var(--danger)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Preload (F_i)</text>
            <circle cx="210" cy="70" r="4" fill="var(--white)"/>
            <text x="220" y="68" fill="var(--white)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Separation point</text>
            <path d="M80 180 Q200 160 250 40" stroke="var(--amber)" stroke-width="1" stroke-dasharray="3 3" fill="none"/>
          </svg>
        </div>

        <h2>3. Fatigue: The Invisible Killer</h2>
        <p>The most common failure mode in bolted joints is <strong>fatigue fracture</strong>. Why does a bolt with excellent static strength fail under repeated loading?</p>
        <ul>
          <li><strong>Stress amplitude (σ_a):</strong> The stress variation experienced by the bolt during each load cycle. The higher the preload, the lower the stress amplitude transferred to the bolt from external load changes. This explains why preload is life-saving.</li>
          <li><strong>Mean stress (σ_m):</strong> The average stress level in the bolt over the load cycle. Preload determines this value.</li>
          <li><strong>Goodman diagram:</strong> Evaluates σ_a and σ_m together to predict bolt fatigue life. Staying within the safe zone is the fundamental design objective.</li>
        </ul>

        <h2>4. Why Do Bolts Loosen? — Vibration and Rotation Mechanisms</h2>
        <p>Bolt loosening occurs through two fundamental mechanisms:</p>
        <ul>
          <li><strong>Rotational loosening:</strong> According to Junker's seminal 1969 study, transverse vibration-induced displacement creates a rotational torque on the nut. This mechanism is particularly critical for bolts smaller than M10 and in high-vibration environments (CNC spindle assemblies, compressors).</li>
          <li><strong>Non-rotational loosening:</strong> Preload loss occurs through plastic deformation (relaxation), creep, and thermal expansion-contraction cycles. Particularly pronounced in aluminum components and high-temperature environments.</li>
        </ul>

        <h2>5. Practical Solutions and Design Rules</h2>
        <p>Key strategies for strengthening bolted joints in engineering practice:</p>
        <ul>
          <li><strong>Locking methods:</strong> Spring washers (DIN 127), nylon-insert lock nuts (DIN 985), thread-locking adhesive (Loctite 243/263), and Nord-Lock wedge washer systems. Each has different effectiveness levels depending on the vibration spectrum.</li>
          <li><strong>Proper torquing:</strong> Optimal preload must be achieved through controlled tightening with a torque wrench, hydraulic tensioning, or the turn-of-nut method. Over-torquing causes bolt yielding.</li>
          <li><strong>Increase joint stiffness:</strong> The joint stiffness ratio (Φ = k_b / (k_b + k_c)) should be kept low. Stiffer clamped parts reduce the fraction of external load transferred to the bolt. Wide flange contact area and short bolt length improve this ratio.</li>
          <li><strong>Periodic inspection:\</strong> Critical joints (CNC spindle mounts, press frames) should have periodic torque checks and re-tightening protocols.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="130" viewBox="0 0 400 130" fill="none">
            <rect x="20" y="20" width="360" height="90" rx="4" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1"/>
            <text x="40" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">VDI 2230</text>
            <text x="40" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Systematic bolt calculation standard</text>
            <text x="220" y="50" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">ISO 898-1</text>
            <text x="220" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Mechanical property classes (8.8, 10.9, 12.9)</text>
            <text x="40" y="95" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Using both standards together enables reliable bolt design.</text>
          </svg>
        </div>
      `
    },
    {
      id: "art-3dprint",
      date: "JUNE 24, 2026",
      tags: ["3D PRINTING", "ADDITIVE", "DESIGN"],
      title: "3D Printers and Engineering: A Practical Guide for Designers",
      readTime: "12 Min",
      content: `
        <h2>What Is 3D Printing and Why Does It Matter?</h2>
        <p>In traditional manufacturing (turning, milling, casting), material is removed from a solid block to achieve the desired shape — this is the “subtractive” approach. <strong>Additive Manufacturing (AM)</strong> works on the opposite principle: material is added layer by layer, building the part from scratch. This fundamental difference gives designers geometric freedoms that were previously impossible.</p>

        <p>The importance of 3D printing in industry is growing rapidly. According to the Wohlers Associates 2024 report, the global AM market has exceeded $20 billion. Aerospace, medical, automotive, and tooling sectors are actively integrating this technology into their production workflows. As a mechanical engineer or designer, understanding this technology is no longer “optional” — it is a mandatory competency.</p>

        <h2>Core Printing Technologies</h2>
        <p>While numerous 3D printing technologies exist, the most widely used methods in mechanical engineering and design are:</p>

        <h3>FDM/FFF (Fused Deposition Modeling)</h3>
        <p>The most common and economical method. A thermoplastic filament (PLA, ABS, PETG, Nylon, PC) is melted in a nozzle and deposited layer by layer. Suitable for prototyping, concept validation, and some functional parts. Layer thickness typically ranges from 0.1–0.3 mm.</p>
        <ul>
          <li><strong>Advantages:</strong> Low cost, wide material range, easy accessibility.</li>
          <li><strong>Limitations:</strong> Anisotropic mechanical properties (inter-layer bonding is weak), surface roughness, geometries requiring support structures.</li>
          <li><strong>Typical applications:</strong> Concept models, assembly verification fixtures, visual prototypes.</li>
        </ul>

        <h3>SLA/DLP (Stereolithography / Digital Light Processing)</h3>
        <p>Liquid resin is selectively cured layer by layer using a UV laser or projector. Offers significantly higher surface quality and detail precision than FDM. Typical layer thickness ranges from 0.025–0.1 mm.</p>
        <ul>
          <li><strong>Advantages:</strong> Superior surface finish, fine detail, high accuracy.</li>
          <li><strong>Limitations:</strong> Generally lower mechanical strength (acrylic resins), UV sensitivity, support structures required, post-curing needed.</li>
          <li><strong>Typical applications:</strong> Jewelry molds, dental prosthetics, miniature models, investment casting masters.</li>
        </ul>

        <h3>SLS/SLM (Selective Laser Sintering / Melting)</h3>
        <p>In a powder bed, metal or polymer powder particles are selectively melted or sintered by a laser. This is the most common AM method for producing real functional metal parts. Engineering materials such as titanium (Ti6Al4V), stainless steel (316L, 17-4 PH), Inconel 718, and aluminum (AlSi10Mg) can be used.</p>
        <ul>
          <li><strong>Advantages:</strong> Real engineering materials, complex internal geometries (cooling channels), end-use parts.</li>
          <li><strong>Limitations:</strong> High cost, support structures, powder management, heat treatment required.</li>
          <li><strong>Typical applications:</strong> Aerospace components, implants, injection mold conformal cooling channels, turbine parts.</li>
        </ul>

        <h2>Material Selection: Which Filament/Resin for What?</h2>
        <p>Proper material selection directly determines the functionality of the printed part. Critical material comparison for mechanical engineering applications:</p>

        <table class="article-table">
          <thead>
            <tr><th>Material</th><th>Heat Deflection Temp</th><th>Strength Level</th><th>Typical Use</th></tr>
          </thead>
          <tbody>
            <tr><td>PLA</td><td>Low (deforms at 60°C)</td><td>Low</td><td>Prototyping, visual models</td></tr>
            <tr><td>ABS</td><td>Medium (100°C)</td><td>Medium</td><td>Functional prototypes, fixtures</td></tr>
            <tr><td>PETG</td><td>Medium (80°C)</td><td>Medium</td><td>Mechanical parts, enclosures</td></tr>
            <tr><td>Nylon (PA)</td><td>High (120°C)</td><td>High</td><td>Gears, pulleys, wear parts</td></tr>
            <tr><td>PC (Polycarbonate)</td><td>High (140°C)</td><td>High</td><td>High impact resistance parts</td></tr>
            <tr><td>ASA</td><td>Med-High (100°C)</td><td>High UV</td><td>Outdoor, automotive</td></tr>
            <tr><td>CF-Nylon</td><td>Very High</td><td>Very High</td><td>High rigidity structural parts</td></tr>
          </tbody>
        </table>

        <h2>DFM Rules for Designers (Design for AM)</h2>
        <p>Designing for 3D printing requires different rules than traditional DFM. The following rules directly impact the success of your printed parts:</p>
        <ul>
          <li><strong>Avoid excessive overhangs:</strong> In FDM, overhang angles greater than 45° require support structures. Follow the 45° rule wherever possible or design self-supporting geometries.</li>
          <li><strong>Wall thickness:</strong> Minimum wall thickness should be 2-3× the nozzle diameter (typically ≥0.8 mm for FDM). Walls that are too thin will break during printing or become invisible.</li>
          <li><strong>Fillets and radii:</strong> Sharp internal corners create stress concentrators. Adding a minimum 1 mm radius improves both mechanical strength and print quality.</li>
          <li><strong>Build orientation optimization:</strong> FDM parts are weakest in the Z-axis (between layers). Orient critical load-bearing regions to be printed in the horizontal direction.</li>
          <li><strong>Tolerance planning:</strong> FDM typically provides ±0.2–0.5 mm tolerance. Leave machining stock (0.5–1.0 mm) for precision assembly surfaces.</li>
          <li><strong>Minimize support structures:</strong> Support material increases cost and degrades surface quality. Make geometric optimizations in design to reduce support requirements.</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="180" viewBox="0 0 400 180" fill="none">
            <rect x="30" y="20" width="340" height="140" rx="6" fill="var(--ink-4)" stroke="var(--mist)" stroke-width="1"/>
            <path d="M80 140 L80 60 L160 60 L160 140" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="2"/>
            <path d="M80 60 L120 40 L200 40 L160 60" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1.5"/>
            <path d="M160 60 L200 40 L200 120 L160 140" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="1.5"/>
            <text x="90" y="105" fill="var(--amber)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">45°</text>
            <path d="M80 140 L80 140 L120 100" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="4 2"/>
            <line x1="120" y1="100" x2="80" y2="100" stroke="var(--amber)" stroke-width="1"/>
            <text x="220" y="50" fill="var(--white)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">DFM Rules</text>
            <text x="220" y="70" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• 45° overhang rule</text>
            <text x="220" y="85" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Min wall: 0.8 mm</text>
            <text x="220" y="100" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Radius ≥ 1 mm</text>
            <text x="220" y="115" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Build orientation critical</text>
            <text x="220" y="130" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Leave machining stock</text>
            <text x="220" y="145" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">• Minimize supports</text>
          </svg>
        </div>

        <h2>Integrating 3D Printing with CNC: Hybrid Manufacturing</h2>
        <p>In modern production, 3D printing and CNC machining are not competitors — they are complements. In the <strong>hybrid manufacturing</strong> approach:</p>
        <ul>
          <li><strong>Concept phase:</strong> Rapid prototyping via 3D printing → design validation → physical testing within 24 hours.</li>
          <li><strong>Mold making:</strong> Conformal cooling channels in injection molds are produced by 3D printing, while mold surfaces are finish-machined by CNC. Cooling cycle time decreases by 30-50%.</li>
          <li><strong>Spare parts:</strong> Out-of-stock parts can be produced within days through reverse engineering + 3D printing. In aerospace and defense, this approach dramatically reduces logistics costs.</li>
          <li><strong>Jigs and fixtures:</strong> Custom production line fixtures are 3D printed, with precision contact surfaces finish-machined by CNC.</li>
        </ul>

        <h2>Conclusion: The Designer's New Power</h2>
        <p>3D printing is making geometries that mechanical engineering once called "impossible" now achievable. Interlocking parts, single-piece assemblies, conformal cooling channels, lattice structures — these are all natural advantages of additive manufacturing. However, remember: 3D printing is not a "magic wand." A part designed without understanding material properties, build orientation effects, and tolerance limitations can produce worse results than traditional manufacturing.</p>

        <p>As a designer, what you need to do is view 3D printing not as "an alternative manufacturing method" but as "a tool that changes how you think about design." Use design freedom consciously, invest in material knowledge, and make the prototyping process a natural part of your production workflow.</p>
      `
    },
    {
      id: "art-dfm",
      date: "JULY 15, 2026",
      tags: ["DFM", "MANUFACTURING", "COST"],
      title: "Design for Manufacturing (DFM): The Path to Lower Costs and Guaranteed Success",
      readTime: "14 Min",
      content: `
        <p>Creating a great design when bringing a product idea to life is only one side of the coin. The other side is how this design can be manufactured in the real world with minimum cost and highest quality.</p>
        
        <p>This is exactly where <strong>DFM (Design for Manufacturing)</strong> comes into play. In this article, we discuss the DFM philosophy that serves as a bridge from industrial design to mass production, its advantages, and fundamental principles.</p>

        <h2>1. What is DFM (Design for Manufacturing)?</h2>
        <p>DFM is the philosophy of planning a product while still in the design phase to facilitate, speed up, and reduce the cost of manufacturing processes (machining, injection molding, sheet metal forming, etc.).</p>
        
        <p>In short, DFM is the process of seeking an answer to the question <em>"We designed this, but how will we manufacture it in the workshop/factory?"</em> while the product is still on the computer screen (in CAD environment).</p>

        <div class="tech-diagram-wrap">
          <svg width="400" height="140" viewBox="0 0 400 140" fill="none">
            <rect x="20" y="20" width="360" height="100" rx="6" fill="var(--ink-4)" stroke="var(--amber)" stroke-width="1.5"/>
            <circle cx="80" cy="70" r="25" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="2"/>
            <text x="80" y="65" fill="var(--white)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">CAD</text>
            <text x="80" y="80" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">DESIGN</text>
            <path d="M110 70 L140 70" stroke="var(--amber)" stroke-width="2" marker-end="url(#arrowhead)"/>
            <rect x="150" y="45" width="100" height="50" rx="4" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="2"/>
            <text x="200" y="65" fill="var(--amber)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle" font-weight="bold">DFM</text>
            <text x="200" y="82" fill="var(--mist)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">OPTIMIZATION</text>
            <path d="M255 70 L285 70" stroke="var(--amber)" stroke-width="2" marker-end="url(#arrowhead)"/>
            <polygon points="340,70 320,55 320,85" fill="var(--ink-3)" stroke="var(--amber)" stroke-width="2"/>
            <text x="330" y="65" fill="var(--white)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">PRODUCT</text>
            <text x="330" y="80" fill="var(--amber)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">MANUFACTURING</text>
            <text x="200" y="115" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">DFM: Design → Manufacturability → Success</text>
          </svg>
        </div>

        <h2>2. Why Should Designers and Manufacturers Focus on DFM?</h2>
        <p>Approximately <strong>70% to 80%</strong> of a product's total cost is locked in during the design phase. Changes made after moving to the production line are <strong>10 times more costly</strong> than those made during the design phase.</p>

        <h3>Key Advantages of DFM:</h3>
        <ul>
          <li><strong>Reduces Costs:</strong> Lowers per-part cost by avoiding unnecessary precision, complex geometries, and expensive material selections.</li>
          <li><strong>Shortens Time-to-Market:</strong> Saves time by eliminating surprise errors and revisions during production.</li>
          <li><strong>Improves Quality and Standards:</strong> A part that is easy to manufacture has lower error rates, meaning sustainable quality.</li>
          <li><strong>Facilitates Assembly (DFA):</strong> Optimizes part count to reduce labor time and human errors on the assembly line.</li>
        </ul>

        <table class="article-table">
          <thead>
            <tr><th>Phase</th><th>Change Cost</th><th>Impact</th></tr>
          </thead>
          <tbody>
            <tr><td>Concept Design</td><td>1x (Reference)</td><td>Minimal impact, maximum flexibility</td></tr>
            <tr><td>Detailed Design</td><td>3-5x</td><td>CAD revision required</td></tr>
            <tr><td>Prototype</td><td>10x</td><td>Mold/fixture modification</td></tr>
            <tr><td>Mass Production</td><td>50-100x</td><td>Production stoppage, scrap, recall risk</td></tr>
          </tbody>
        </table>

        <h2>3. Golden DFM Principles</h2>
        <p>The following rules should be considered at the design table for a successful DFM process:</p>

        <h3>1. Reduce Part Count (Simplicity is the Ultimate Sophistication)</h3>
        <p>The fewer parts in a product, the less inventory, less assembly time, and less risk of errors. Design integrated parts with multiple functions whenever possible.</p>
        
        <p><strong>Example:</strong> Instead of a 10-screw assembly, you can reduce assembly time by 80% using snap-fit or single-piece flexible design.</p>

        <h3>2. Use Standard Parts</h3>
        <p>Instead of designing custom bolts, nuts, or bearings, prefer standard (off-the-shelf) components readily available in the market. This directly reduces supply chain risks and costs.</p>
        
        <p><strong>Practical Rule:</strong> For every custom part, ask yourself "Can I replace this with a standard part?"</p>

        <h3>3. Optimize Tolerances (Avoid Unnecessary Precision)</h3>
        <p>The mindset of "everything should be micron-level precise" geometrically increases manufacturing costs. Use tight tolerances only on critical functional surfaces; stick to standard machining tolerances for other areas.</p>
        
        <div class="tech-diagram-wrap">
          <svg width="400" height="120" viewBox="0 0 400 120" fill="none">
            <rect x="20" y="20" width="360" height="80" rx="4" fill="var(--ink-3)" stroke="var(--mist)" stroke-width="1"/>
            <text x="40" y="45" fill="var(--danger)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">WRONG:</text>
            <text x="120" y="45" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">All surfaces ±0.01 mm</text>
            <text x="280" y="45" fill="var(--danger)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">→ Cost: 100%</text>
            <text x="40" y="70" fill="var(--terminal-green)" font-size="11" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-weight="bold">CORRECT:</text>
            <text x="120" y="70" fill="var(--mist)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Critical surface ±0.01 mm, others ±0.1 mm</text>
            <text x="280" y="70" fill="var(--terminal-green)" font-size="10" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">→ Cost: 35%</text>
            <text x="40" y="95" fill="var(--amber)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Rule: Tighten tolerances only where function requires!</text>
          </svg>
        </div>

        <h3>4. Material and Manufacturing Method Compatibility</h3>
        <p>Ensure that the selected material is compatible with the manufacturing method (CNC, 3D Printing, Injection Molding). For example, avoid leaving deep and sharp internal corners for a part to be machined on CNC, because rotary cutting tools (end mills) naturally leave radii.</p>
        
        <p><strong>DFM tips for CNC:</strong></p>
        <ul>
          <li>Minimum radius in internal corners: At least 25% of cutter diameter</li>
          <li>Depth/width ratio: Try not to exceed 4:1</li>
          <li>Thin walls: Min. 0.8 mm for aluminum, min. 1.5 mm for steel</li>
        </ul>

        <h2>4. "Concurrent Engineering" for DFM Success</h2>
        <p>DFM should not be viewed merely as a checklist. The most efficient results are obtained through <strong>Concurrent Engineering</strong>, where design engineers, manufacturing managers, and procurement teams work together from the very beginning of the project.</p>
        
        <p><strong>Benefits of Concurrent Engineering:</strong></p>
        <ul>
          <li>Early problem detection: Manufacturing issues are resolved at the CAD stage</li>
          <li>Supply chain optimization: Material selection is coordinated with the procurement team</li>
          <li>Fast decision-making: Interdisciplinary communication delays are eliminated</li>
        </ul>

        <div class="tech-diagram-wrap">
          <svg width="400" height="160" viewBox="0 0 400 160" fill="none">
            <circle cx="200" cy="80" r="60" fill="var(--ink-4)" stroke="var(--amber)" stroke-width="2"/>
            <text x="200" y="75" fill="var(--amber)" font-size="12" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle" font-weight="bold">DFM</text>
            <text x="200" y="92" fill="var(--mist)" font-size="9" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">CENTER</text>
            <circle cx="200" cy="30" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="200" y="34" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">DESIGN</text>
            <circle cx="260" cy="80" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="260" y="84" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">MANUF.</text>
            <circle cx="200" cy="130" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="200" y="134" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">PROCUREMENT</text>
            <circle cx="140" cy="80" r="20" fill="var(--ink-3)" stroke="var(--terminal-green)" stroke-width="1.5"/>
            <text x="140" y="84" fill="var(--white)" font-size="7" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">QUALITY</text>
            <line x1="200" y1="50" x2="200" y2="60" stroke="var(--amber)" stroke-width="1"/>
            <line x1="240" y1="80" x2="220" y2="80" stroke="var(--amber)" stroke-width="1"/>
            <line x1="200" y1="110" x2="200" y2="120" stroke="var(--amber)" stroke-width="1"/>
            <line x1="160" y1="80" x2="180" y2="80" stroke="var(--amber)" stroke-width="1"/>
            <text x="200" y="155" fill="var(--amber)" font-size="8" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" text-anchor="middle">Concurrent Engineering: All teams involved early</text>
          </svg>
        </div>

        <h2>Conclusion: Get Ahead in Competition</h2>
        <p>In today's market, speed and cost advantage are everything. Approaching your designs with a DFM perspective gives your company both financial strength and elevates your engineering quality to global standards.</p>
        
        <p><strong>Remember:</strong> The best design is not just the one that looks perfect on the computer; it's the one that comes off the production line with minimum waste and maximum efficiency.</p>
        
        <p>Start asking the question <em>"How will we manufacture this?"</em> from the moment you draw the first line in your next project!</p>
      `
    }
  ]
};

const architectureNodes = {
  machine: {tr:{title:'Makine Gövdesi',desc:'Taban, kolon, gantri ve muhafaza; eksen rijitliği, termal davranış ve titreşim performansının temelini oluşturur.',specs:[['ROL','LOAD PATH'],['FOCUS','RIGIDITY']]},en:{title:'Machine Structure',desc:'Base, frame and enclosure form the load path that governs axis rigidity, thermal behavior and vibration performance.',specs:[['ROLE','LOAD PATH'],['FOCUS','RIGIDITY']]}},
  x: {tr:{title:'X Ekseni',desc:'Lineer eksen konumlamayı sağlar. Ray, araba, vidalı mil ve tahrik mekanizması birlikte değerlendirilir.',specs:[['MOTION','LINEAR'],['CHECK','STIFFNESS']]},en:{title:'X Axis',desc:'Provides linear positioning. Guideways, carriage, ballscrew and drive mechanics should be evaluated as one chain.',specs:[['MOTION','LINEAR'],['CHECK','STIFFNESS']]}},
  y: {tr:{title:'Y Ekseni / Kılavuz',desc:'Gantry veya tabla hareketinin temel taşıyıcısıdır; geometrik doğruluk ve yapısal rijitlik doğrudan sonuçları etkiler.',specs:[['MOTION','LINEAR'],['RISK','GEOMETRY']]},en:{title:'Y Axis / Guideway',desc:'The primary support for gantry or table travel; geometry and structural stiffness directly affect machine accuracy.',specs:[['MOTION','LINEAR'],['RISK','GEOMETRY']]}},
  z: {tr:{title:'Z Ekseni / Spindle',desc:'Kesici takımın çalışma yönünü ve işleme kuvvetlerini taşır. Rulmanlama, spindle gövdesi ve eksen rijitliği birlikte ele alınır.',specs:[['MOTION','LINEAR'],['LOAD','CUTTING FORCE']]},en:{title:'Z Axis / Spindle',desc:'Carries the cutting direction and machining loads. Bearing arrangement, spindle body and axis stiffness are coupled design variables.',specs:[['MOTION','LINEAR'],['LOAD','CUTTING FORCE']]}},
  table: {tr:{title:'Tabla / Fikstür',desc:'İş parçasını taşır ve proses kuvvetlerini makine gövdesine aktarır. Fikstürleme de sistem rijitliğinin parçasıdır.',specs:[['INTERFACE','WORKPIECE'],['LOAD','PROCESS']]},en:{title:'Work Table / Fixture',desc:'Supports the workpiece and transfers process loads into the machine structure. Fixturing is part of system stiffness.',specs:[['INTERFACE','WORKPIECE'],['LOAD','PROCESS']]}},
  a: {tr:{title:'A Ekseni',desc:'Döner eksen, lineer eksenlerle birlikte gerçek kinematik zincirin bir parçasıdır. Limit, backlash ve taşıma kapasitesi kritiktir.',specs:[['TYPE','ROTARY'],['CHECK','BACKLASH']]},en:{title:'A Axis',desc:'A rotary axis becomes part of the full kinematic chain. Limits, backlash and load capacity are key design variables.',specs:[['TYPE','ROTARY'],['CHECK','BACKLASH']]}},
  b: {tr:{title:'B Ekseni',desc:'Tabla veya kafa eğim hareketiyle takım yönelimini genişletir. Eksen merkezi, kablo yönetimi ve kinematik doğruluk önemlidir.',specs:[['TYPE','TILT'],['CHECK','KINEMATICS']]},en:{title:'B Axis',desc:'Tilt motion expands tool orientation. Pivot geometry, cable management and kinematic accuracy become critical.',specs:[['TYPE','TILT'],['CHECK','KINEMATICS']]}},
  cnc: {tr:{title:'CNC Kontrolörü',desc:'Takım yolunu zaman tabanlı hareket komutlarına dönüştürür; interpolasyon ve makine koordinasyonu burada gerçekleşir.',specs:[['LAYER','NC / PLC'],['OUTPUT','MOTION COMMAND']]},en:{title:'CNC Controller',desc:'Converts programmed paths into time-based motion commands. Interpolation and machine coordination happen here.',specs:[['LAYER','NC / PLC'],['OUTPUT','MOTION COMMAND']]}},
  drive: {tr:{title:'Servo Sürücüler',desc:'Kontrolör komutlarını motor akımına ve torkuna çevirir. Akım, hız ve pozisyon çevrimleri dinamik davranışı belirler.',specs:[['LOOP','CURRENT / SPEED'],['OUTPUT','TORQUE']]},en:{title:'Servo Drives',desc:'Translate controller commands into motor current and torque. Current, speed and position loops define dynamic response.',specs:[['LOOP','CURRENT / SPEED'],['OUTPUT','TORQUE']]}},
  feedback: {tr:{title:'Geri Besleme',desc:'Encoder veya lineer cetvel ile gerçek pozisyon ölçülür. Komut ile gerçek hareket arasındaki fark kapalı çevrimde düzeltilir.',specs:[['SENSOR','ENCODER / SCALE'],['LOOP','CLOSED']]},en:{title:'Feedback',desc:'Encoders or scales measure actual position. Closed-loop control uses that error to correct commanded motion.',specs:[['SENSOR','ENCODER / SCALE'],['LOOP','CLOSED']]}},
  motor: {tr:{title:'Servo Motor / Aktarma',desc:'Motor, kaplin ve vidalı mil; elektriksel komutu mekanik harekete dönüştüren aktarma zinciridir.',specs:[['CHAIN','MOTOR → SCREW'],['CHECK','TORQUE']]},en:{title:'Servo Motor / Drive Train',desc:'Motor, coupling and ballscrew form the mechanical transmission chain that converts electrical command into motion.',specs:[['CHAIN','MOTOR → SCREW'],['CHECK','TORQUE']]}},
  process: {tr:{title:'İşleme Prosesi',desc:'Kesme kuvvetleri, malzeme davranışı, takım ve proses parametreleri makine mimarisine dış yük ve bozucu etki getirir.',specs:[['LOAD','CUTTING'],['DISTURBANCE','PROCESS']]},en:{title:'Machining Process',desc:'Cutting forces, material behavior, tooling and process parameters introduce external loads and disturbances to the machine.',specs:[['LOAD','CUTTING'],['DISTURBANCE','PROCESS']]}}
};

const decisionData = {
  tr: [
    {
      id:'axis-layout', cat:'architecture', num:'01', year:'SYSTEM DESIGN',
      title:'5 Eksen Kinematiği: Döner Kafa mı, Döner Tabla mı?',
      summary:'Aynı işleme kabiliyetini farklı kinematik mimarilerle elde etmenin; rijitlik, erişim, hareketli kütle, kablo yönetimi ve bakım üzerinden karşılaştırılması.',
      tags:['5 AXIS','KINEMATICS','RIGIDITY','ACCESS'],
      alternatives:[
        {id:'head', label:'DÖNER KAFA', desc:'Takım tarafında döner eksenler'},
        {id:'table', label:'DÖNER TABLA', desc:'İş parçası tarafında döner eksenler'},
        {id:'hybrid', label:'HİBRİT', desc:'Dönüş fonksiyonunun iki tarafa dağıtılması'}
      ],
      comparison:[
        {criterion:'Rijitlik', basis:'Kesme yükleri altında takım–iş parçası zinciri', values:{head:8.5,table:8.8,hybrid:8.6}, best:'table', note:'Takım ucuna yakın hareketli döner kütlenin etkisi kritik.'},
        {criterion:'Erişim', basis:'Açılı yüzeylerde takım yönlendirme esnekliği', values:{head:9.2,table:7.8,hybrid:8.8}, best:'head', note:'Takım yönünü doğrudan değiştirmek bazı geometrilerde avantaj sağlar.'},
        {criterion:'Kablo yönetimi', basis:'Enerji zinciri ve döner bağlantı karmaşıklığı', values:{head:7.4,table:8.0,hybrid:6.9}, best:'table', note:'Döner eksenin kablo rotası ve servis döngüsü ayrıca tasarlanmalıdır.'},
        {criterion:'Bakım', basis:'Servis erişimi, döner grup ve parça değişimi', values:{head:7.8,table:8.5,hybrid:7.1}, best:'table', note:'Bakım üstünlüğü makinenin fiziksel yerleşimine bağlıdır.'}
      ],
      steps:[
        ['01','PROBLEM','5 eksenli işleme kabiliyeti gerekiyor; ancak eksen sayısı tek başına doğru kinematiği belirlemez.','8.7'],
        ['02','KRİTERLER','Rijitlik, erişim, hareketli kütle, kablo yönetimi, bakım ve toplam sistem riski birlikte değerlendirilir.','9.1'],
        ['03','ALTERNATİFLER','Döner kafa, döner tabla ve hibrit mimari aynı fonksiyon üzerinden karşılaştırılır.','8.8'],
        ['04','KARAR','Parça geometrisi, stroklar, hız/ivme hedefleri ve bakım felsefesine göre en düşük toplam riski veren mimari seçilir.','9.2']
      ],
      verdict:'Bu kararın evrensel bir kazananı yoktur. Aynı 5 eksen kabiliyeti için doğru seçim, makinenin geometrisi ve dinamik hedefleri ile servis yaklaşımının birlikte değerlendirilmesine bağlıdır.'
    },
    {
      id:'servo-drive', cat:'motion', num:'02', year:'MOTION SYSTEM',
      title:'Servo Tork Rezervi: Nominal Değerle Yetinmeli miyim?',
      summary:'Servo boyutlandırmasını yalnızca nominal torkla değil; pik yük, ivmelenme, termal çalışma, maliyet ve emniyet rezerviyle karşılaştıran karar çerçevesi.',
      tags:['SERVO','TORQUE','ACCELERATION','SAFETY'],
      alternatives:[
        {id:'nominal', label:'NOMİNAL BOYUT', desc:'Gereksinimi karşılayan minimum seçim'},
        {id:'balanced', label:'DENGELİ REZERV', desc:'Pik ve sürekli çalışma için kontrollü marj'},
        {id:'high', label:'YÜKSEK REZERV', desc:'Daha yüksek dinamik kapasite, daha fazla maliyet'}
      ],
      comparison:[
        {criterion:'Pik tork marjı', basis:'İvme ve anlık yük değişimlerine karşı kapasite', values:{nominal:7.1,balanced:9.2,high:9.8}, best:'high', note:'Rezerv arttıkça pik yükte güvenlik payı artar; fakat boyutlandırma büyür.'},
        {criterion:'Termal uygunluk', basis:'Sürekli çevrimde motorun çalışma noktası', values:{nominal:8.4,balanced:9.1,high:8.3}, best:'balanced', note:'Gereğinden büyük motor her durumda daha iyi termal sonuç vermez.'},
        {criterion:'Maliyet / hacim', basis:'Motor, drive, pano alanı ve toplam sistem maliyeti', values:{nominal:9.2,balanced:8.5,high:6.8}, best:'nominal', note:'Rezervin teknik faydası gerçek çevrim ihtiyacıyla orantılı olmalıdır.'},
        {criterion:'Dinamik risk', basis:'Hızlı çevrimde tork doyumu ve takip hatası riski', values:{nominal:7.0,balanced:9.1,high:9.6}, best:'high', note:'Özellikle yüksek ivmeli eksenlerde rezerv dinamik marj sağlar.'}
      ],
      steps:[
        ['01','PROBLEM','Aynı yükü taşıyan iki eksen, farklı çevrim sürelerinde çok farklı motor tork ihtiyaçlarına sahip olabilir.','8.5'],
        ['02','HESAP','Statik yük, ivme torku, sürtünme, vida verimi ve çalışma çevrimi birlikte modellenir.','9.2'],
        ['03','REZERV','Pik ve sürekli çalışma noktaları ayrı kontrol edilir; yalnızca katalogdaki nominal değer karşılaştırılmaz.','9.4'],
        ['04','KARAR','Amaç en büyük motoru seçmek değil; çevrimi gerekli dinamik ve termal rezervle karşılayan en dengeli çözümü bulmaktır.','9.3']
      ],
      verdict:'Doğru soru “motor kaç Nm?” değil; “gerçek tork-zaman profilini gerekli pik ve sürekli çalışma rezerviyle güvenli biçimde karşılıyor mu?” sorusudur.'
    },
    {
      id:'frame-process', cat:'manufacturing', num:'03', year:'MANUFACTURING',
      title:'Kaynaklı Gövde mi, Döküm Gövde mi?',
      summary:'CNC gövdesinde kaynaklı, döküm ve hibrit seçenekleri rijitlik, sönümleme, üretilebilirlik, yatırım ve ölçeklenebilirlik açısından aynı tabloda karşılaştırmak.',
      tags:['STRUCTURE','WELDED','CASTING','DFM'],
      alternatives:[
        {id:'welded', label:'KAYNAKLI', desc:'Kaynaklı çelik / profil yapı'},
        {id:'cast', label:'DÖKÜM', desc:'Döküm gövde / döküm ana yapı'},
        {id:'hybrid', label:'HİBRİT', desc:'Kaynaklı taşıyıcı + döküm kritik modüller'}
      ],
      comparison:[
        {criterion:'Rijitlik', basis:'Kesme yüklerinde statik ve dinamik deformasyon', values:{welded:8.0,cast:9.1,hybrid:8.7}, best:'cast', note:'Geometri, kesit sürekliliği ve bağlantı detayları sonucu belirler; yalnızca proses adı yetmez.'},
        {criterion:'Sönümleme', basis:'Makine titreşimlerini bastırma kabiliyeti', values:{welded:7.0,cast:9.2,hybrid:8.5}, best:'cast', note:'Yüksek sönümleme gereken uygulamalarda dökümün malzeme ve geometri avantajı değerlendirilebilir.'},
        {criterion:'Üretilebilirlik', basis:'Tedarik, kaynak, işleme ve prototip çevikliği', values:{welded:9.0,cast:7.0,hybrid:8.4}, best:'welded', note:'Düşük adetli ve hızlı revizyonlu projelerde kaynaklı yapı avantajlı olabilir.'},
        {criterion:'Ölçeklenebilirlik', basis:'Yeni makine boyutlarına ve ürün ailesine uyarlama', values:{welded:8.9,cast:7.4,hybrid:8.6}, best:'welded', note:'Döküm yaklaşımında yeni kalıp ve döküm altyapısı daha fazla ön yatırım gerektirebilir.'},
        {criterion:'İlk yatırım', basis:'Kalıp, tedarik, kaynak ve işleme hazırlıkları', values:{welded:8.8,cast:6.6,hybrid:7.7}, best:'welded', note:'Seri hacim arttıkça ekonomik denge değişebilir.'}
      ],
      steps:[
        ['01','İHTİYAÇ','Gövde seçimi makinenin dinamik davranışını, üretim süresini, yatırımını ve servis yaklaşımını birlikte etkiler.','8.7'],
        ['02','ALTERNATİFLER','Kaynaklı yapı, döküm yapı ve hibrit yaklaşım aynı teknik kriterlerle karşılaştırılır.','9.0'],
        ['03','DOĞRULAMA','FEA, modal davranış, kaynak sonrası gerilim giderme, işleme referansları ve montaj ölçüm planı birlikte ele alınır.','9.3'],
        ['04','KARAR','Makinenin yük spektrumu, üretim adedi, hedef sönümleme ve fabrika yetkinliği dikkate alınarak seçim yapılır.','9.2']
      ],
      verdict:'“Kaynaklı mı döküm mü?” tek başına doğru soru değildir. Doğru karar; yük spektrumu, dinamik davranış, üretim hacmi, tedarik kabiliyeti, maliyet ve ürün ailesi stratejisinin birlikte değerlendirilmesiyle verilir.'
    }
  ],
  en: [
    {
      id:'axis-layout', cat:'architecture', num:'01', year:'SYSTEM DESIGN',
      title:'5-Axis Kinematics: Rotary Head or Rotary Table?',
      summary:'Comparing alternative 5-axis kinematic architectures through rigidity, access, moving mass, cable management and serviceability.',
      tags:['5 AXIS','KINEMATICS','RIGIDITY','ACCESS'],
      alternatives:[
        {id:'head', label:'ROTARY HEAD', desc:'Rotary axes on the tool side'},
        {id:'table', label:'ROTARY TABLE', desc:'Rotary axes on the workpiece side'},
        {id:'hybrid', label:'HYBRID', desc:'Rotary function distributed across both sides'}
      ],
      comparison:[
        {criterion:'Rigidity', basis:'Tool–workpiece structural chain under cutting load', values:{head:8.5,table:8.8,hybrid:8.6}, best:'table', note:'The effect of moving rotary mass close to the tool tip is critical.'},
        {criterion:'Access', basis:'Tool orientation flexibility on angled surfaces', values:{head:9.2,table:7.8,hybrid:8.8}, best:'head', note:'Direct tool-orientation control can benefit some geometries.'},
        {criterion:'Cable management', basis:'Energy chain and rotary connection complexity', values:{head:7.4,table:8.0,hybrid:6.9}, best:'table', note:'Cable routing and service loops must be designed together with the rotary axis.'},
        {criterion:'Maintenance', basis:'Service access, rotary group and part replacement', values:{head:7.8,table:8.5,hybrid:7.1}, best:'table', note:'Maintenance advantage depends strongly on the physical machine layout.'}
      ],
      steps:[
        ['01','PROBLEM','5-axis machining capability is required; however, axis count alone does not determine the right kinematics.','8.7'],
        ['02','CRITERIA','Rigidity, access, moving mass, cable management, serviceability and total system risk are evaluated together.','9.1'],
        ['03','ALTERNATIVES','Rotary head, rotary table and hybrid architectures are compared against the same function.','8.8'],
        ['04','DECISION','The architecture with the lowest total risk is selected based on part geometry, strokes, speed/acceleration targets and service philosophy.','9.2']
      ],
      verdict:'There is no universal winner. The correct 5-axis architecture depends on machine geometry, dynamic targets and the service strategy taken together.'
    },
    {
      id:'servo-drive', cat:'motion', num:'02', year:'MOTION SYSTEM',
      title:'Servo Torque Reserve: Is the Nominal Value Enough?',
      summary:'A servo sizing framework comparing peak load, acceleration, thermal operation, cost and reserve rather than nominal torque alone.',
      tags:['SERVO','TORQUE','ACCELERATION','SAFETY'],
      alternatives:[
        {id:'nominal', label:'NOMINAL SIZE', desc:'Minimum selection meeting the requirement'},
        {id:'balanced', label:'BALANCED RESERVE', desc:'Controlled margin for peak and continuous duty'},
        {id:'high', label:'HIGH RESERVE', desc:'Higher dynamic capacity at higher system cost'}
      ],
      comparison:[
        {criterion:'Peak torque margin', basis:'Capacity against acceleration and transient load changes', values:{nominal:7.1,balanced:9.2,high:9.8}, best:'high', note:'More reserve increases peak-load margin, but also increases sizing.'},
        {criterion:'Thermal fit', basis:'Motor operating point during the continuous duty cycle', values:{nominal:8.4,balanced:9.1,high:8.3}, best:'balanced', note:'An oversized motor is not automatically the best thermal solution.'},
        {criterion:'Cost / envelope', basis:'Motor, drive, cabinet space and total system cost', values:{nominal:9.2,balanced:8.5,high:6.8}, best:'nominal', note:'The technical value of extra reserve should match the real cycle demand.'},
        {criterion:'Dynamic risk', basis:'Torque saturation and following-error risk during fast cycles', values:{nominal:7.0,balanced:9.1,high:9.6}, best:'high', note:'Reserve can create useful dynamic margin on high-acceleration axes.'}
      ],
      steps:[
        ['01','PROBLEM','Two axes carrying the same load can require very different motor torque profiles because of cycle time and acceleration.','8.5'],
        ['02','CALCULATION','Static load, acceleration torque, friction, screw efficiency and duty cycle are modeled together.','9.2'],
        ['03','RESERVE','Peak and continuous operating points are checked separately instead of comparing catalogue nominal torque alone.','9.4'],
        ['04','DECISION','The objective is not the largest motor; it is the most balanced solution that meets the cycle with sufficient dynamic and thermal reserve.','9.3']
      ],
      verdict:'The right question is not “How many Nm is the motor?” but “Does it safely cover the real torque-time profile with the required peak and continuous reserve?”'
    },
    {
      id:'frame-process', cat:'manufacturing', num:'03', year:'MANUFACTURING',
      title:'Welded Frame or Cast Frame?',
      summary:'Comparing welded, cast and hybrid CNC structures through rigidity, damping, manufacturability, investment and scalability in one decision matrix.',
      tags:['STRUCTURE','WELDED','CASTING','DFM'],
      alternatives:[
        {id:'welded', label:'WELDED', desc:'Welded steel / profile structure'},
        {id:'cast', label:'CAST', desc:'Cast frame / cast primary structure'},
        {id:'hybrid', label:'HYBRID', desc:'Welded carrier + cast critical modules'}
      ],
      comparison:[
        {criterion:'Rigidity', basis:'Static and dynamic deformation under cutting load', values:{welded:8.0,cast:9.1,hybrid:8.7}, best:'cast', note:'Geometry, section continuity and joint details govern the outcome; process name alone is insufficient.'},
        {criterion:'Damping', basis:'Ability to suppress machine vibration', values:{welded:7.0,cast:9.2,hybrid:8.5}, best:'cast', note:'Cast construction may offer material and geometry advantages where high damping is critical.'},
        {criterion:'Manufacturability', basis:'Supplier availability, welding, machining and prototype agility', values:{welded:9.0,cast:7.0,hybrid:8.4}, best:'welded', note:'Welded structures can be advantageous for low-volume, rapidly changing projects.'},
        {criterion:'Scalability', basis:'Adapting to new machine sizes and product families', values:{welded:8.9,cast:7.4,hybrid:8.6}, best:'welded', note:'Cast approaches can require more upfront tooling and foundry infrastructure for new sizes.'},
        {criterion:'Initial investment', basis:'Tooling, sourcing, welding and machining preparation', values:{welded:8.8,cast:6.6,hybrid:7.7}, best:'welded', note:'The economic balance can change as production volume increases.'}
      ],
      steps:[
        ['01','NEED','Frame selection affects dynamic behavior, production lead time, investment and service strategy together.','8.7'],
        ['02','ALTERNATIVES','Welded, cast and hybrid structures are compared against the same technical criteria.','9.0'],
        ['03','VALIDATION','FEA, modal behavior, post-weld stress relief, machining datums and assembly metrology are considered together.','9.3'],
        ['04','DECISION','The choice is based on load spectrum, production volume, damping target and factory capability.','9.2']
      ],
      verdict:'“Welded or cast?” is not the complete engineering question. The correct decision combines load spectrum, dynamics, production volume, supply capability, cost and product-family strategy.'
    }
  ]
};

const philosophyData = {
  tr: [
    {no:'01', kicker:'PROBLEM TANIMI', title:'Önce doğru problemi tanımlarım', text:'Tasarım çözümüne başlamadan önce gerçek üretim, performans ve kullanıcı ihtiyacını sistem seviyesinde sınırlarım.', cards:[['SİSTEM SINIRI','Girdi, çıktı ve kritik kısıtları netleştir.'],['FONKSİYON','Parçanın değil, sistemin neyi başarması gerektiğini tanımla.'],['RİSK','En pahalı varsayımı en erken aşamada görünür yap.'],['HEDEF','Başarı kriterini ölçülebilir hale getir.']]},
    {no:'02', kicker:'MÜHENDİSLİK KARARI', title:'Alternatifleri kriterlerle elerim', text:'“Bence böyle” yerine; rijitlik, erişim, maliyet, üretilebilirlik, bakım ve doğrulanabilirlik gibi kriterlerle seçenekleri karşılaştırırım.', cards:[['ALTERNATİF','En az iki uygulanabilir seçenek çıkar.'],['KRİTER','Kararı etkileyen teknik kriterleri ağırlıklandır.'],['TRADE-OFF','Bir kazanımın hangi bedelle geldiğini görünür kıl.'],['KARAR','Neden seçildiğini kayıt altına al.']]},
    {no:'03', kicker:'DOĞRULAMA', title:'Varsayımı doğrularım', text:'Hesap, tolerans analizi, simülasyon veya prototip testi ile kritik varsayımları mümkün olan en erken noktada doğrularım.', cards:[['HESAP','İlk mertebe fiziksel kontrol.'],['SİMÜLASYON','Kritik davranışları daha üretmeden incele.'],['ÖLÇÜM','Gerçek sistemden veri topla.'],['KAPAT','Model ile saha arasındaki farkı tekrar tasarıma taşı.']]},
    {no:'04', kicker:'ÜRETİLEBİLİRLİK', title:'Üretilebilir olmayan doğruluk istemem', text:'Fonksiyon gerektirmeyen aşırı hassasiyetin maliyetini sorgular; kritik yüzeylerde gerekli doğruluğu korurken üretim yöntemini tasarımın başına dahil ederim.', cards:[['FONKSİYON','Toleransı gerçekten ihtiyaç varsa sıkılaştır.'],['PROSES','İmalat kabiliyetini erken dikkate al.'],['STANDARD','Özel parça yerine standart çözümü sorgula.'],['MALİYET','Teknik kazancı toplam ürün maliyetiyle birlikte değerlendir.']]},
    {no:'05', kicker:'LİDERLİK', title:'Teknik kararı ekip diline dönüştürürüm', text:'İyi mühendislik yalnızca kişisel uzmanlıkla değil, kararların ekip içinde anlaşılır, tekrarlanabilir ve denetlenebilir hale gelmesiyle ölçeklenir.', cards:[['ORTAK DİL','Aynı problemi aynı terminolojiyle konuş.'],['SORUMLULUK','Kararın sahibini ve doğrulama yöntemini netleştir.'],['STANDARD','Tekrarlanan çözümleri kurumsal standarda çevir.'],['ÖĞRENME','Saha geri bildirimini sonraki platforma taşı.']]}
  ],
  en: [
    {no:'01', kicker:'PROBLEM DEFINITION', title:'I define the right problem first', text:'Before designing a solution, I bound the real production, performance, and user need at system level.', cards:[['SYSTEM BOUNDARY','Define inputs, outputs, and critical constraints.'],['FUNCTION','Define what the system must achieve, not only what the part is.'],['RISK','Make the most expensive assumption visible early.'],['TARGET','Turn success criteria into measurable targets.']]},
    {no:'02', kicker:'ENGINEERING DECISION', title:'I eliminate options with criteria', text:'Instead of “I think this is better,” I compare options through rigidity, access, cost, manufacturability, serviceability, and verifiability.', cards:[['ALTERNATIVE','Generate at least two viable options.'],['CRITERIA','Weight the technical criteria driving the decision.'],['TRADE-OFF','Make every benefit and its cost visible.'],['DECISION','Record why the option was selected.']]},
    {no:'03', kicker:'VALIDATION', title:'I validate assumptions', text:'I use calculations, tolerance analysis, simulation, or prototype testing to validate critical assumptions as early as practical.', cards:[['CALCULATION','Start with first-order physical checks.'],['SIMULATION','Study critical behavior before manufacturing.'],['MEASUREMENT','Collect data from the real system.'],['CLOSE THE LOOP','Feed the difference between model and field back into design.']]},
    {no:'04', kicker:'MANUFACTURABILITY', title:'I do not ask for precision without function', text:'I question the cost of unnecessary precision; I protect critical accuracy while bringing manufacturing method into the design from the beginning.', cards:[['FUNCTION','Tighten tolerances only when function requires it.'],['PROCESS','Account for manufacturing capability early.'],['STANDARD','Question whether a standard solution can replace a custom one.'],['COST','Evaluate technical gain together with total product cost.']]},
    {no:'05', kicker:'LEADERSHIP', title:'I turn technical decisions into team language', text:'Engineering scales when decisions become understandable, repeatable, and auditable across the team—not only inside one person’s expertise.', cards:[['COMMON LANGUAGE','Discuss the same problem with the same terminology.'],['OWNERSHIP','Make decision owner and validation method explicit.'],['STANDARD','Turn recurring solutions into organizational standards.'],['LEARNING','Carry field feedback into the next platform.']]}
  ]
};
