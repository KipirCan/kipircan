// ==========================================================================
// 1. AKILLI AÇILIŞ VE OTOMATİK GEÇİŞ (3 Saniye Beklemeli)
// ==========================================================================
window.onload = function() {
    const setupBittiMi = localStorage.getItem('kipircan_setup_tamam');
    const suAnkiSayfa = window.location.pathname;

    // Sadece Giriş sayfasındaysak (index.html) bu kontrolü yap
    if (suAnkiSayfa.includes('index.html') || suAnkiSayfa.endsWith('/')) {
        
        // Eğer kurulum daha önce yapılmışsa:
        if (setupBittiMi === 'true') {
            console.log("KıpırCan hazırlanıyor... 2 saniye sonra modüller açılacak.");
            
            // 2 saniye bekle ve sonra modüllere uçur
            setTimeout(() => {
                window.location.href = "modules.html";
            }, 2000); 

        } else {
            // Eğer kurulum yapılmamışsa hiçbir şey yapma, 
            // kullanıcı "Uygulamayı Başlat" butonuna kendisi bassın.
            console.log("İlk kurulum bekleniyor...");
        }
    }
};

// ==========================================================================
// 2. GİRİŞ SAYFASI BUTON FONKSİYONU
// ==========================================================================
function uygulamayiBaslat() {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    const setupBittiMi = localStorage.getItem('kipircan_setup_tamam');

    if (setupBittiMi === 'true') {
        window.location.href = "modules.html";
    } else if (isStandalone) {
        // Uygulama modundaysa ama kurulum yoksa direkt seçime git
        window.location.href = "setup.html";
    } else {
        // Tarayıcıdaysa önce yükleme rehberini göster (Tavsiye edilen)
        window.location.href = "install-guide.html";
    }
}

// ==========================================================================
// 3. KURULUM SAYFASI (setup.html) FONKSİYONLARI
// ==========================================================================
const siniflar = {
    ilkokul: ["1. Sınıf", "2. Sınıf", "3. Sınıf", "4. Sınıf"],
    ortaokul: ["5. Sınıf", "6. Sınıf", "7. Sınıf", "8. Sınıf"],
    lise: ["Hazırlık", "9. Sınıf", "10. Sınıf", "11. Sınıf", "12. Sınıf"]
};

function kademeSec(kademe) {
    document.getElementById('step-1').classList.add('hidden');
    document.getElementById('step-2').classList.remove('hidden');

    const container = document.getElementById('class-buttons');
    container.innerHTML = ""; 

    siniflar[kademe].forEach(sinif => {
        const btn = document.createElement('button');
        btn.innerText = sinif;
        btn.className = "class-btn";
        btn.onclick = () => {
            localStorage.setItem('secilenSinif', sinif);
            window.location.href = "class-identity.html";
        };
        container.appendChild(btn);
    });
}

function geriGit() {
    document.getElementById('step-2').classList.add('hidden');
    document.getElementById('step-1').classList.remove('hidden');
}

// ==========================================================================
// 4. SINIF KİMLİĞİ KAYDI (Macerayı Başlat Butonu)
// ==========================================================================
function kimlikKaydet() {
    const classInput = document.getElementById('class-name-input');
    const className = classInput.value.trim();

    if (className === "") {
        alert("Sınıfınıza bir ad vermelisiniz!");
        return;
    }

    // ARTIK TEK BİR ANAHTAR KULLANIYORUZ: kipircan_class_name
    localStorage.setItem("kipircan_class_name", className);
    localStorage.setItem('kipircan_setup_tamam', 'true'); 
    
    console.log("Kurulum tamamlandı, sınıf adı kaydedildi: " + className);
    window.location.href = "modules.html";
}

function setupDynamicDuo() {
    // Haftanın rehberlerini belirleyen mevcut mantığını buraya bağla
    // Örnek: const weeklyDuo = getWeeklyDuo(); 
    
    const char1Img = document.getElementById('duo-char-1-img');
    const char1Name = document.getElementById('duo-char-1-name');
    const char2Img = document.getElementById('duo-char-2-img');
    const char2Name = document.getElementById('duo-char-2-name');

    if (char1Img && char2Img) {
        // Burada haftalık mantığına göre resim yollarını güncelle
        // char1Img.src = `images/${weeklyDuo[0].id}.png`;
        // char1Name.innerText = weeklyDuo[0].name;
    }
}

// ==========================================================================
// 5. MODÜL SAYFASI GÖSTERGELERİ
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("selected-class-name");
    
    if (display) {
        // Doğru anahtardan veriyi çekiyoruz
        const className = localStorage.getItem("kipircan_class_name");
        const gradeName = localStorage.getItem("secilenSinif"); // Örn: 8. Sınıf
        
        if (className) {
            // Eğer hem sınıf kademesi hem de özel isim varsa: "8. Sınıf - Yıldızlar"
            display.innerText = gradeName ? `${gradeName} - ${className}` : className;
        } else {
            display.innerText = gradeName || "SINIF SEÇİLMEDİ";
        }
    }
});

// ==========================================================================
// 6. DİĞER YARDIMCI FONKSİYONLAR
// ==========================================================================
function ayarlaraDon() { window.location.href = "setup.html"; }
function anaSayfayaDon() { window.location.href = "setup.html"; }

function modulBaslat(modulTipi) {
    alert(modulTipi.toUpperCase() + " modülü hazırlanıyor!");
}

// Service Worker Kaydı (PWA için)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => console.log('SW Hatası:', err));
}

// TEMA GEÇİŞ FONKSİYONU
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');
    
    // Karanlık modu aç/kapat
    body.classList.toggle('dark-mode');
    
    const isDark = body.classList.contains('dark-mode');
    
    // Hafızaya kaydet
    localStorage.setItem('kipircan_theme', isDark ? 'dark' : 'light');
    
    // İkonu değiştir: Karanlıktaysak Güneş (aydınlanmak için), Aydınlıktaysak Ay (kararmak için)
    if(btn) btn.innerText = isDark ? "☀️" : "🌙";
}

// Sayfa yüklendiğinde hafızayı kontrol et
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('kipircan_theme');
    const btn = document.getElementById('theme-toggle');

    // Eğer hafızada 'light' varsa aydınlık moda geç, yoksa varsayılan karanlık mod
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-mode');
        if(btn) btn.innerText = "🌙";
    } else {
        document.body.classList.add('dark-mode');
        if(btn) btn.innerText = "☀️";
    }
});

// MODÜLLERİ BAŞLATMA FONKSİYONU - ADRES DEFTERİ
function modulBaslat(modulAdi) {
    if (modulAdi === 'egzersiz') {
        window.location.href = 'exercise-selection.html';
    } 
    else if (modulAdi === 'farkindalik') {
        window.location.href = 'farkindalik.html';
    }
    else if (modulAdi === 'iyilik') {
        window.location.href = 'iyilik-zinciri.html';
    }
    else if (modulAdi === 'oyun') {
        window.location.href = 'oyun-rehberi.html';
    }
    else {
        // Eğer henüz kodlamadığımız bir alt kategoriye basılırsa hata vermesin diye
        console.log(modulAdi + " içeriği henüz hazırlanmadı.");
    }
}

// ALT EGZERSİZLERİ BAŞLATMA FONKSİYONU
function startExercise(type) {
    // Seçilen egzersiz tipini (nefes, göz, fiziksel) hafızaya alıp 
    // uygulama sayfasına yönlendirir
    localStorage.setItem('active_exercise', type);
    window.location.href = 'exercise-play.html';
}

// 1. VERİ YÖNETİMİ
let kipirData = JSON.parse(localStorage.getItem('kipir_data')) || {
    stars: 0, xp: 0, streak: 0, lastDate: null, badges: []
};

// 2. GÜNLÜK SERİ (STREAK) KONTROLÜ
function checkDailyStreak() {
    const today = new Date().toLocaleDateString();
    if (kipirData.lastDate !== today) {
        if (kipirData.lastDate) {
            const last = new Date(kipirData.lastDate);
            const diff = Math.ceil(Math.abs(new Date() - last) / (1000 * 60 * 60 * 24));
            kipirData.streak = (diff === 1) ? kipirData.streak + 1 : 1;
        } else { kipirData.streak = 1; }
        kipirData.lastDate = today;
        saveData();
    }
}

// ============================================================
// 1. EGZERSİZ HAVUZLARI (Buradan İstediğin Kadar Ekleme Yapabilirsin)
// ============================================================

const gozHavuzu = [
    { ad: "Sola Sağa Bak", talimat: "Kafanı oynatmadan sadece gözlerini sağa ve sola kaydır.", resim: "goz-sag-sol.gif" },
    { ad: "Yukarı Aşağı", talimat: "Gözlerini tavana ve sonra yere doğru yavaşça hareket ettir.", resim: "goz-ust-alt.gif" },
    { ad: "Daire Çiz", talimat: "Gözlerinle havada büyük bir daire çiz.", resim: "goz-daire.gif" }
];

const nefesHavuzu = [
    { ad: "Balon Nefesi", talimat: "Karnını bir balon gibi şişirerek nefes al, yavaşça bırak.", resim: "nefes-balon.gif" },
    { ad: "Kare Nefes", talimat: "4 saniye al, 4 saniye tut, 4 saniye ver, 4 saniye bekle.", resim: "nefes-kare.gif" }
];

const fizikselHavuzu = [
    { id: "yerinde_kosu", ad: "Yerinde Koşu", talimat: "Dizlerini hafifçe çekerek olduğun yerde koş!", resim: "kosu.gif" },
    { ad: "Gökyüzüne Uzan", talimat: "Hayali bir elmayı toplar gibi yukarı uzan ve esne!", resim: "uzanma.gif" },
    { ad: "Görünmez İp", talimat: "Hayali bir ipin üzerinden atlıyormuş gibi zıpla!", resim: "ip-atlama.gif" }
];

// SES DOSYASI ÇALMA FONKSİYONU
function kipircanSesCal(klasor, dosyaAdi) {
    // Önce çalan başka ses varsa durdur (üst üste binmesinler)
    if (window.currentAudio) {
        window.currentAudio.pause();
        window.currentAudio.currentTime = 0;
    }

    // Yeni ses dosyasının yolu
    const path = `sounds/${klasor}/${dosyaAdi}.mp3`;
    
    const audio = new Audio(path);
    window.currentAudio = audio; // Global değişkene atayalım ki sonra durdurabilelim
    
    audio.play().catch(e => console.log("Ses dosyası bulunamadı veya oynatılamadı:", e));
}

function startInteractiveModule(type) {
    const timerEl = document.getElementById('main-timer');
    const progressEl = document.getElementById('progress');
    const moveTitle = document.getElementById('move-title');
    const moveDesc = document.getElementById('move-desc');
    const mainGif = document.getElementById('main-action-gif');

    // 1. REHBERLERİ VE İSİMLERİ SET ET
    const guides = getCurrentWeeklyGuides();
    document.getElementById('play-guide-kiz').src = `images/${guides.kiz.resim}`;
    document.getElementById('guide-name-left').innerText = guides.kiz.ad;
    
    document.getElementById('play-guide-erkek').src = `images/${guides.erkek.resim}`;
    document.getElementById('guide-name-right').innerText = guides.erkek.ad;

    // 2. İÇERİK VE KLASÖR SEÇİMİ
    let pool = [];
    let subFolder = ""; // Ses klasörün için kategori ismi
    let gifPath = "";

    if (type === 'physical') { 
        pool = fizikselHavuzu; 
        subFolder = "fiziksel"; 
        gifPath = "images/exercises/fiziksel/"; 
    } else if (type === 'eye') { 
        pool = gozHavuzu; 
        subFolder = "goz"; 
        gifPath = "images/exercises/goz/"; 
    } else if (type === 'breath') { 
        pool = nefesHavuzu; 
        subFolder = "nefes"; 
        gifPath = "images/exercises/nefes/"; 
    }

    const move = pool[Math.floor(Math.random() * pool.length)];
    moveTitle.innerText = move.ad.toUpperCase();
    moveDesc.innerText = move.talimat;
    mainGif.src = gifPath + move.resim;

    // --- 🔊 SESLİ KOMUTU BAŞLAT (YENİ SİSTEM) ---
    // Rastgele rehber seçimi (kız veya erkek konuşsun)
    const rehberCinsiyet = Math.random() > 0.5 ? 'kiz' : 'erkek';
    
    // Dosya adı kuralı: hareketID_cinsiyet (Örn: yerinde_kosu_kiz)
    // Not: Havuzundaki nesnelerin 'id' bilgisini kullanıyoruz.
    const sesDosyasi = `${move.id}_${rehberCinsiyet}`;
    
    // Senin yazdığın fonksiyonu çağırıyoruz
    kipircanSesCal(subFolder, sesDosyasi);

    // 3. SAYAÇ MOTORU
    let timeLeft = 30;
    const clock = setInterval(() => {
    // İŞTE KRİTİK SATIR: Eğer duraklatıldıysa hiçbir şey yapma ve geri dön
    if (oyunDuraklatildi) return; 

    timeLeft--;
    if(timerEl) timerEl.innerText = timeLeft;
    if(progressEl) progressEl.style.width = (timeLeft / 30) * 100 + "%";

        // Bitime 3 saniye kala uyarı (Genel ses dosyan varsa)
        if(timeLeft === 3) {
            kipircanSesCal('genel', 'son_uc_saniye'); // sounds/genel/son_uc_saniye.mp3
        }

        if (timeLeft <= 0) {
            clearInterval(clock);
            // Tebrikler sesi
            kipircanSesCal('genel', 'tebrikler'); // sounds/genel/tebrikler.mp3
            finishAndReward();
        }
    }, 1000);
}

// 4. ÖDÜLLENDİRME
function finishAndReward() {
    kipirData.xp += 10;
    // Günlük 1 yıldız sınırı
    const today = new Date().toLocaleDateString();
    if(localStorage.getItem('last_star_date') !== today) {
        kipirData.stars += 1;
        localStorage.setItem('last_star_date', today);
    }
    saveData();
    document.querySelector('.play-stage').innerHTML = "<h1>🌟</h1><h2>HARİKAYDINIZ!</h2>";
    setTimeout(() => window.location.href = 'exercise-selection.html', 3000);
}

function saveData() { localStorage.setItem('kipir_data', JSON.stringify(kipirData)); }
function updateUI() {
    if(document.getElementById('star-total')) document.getElementById('star-total').innerText = kipirData.stars;
    if(document.getElementById('streak-count')) document.getElementById('streak-count').innerText = kipirData.streak;
}

// Sayfa açıldığında UI güncelle
window.addEventListener('DOMContentLoaded', () => { checkDailyStreak(); updateUI(); });

// 1. KARAKTER HAVUZLARI (İstediğin kadar ekleme yapabilirsin)
const kizRehberler = [
    { ad: "KIPIR", resim: "kipir.png" },
    { ad: "YUMİ", resim: "yumi.png" },
    { ad: "SILA", resim: "sila.png" },
    { ad: "PERİ", resim: "peri.png" }
];

const erkekRehberler = [
    { ad: "CAN", resim: "can.png" },
    { ad: "BIPTI", resim: "bipti.png" },
    { ad: "ROBO", resim: "robo.png" },
    { ad: "EGE", resim: "ege.png" }
];

// Haftalık sabit ama rastgele görünen sayı üreteci
function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function haftaninRehberleriniGuncelle() {
    const simdi = new Date();
    const baslangic = new Date(simdi.getFullYear(), 0, 1);
    const haftaSayisi = Math.ceil((((simdi - baslangic) / 86400000) + baslangic.getDay() + 1) / 7);
    const yil = simdi.getFullYear();

    // Hafta ve yılı birleştirerek benzersiz bir 'tohum' oluşturuyoruz
    // Bu sayede her hafta farklı, ama hafta içi her gün aynı sonuç çıkar.
    const tohum = haftaSayisi + yil;

    // Kız ve Erkek rehberler için farklı tohumlar kullanarak rastgeleliği artırıyoruz
    const kizIndex = Math.floor(seededRandom(tohum) * kizRehberler.length);
    const erkekIndex = Math.floor(seededRandom(tohum + 1) * erkekRehberler.length);

    const rehberKiz = kizRehberler[kizIndex];
    const rehberErkek = erkekRehberler[erkekIndex];

    // HTML Güncelleme
    document.getElementById('guide-name-1').innerText = rehberKiz.ad;
    document.getElementById('guide-img-1').src = `images/${rehberKiz.resim}`;

    document.getElementById('guide-name-2').innerText = rehberErkek.ad;
    document.getElementById('guide-img-2').src = `images/${rehberErkek.resim}`;
}

window.addEventListener('DOMContentLoaded', haftaninRehberleriniGuncelle);

// SADECE AYAKTA YAPILAN HAREKETLER
const fizikselHareketler = [
    { ad: "Yerinde Koşu", talimat: "Dizlerini hafifçe çekerek olduğun yerde koş!", resim: "kosu.gif" },
    { ad: "Gökyüzüne Uzan", talimat: "Hayali bir elmayı toplar gibi yukarı uzan ve esne!", resim: "uzanma.gif" },
    { ad: "Omuz Yuvarlama", talimat: "Omuzlarını kulaklarına çek ve geriye doğru yuvarla.", resim: "omuz.gif" },
    { ad: "Çapraz Dokunuş", talimat: "Sağ elinle sol dizine, sol elinle sağ dizine dokun!", resim: "capraz.gif" },
    { ad: "Yüzücü Hareketi", talimat: "Kollarınla havada büyük daireler çiz!", resim: "yuzucu.gif" },
    { ad: "Görünmez İp", talimat: "Hayali bir ipin üzerinden atlıyormuş gibi zıpla!", resim: "ip-atlama.gif" }
];

function getCurrentWeeklyGuides() {
    const simdi = new Date();
    const baslangic = new Date(simdi.getFullYear(), 0, 1);
    const haftaSayisi = Math.ceil((((simdi - baslangic) / 86400000) + baslangic.getDay() + 1) / 7);
    const tohum = haftaSayisi + simdi.getFullYear();

    // Ana sistemdeki aynı algoritmayı kullanıyoruz
    const kizIndex = Math.floor(seededRandom(tohum) * kizRehberler.length);
    const erkekIndex = Math.floor(seededRandom(tohum + 1) * erkekRehberler.length);

    return {
        kiz: kizRehberler[kizIndex],
        erkek: erkekRehberler[erkekIndex]
    };
}

function startPhysicalExercise() {
    // 1. SINIF İSMİ
    const kayitliIsim = localStorage.getItem('selected_class_name') || "Sınıf";
    const bubble = document.querySelector('.left-guide .bubble');
    // DİKKAT: Alttaki satırda ` işareti var!
    if(bubble) bubble.innerText = `Haydi ${kayitliIsim}!`; 

    // 2. REHBERLER
    const guides = getCurrentWeeklyGuides(); 
    const kizImg = document.getElementById('play-guide-kiz');
    const erkekImg = document.getElementById('play-guide-erkek');

    // DİKKAT: Resim yollarında da ` işareti olmalı!
    if (kizImg) kizImg.src = `images/${guides.kiz.resim}`;
    if (erkekImg) erkekImg.src = `images/${guides.erkek.resim}`;

    // 3. HAREKET
    const move = fizikselHareketler[Math.floor(Math.random() * fizikselHareketler.length)];
    document.getElementById('move-title').innerText = move.ad;
    document.getElementById('move-desc').innerText = move.talimat;
    
    const actionImg = document.getElementById('main-action-gif');
    // DİKKAT: Burası da düzeldi!
    if (actionImg) actionImg.src = `images/exercises/${move.resim}`;

    startTimer(30);
}

// Sayfa yüklendiğinde sınıf ismini güncelle
document.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('kipircan_class_name');
    const nameDisplay = document.getElementById('selected-class-name');
    
    if (savedName && nameDisplay) {
        nameDisplay.innerText = savedName.toUpperCase();
    }
});

function saveClassName() {
    const nameInput = document.getElementById('class-name-input');
    if(nameInput) {
        localStorage.setItem('kipircan_class_name', nameInput.value);
        window.location.href = 'modules.html'; // Kayıttan sonra yönlendir
    }
}

let oyunDuraklatildi = false;
let sesSessizde = false;

// 🔊 SES AÇ / KAPAT (İkonlu)
function sesiAcKapat() {
    sesSessizde = !sesSessizde;
    const btn = document.getElementById('mute-btn');
    
    if (sesSessizde) {
        btn.innerHTML = "🔇"; // Sessiz ikonu
        btn.classList.add('active-warn');
        if (window.currentAudio) window.currentAudio.pause();
    } else {
        btn.innerHTML = "🔊"; // Ses açık ikonu
        btn.classList.remove('active-warn');
        if (window.currentAudio && !oyunDuraklatildi) window.currentAudio.play();
    }
}

function durdurDevamEt() {
    oyunDuraklatildi = !oyunDuraklatildi; 
    
    const btn = document.getElementById('play-pause-btn');
    const actionGif = document.getElementById('main-action-gif');

    if (oyunDuraklatildi) {
        // --- DURAKLATMA / KOYULAŞTIRMA MODU ---
        btn.innerHTML = "▶️"; 
        btn.classList.add('active-warn'); 
        if (window.currentAudio) window.currentAudio.pause(); 

        if (actionGif) {
            // brightness(0.2) karakteri %80 oranında karartır
            // grayscale(1) tamamen siyah-beyaz yapar
            // blur(2px) odağı iyice bozar
            actionGif.style.filter = "grayscale(1) brightness(0.2) blur(2px)";
            actionGif.style.transition = "all 0.5s ease"; // Geçişi biraz daha yumuşattık
        }
    } else {
        // --- OYNATMA / CANLANMA MODU ---
        btn.innerHTML = "⏸️"; 
        btn.classList.remove('active-warn');
        if (window.currentAudio && !sesSessizde) window.currentAudio.play();

        if (actionGif) {
            // Filtreleri tamamen kaldırıp eski canlılığına döndürür
            actionGif.style.filter = "none";
        }
    }
}