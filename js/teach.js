// Ders anlatımları ve tel şeridi. {C}, {D}… seçili nota adına çevrilir
'use strict';
const TX = {
  '0-0': [
    [
      'Tiz, ince ve yüksek ses demek. Pes, kalın ve alçak ses.',
      'Gitarda aynı telde gövdeye doğru gittikçe ses tizleşir, sapın ucuna doğru gittikçe pesleşir.',
    ],
    'İlk sesi içinden sürdür. İkinci ses gelince sesini yukarı mı çekmen gerekti, aşağı mı?',
    [
      ['Tizleşti', [0, 7]],
      ['Pesleşti', [7, 0]],
    ],
  ],
  '0-1': [
    [
      'Gitarda yan yana iki perde arasındaki mesafeye yarım ses denir. İki perde bir tam ses eder.',
      'Bu derste sesler en çok iki perde uzakta. Bazen de hiç değişmiyor.',
    ],
    'Aynı nota tekrarlanınca hiçbir gerilim olmaz. En küçük kıpırdanma bile varsa ses değişmiştir.',
    [
      ['Yarım ses: 1 perde', [0, 1]],
      ['Tam ses: 2 perde', [0, 2]],
    ],
  ],
  '0-2': [
    [
      'Melodiler iki şekilde ilerler. Adım, komşu notaya geçmektir: 1 ya da 2 perde.',
      'Atlama, arada nota bırakarak geçmektir. Bu derste atlamalar en az 4 perde.',
    ],
    'Aradan başka bir nota geçebilir miydi? Geçebilirse atlamadır.',
    [
      ['Adım: 2 perde', [0, 2]],
      ['Atlama: 7 perde', [0, 7]],
    ],
  ],
  '0-3': [
    [
      'Akor, birlikte çalınan en az üç notadır. Majör ve minör akor üç notadan kurulur: kök, üçlü ve beşli. Akora adını veren nota köktür.',
      'Kök ve beşli ikisinde de aynı. Tek fark ortadaki nota: majörde kökten 4 perde, minörde 3 perde uzakta.',
    ],
    '“Majör mutlu, minör hüzünlü” iyi bir başlangıç. Emin olamazsan “Tek tek” düğmesiyle notaları ayrı dinle ve ortadakine odaklan.',
  ],
  '1-0': [
    [
      'Aralık, iki nota arasındaki mesafedir. Adını harfleri sayarak koyarız; ilk ve son nota da sayılır.',
      '{C}’den {G}’ye say: {C} {D} {E} {F} {G}. Beş harf, yani beşli. Sekizinci harfte yine {C}’ye varırsın; buna oktav denir.',
    ],
    'Oktavda iki ses aynı notanın incesi ve kalını gibidir. Beşlide iki ayrı nota duyarsın ama çok uyumludurlar.',
  ],
  '1-1': [
    [
      'Üç harf sayınca üçlü olur: {C} {D} {E}. Üçlünün iki boyu var: büyük üçlü 4 perde, küçük üçlü 3 perde.',
      '{C}–{E} büyük üçlü, {C}–{E}♭ küçük üçlü. Sayı kaç harf olduğunu, büyük ya da küçük sözü de tam mesafeyi söyler.',
    ],
    'Büyük üçlü majör akorun, küçük üçlü minör akorun ilk iki notasıdır. Duyduğunu bir akorun başı gibi düşün.',
  ],
  '1-2': [
    [
      'Dörtlü, başladığın notayı da sayarak dört harf ilerlemektir: {C} (1), {D} (2), {E} (3), {F} (4). Aynı telde 5 perde eder.',
      'Beşli bir harf daha ileridedir: {C} {D} {E} {F} {G}, 7 perde.',
      'Elindeki örnek: kalın {E} telini, sonra {A} telini boş çal. Bu bir dörtlüdür. Komşu tellerin hepsi dörtlü aralıklıdır, yalnızca {G}–{B} büyük üçlüdür. Beşli ise power akorun iki notasıdır.',
      'Adlarındaki “tam”, üçlüler gibi büyük ve küçük boyları olmadığını anlatır.',
    ],
    'Hangi nota “ev” gibi? Dörtlüde çoğu kulak üstteki notaya varmış gibi hisseder. Beşlide alttaki nota evdir, üstteki ona yaslanır.',
  ],
  '1-3': [
    ['Yeni ses yok; öğrendiğin beş aralık bir arada. Kökten uzaklıkları sırayla 3, 4, 5, 7 ve 12 perde.'],
    'Önce kabaca karar ver: yakın (üçlüler), orta (dörtlü, beşli) ya da çok uzak (oktav). Sonra grubun içinde seç.',
  ],
  '2-0': [
    [
      'Çoğu şarkının dinlendiği bir “ev” notası vardır; buna tonik denir. Diziyi evden başlayarak numaralarız ve her numaraya derece deriz.',
      '{C} majörde 1 = {C}, 3 = {E}, 5 = {G}. {G} majörde 1 = {G}, 3 = {B}, 5 = {D}. Notalar değişir ama her derecenin hissi aynı kalır.',
      'Sorularda önce dört akor çalar; bunlar evin yerini gösterir. Sonra tek bir nota gelir.',
    ],
    'Son notadan sonra evi mırıldan. Zaten evdeysen 1, eve inmek için biraz yürüyorsan 3, büyük bir mesafe varsa 5.',
  ],
  '2-1': [
    [
      '2, evin hemen üstündeki basamaktır; ev ile 3 arasında durur ve ikisinden birine gitmek ister.',
      'Ev ile 2 arası 2 perde, 2 ile 3 arası da 2 perde.',
    ],
    'Nota dinleniyor mu, kıpırdanıyor mu? 1 tam dinlenir, 3 sakin ve parlaktır, 2 yarım kalmış bir cümle gibidir.',
  ],
  '2-2': [
    [
      'Yeni derece 4. 3 ile arasında yalnızca 1 perde var, bu yüzden 3’e doğru çekilir.',
      'Şimdi elinde iki grup var: sakin olanlar 1, 3, 5; hareket etmek isteyenler 2, 4.',
    ],
    'Önce sakin mi, hareketli mi diye sor. Hareketliyse nereye gitmek istediğini dinle: eve iniyorsa 2, 3’e düşüyorsa 4.',
  ],
  '2-3': [
    [
      '6, 5’in 2 perde üstündedir ve ona yumuşakça geri döner.',
      '7, üstteki evin 1 perde altındadır. Dizinin en gergin notası budur; duyunca yukarı çözülmesini beklersin.',
    ],
    'Notadan sonra yukarıdaki evi mırıldan. Sesin tek perde kayıyorsa 7, biraz daha yürüyorsa 6.',
  ],
  '2-4': [
    [
      'Majör dizinin yedi derecesi de burada. Sakin olanlar 1, 3, 5. Hareketli olanlar 2, 4, 6, 7.',
      'Cevaptan sonra nota eve yürütülür. Bu yürüyüşü dinlemek, dereceleri öğrenmenin en hızlı yoludur.',
    ],
    'Aceleyle tahmin etme. Notayı içinden tut, eve en kısa yoldan git, kaç basamak geçtiğini say.',
  ],
  '3-0': [
    [
      'İki nota duyacaksın. İlki sapta işaretli; ikincisini sen bulacaksın.',
      'Notalar bir majör diziden gelir. Bu derste ikincisi, dizide en çok iki basamak uzakta: aynı telde 1 ile 4 perde arası.',
      'Saptaki yerlere dokununca hem ses çıkar hem cevabın yazılır. Yanlışsa “Geri al”.',
    ],
    'Önce yön, sonra mesafe. Duyduğun notayı mırıldan, sonra sapta o sesi ara.',
    ['scale:maj'],
  ],
  '3-1': [
    [
      'Şimdi ikinci nota daha uzağa gidebilir: dizide beş basamağa kadar.',
      'Uzak notalarda önceki derslerin işine yarar: 3–4 perde üçlü, 5 perde dörtlü, 7 perde beşli.',
    ],
    'Arada kalan basamakları içinden söyleyerek çık ya da in: do, re, mi… Durduğun yer cevaptır.',
  ],
  '3-2': [
    ['Üç notalık küçük bir cümle. İlk nota yine verili; kalan ikisini sırayla bul.'],
    'Çalmadan önce melodinin tamamını içinden söyle. Söyleyebiliyorsan bulabilirsin; söyleyemiyorsan bir kez daha dinle.',
  ],
  '3-3': [
    ['Dört nota. Hepsini bir kerede aklında tutmak zorunda değilsin; istediğin kadar dinleyebilirsin.'],
    'Önce melodinin şeklini çıkar: çıkıyor mu, iniyor mu, dönüyor mu? Sonra notaları ikişer ikişer bul.',
  ],
  '4-0': [
    [
      'Üç sesli akorlar, üst üste konmuş iki üçlüdür. Majör: önce büyük, sonra küçük üçlü. Minör: önce küçük, sonra büyük.',
      'İki küçük üçlü üst üste gelirse eksilmiş akor olur; beşlisi 7 yerine 6 perdededir. İki büyük üçlüden artık akor çıkar; beşlisi 8 perdededir.',
    ],
    'İkisi de huzursuzdur. Eksilmiş içe doğru sıkışır, artık dışa doğru açılır ve havada kalır.',
  ],
  '4-1': [
    [
      'Dört akoru iki soruyla ayırabilirsin. Üçlü büyük mü, küçük mü? Beşli yerinde mi, kaymış mı?',
      'Beşli yerindeyse akor majör ya da minördür. Kaymışsa eksilmiş ya da artıktır.',
    ],
    'Önce dengeli mi, huzursuz mu diye dinle. Dengeliyse rengine, huzursuzsa sıkışık mı açık mı olduğuna bak.',
  ],
  '4-2': [
    [
      'Sus, İngilizce “suspended”, yani askıda demek. Majör ya da minör rengini veren üçlü çıkarılır, yerine komşusu konur.',
      'Sus2’de üçlünün yerinde 2, sus4’te 4 vardır. Üçlü olmadığı için bu akorlar ne majör ne minördür.',
    ],
    'Sus4’te tek bir nota yarım ses inip majöre çözülmek ister. Sus2 daha sakin ve açıktır, çözülmeden de durabilir.',
  ],
  '4-3': [
    ['Altı üç sesli akor bir arada. Hepsinde kök aynı yerde; değişen, ortadaki ve üstteki nota.'],
    'Üç gruba ayır: net renkli (majör, minör), huzursuz (eksilmiş, artık), renksiz ve açık (sus2, sus4).',
  ],
  '5-0': [
    [
      'Dizinin her derecesi üstüne bir akor kurulabilir. Bu akorları Roma rakamıyla yazarız: I birinci, IV dördüncü, V beşinci derecenin akoru.',
      '{C} majörde I = {C}, IV = {F}, V = {G}. {G} majörde I = {G}, IV = {C}, V = {D}. Akorlar değişir ama yürüyüşün hissi aynı kalır.',
      'Büyük harf majör, küçük harf minör akor demektir. İlk akor verili; sen devamını dizeceksin.',
    ],
    'En alttaki bas notasını izle, “Sadece bas” düğmesi bunu ayırır. Sonra hisse bak: I evde, IV uzaklaşmış, V dönmek istiyor.',
  ],
  '5-1': [
    [
      'vi, altıncı derecenin minör akorudur. {C} majörde bu {A}m olur. Küçük harfle yazılması minör olduğunu gösterir.',
      'I, V, vi ve IV binlerce pop ve rock şarkısının dört akorudur; yalnızca sıraları değişir.',
    ],
    'Dört akordan yalnızca biri minör. Koyulaşan yeri bul, vi oradadır. Kalanları bastan çıkar.',
  ],
  '5-2': [
    [
      'ii, ikinci derecenin minör akorudur. {C} majörde {D}m. Çoğu zaman V’i hazırlar: ii, V, I.',
      'IV’e çok benzer, çünkü üç notasından ikisi ortaktır. {F} akoru {F} {A} {C}, {D}m ise {D} {F} {A}.',
    ],
    'IV ile ii arasında kalırsan rengine bak: IV majör ve geniş, ii minör ve yumuşak.',
  ],
  '5-3': [
    [
      'Bu derste ev akoru minör, o yüzden küçük harfle i yazılır. {A} minörde i = {A}m, iv = {D}m, v = {E}m.',
      'VI, VII ve III burada majör akorlardır: {F}, {G} ve {C}.',
    ],
    'VI, VII, i sırasında bas ikişer perde yukarı tırmanır; rock ve metalde çok geçer. Önce bu tırmanışı yakala.',
  ],
  '6-0': [
    [
      'İkili, iki harf demek: {C} {D}. Küçük ikili 1 perde, büyük ikili 2 perde.',
      'Bunları zaten tanıyorsun: yarım ses ve tam sesin aralık adları.',
    ],
    'Küçük ikili sıkışık ve gergindir. Büyük ikili bir dizinin ilk adımı gibi, rahattır.',
  ],
  '6-1': [
    [
      'Altılı, altı harf demek: {C} {D} {E} {F} {G} {A}. Büyük altılı 9 perde, küçük altılı 8 perde.',
      'Beşli 7 perdedeydi. Küçük altılı onun yalnızca 1 perde üstünde, bu yüzden üçünü birlikte dinliyoruz.',
    ],
    'Beşli boş ve sağlamdır. Küçük altılı dramatiktir, beşliye inmek ister. Büyük altılı sıcak ve şarkılıdır.',
  ],
  '6-2': [
    [
      'Triton 6 perdedir, oktavın tam ortası. Dörtlüden 1 perde büyük, beşliden 1 perde küçüktür.',
      'Yedili, yedi harf demek: {C} {D} {E} {F} {G} {A} {B}. Büyük yedili 11 perde, küçük yedili 10 perde.',
    ],
    'Büyük yedili oktava 1 perde kalmıştır ve keskindir. Küçük yedili daha yumuşak, blues gibidir. Triton daha yakındır ve iki yana da çekilir.',
  ],
  '6-3': [
    [
      'Aralık aynı, yön ters: önce tiz nota, sonra pes nota çalar. {F}’den aşağı {C}’ye inmek de bir dörtlüdür.',
      'Mesafe değişmese de his değişir; o yüzden inenleri ayrıca çalışmak gerekir.',
    ],
    'İkinci notadan sonra ilkini yeniden mırıldan. Böylece aralığı zihninde çıkan hale çevirirsin.',
  ],
  '6-4': [
    ['Şimdi iki nota aynı anda çalıyor. Buna armonik aralık denir. Akorların içini duymanın ilk adımıdır.'],
    'Önce üst notayı, sonra alttakini mırıldanmaya çalış. Üçlüler renkli, dörtlü ve beşli boş, oktav tek nota gibi duyulur.',
  ],
  '6-5': [
    [
      'Oktavın içindeki on iki aralığın hepsi, hem çıkan hem inen. Her aralık bir öncekinden 1 perde büyüktür.',
    ],
    'Önce bölgeyi bul: ikili–üçlü, dörtlü–triton–beşli, altılı–yedili–oktav. Sonra yalnızca o bölgenin içinde karşılaştır.',
  ],
  '7-0': [
    [
      'Dizi (scale), evden üstteki eve çıkan basamaklardır. Dizileri ayıran şey basamakların boyudur.',
      'Majörde basamaklar 2 2 1 2 2 2 1 perde. Doğal minörde 2 1 2 2 1 2 2 perde. Sonuçta minörün 3, 6 ve 7’si majörden 1 perde pestir; ♭ işareti bunu gösterir.',
    ],
    'Üçüncü notayı bekle. Çoğu zaman karar orada verilir: parlaksa majör, koyuysa minör.',
  ],
  '7-1': [
    [
      'Penta “beş” demek: pentatonik dizide yedi yerine beş nota var. 1 perdelik basamak bulunmadığı için içinde keskin gerilim de yoktur.',
      'Majör pentatonik, majör dizinin 4 ve 7’siz halidir. Minör pentatonik, doğal minörün 2 ve ♭6’sız hali.',
    ],
    'İlk basamağa bak. Majör pentatonik 2 perdeyle, minör pentatonik 3 perdelik daha geniş bir adımla başlar.',
  ],
  '7-2': [
    [
      'Blues dizisi, minör pentatoniğe tek nota eklenmiş halidir. Bu nota 4 ile 5’in arasındaki ♭5’tir ve blue note diye bilinir.',
    ],
    'Dizinin ortasında 4, ♭5, 5 art arda birer perdeyle gelir. O kayar gibi geçişi duyarsan blues’tur.',
  ],
  '7-3': [
    [
      'Armonik minör, doğal minörün 7’si 1 perde yükseltilmiş halidir. Böylece son nota eve 1 perde kalır ve güçlü biçimde çözülür.',
      'Bunun karşılığında ♭6 ile 7 arasında 3 perdelik büyük bir boşluk açılır.',
    ],
    'Yalnızca dizinin sonunu dinle. Geniş bir sıçrayış ve hemen ardından küçücük bir adım varsa armonik minördür.',
  ],
  '7-4': [
    ['Altı dizi bir arada. Nota sayıları da ipucu verir: pentatonikler daha kısa sürer.'],
    'Sırayla sor: 3 parlak mı, koyu mu? Dizi kısa mı? Ortada kayan üç ses var mı? Sonda büyük bir boşluk var mı?',
  ],
  '8-0': [
    [
      'Üç sesli akorun üstüne bir üçlü daha koyunca yedili akor olur. Kökten saydığında yeni nota 7’dir.',
      'Dominant 7 ve majör 7’nin altı aynı majör akordur. Üstteki nota birinde 10 perdede (♭7), diğerinde 11 perdede (7).',
    ],
    'Dominant 7 gergindir ve başka akora gitmek ister. Majör 7 yumuşak ve bulanıktır, olduğu yerde kalabilir.',
  ],
  '8-1': [
    [
      'Minör 7, minör akorun üstüne ♭7 eklenmiş halidir. Dominant 7 ile aynı yediliyi paylaşır; aralarındaki tek fark üçlüdür.',
    ],
    'Önce üçlüye bak: koyuysa minör 7. Parlaksa yediliye bak: gerginse dominant 7, yumuşaksa majör 7.',
  ],
  '8-2': [
    [
      'İkisinin de altında eksilmiş akor var: 1 ♭3 ♭5. Yarı eksilmişte üstteki nota 10 perdede, eksilmiş 7’de 9 perdede.',
      'Eksilmiş 7’nin bütün notaları birbirinden 3’er perde uzaktır. Yazarken ♭♭7 denir; yediliyi iki kez indirmek demektir.',
    ],
    'Yarı eksilmiş karanlık ama yumuşaktır. Eksilmiş 7 gerilim müziği gibi, her yana çekilir.',
  ],
  '8-3': [
    ['Beş yedili akor bir arada. Üçlü, beşli ve yedili: üç notayı sırayla yoklarsan hepsi ayrılır.'],
    '“Tek tek” düğmesini kullan. Üçlü parlak mı? Beşli yerinde mi? En üstteki nota köke ne kadar yakın?',
  ],
  '9-0': [
    [
      'Mod, bir dizinin notalarını koruyup evini değiştirmektir. {C} majörün notalarını {D}’den başlayıp {D}’de bitirirsen {D} doryen olur.',
      'Kulakla bulmanın kolay yolu, bildiğin diziyle karşılaştırmaktır. Doryen, 6’sı 1 perde yükselmiş doğal minördür.',
    ],
    'Baştaki beş nota aynıdır, acele etme. 5’ten sonraki basamak 1 perdeyse doğal minör, 2 perdeyse doryen.',
  ],
  '9-1': [
    [
      'Miksolidyen, 7’si 1 perde inmiş majör dizidir. {G}’den {G}’ye yalnızca doğal notaları çalarsan {G} miksolidyen olur.',
    ],
    'Son adımı dinle. Majör eve 1 perdeyle, gergin girer. Miksolidyen 2 perdeyle, rahat girer.',
  ],
  '9-2': [
    [
      'Lidyen, 4’ü 1 perde yükselmiş majör dizidir. {F}’den {F}’ye yalnızca doğal notaları çalarsan {F} lidyen olur.',
    ],
    'Dördüncü notaya odaklan. Majörde 3’ün hemen dibindedir; lidyende daha yukarıda, havada kalır.',
  ],
  '9-3': [
    [
      'İkisi de evden 1 perdelik karanlık bir adımla (♭2) başlar. Fark üçüncü notada.',
      'Frigyende ♭3 gelir, 2 perde sonra. Hicazda 3 gelir, 3 perde sonra. Bu geniş boşluk Hicaz’a tanıdık rengini verir.',
    ],
    'İkinci notadan üçüncüye geçişi bekle. Sıradan bir adımsa Frigyen, belirgin bir sıçrayışsa Hicaz.',
  ],
  '9-4': [
    [
      'Yedi dizi bir arada. Her birini ayıran bir imza nota var: doryende 6, Frigyende ♭2, lidyende ♯4, miksolidyende ♭7.',
    ],
    'Önce 3’e bak: parlaksa majör, lidyen, miksolidyen ya da Hicaz; koyuysa minör, doryen ya da Frigyen. Sonra imza notayı ara.',
  ],
  '10-0': [
    [
      'iii, üçüncü derecenin minör akorudur. {C} majörde {E}m. I ile iki ortak notası olduğu için ona çok benzer.',
    ],
    'Bas evin 4 perde üstündeki notaya (bazen onun bir oktav pesine) geçip akor koyulaşıyorsa iii. vi de minördür ama bası evin 3 perde altında ya da 9 perde üstündedir.',
  ],
  '10-1': [
    [
      'Beş nota ve dizide dört basamağa kadar atlamalar. Atlamaları aralık olarak, adımları dizi olarak düşün.',
    ],
    'Önce ilk ve son notayı sağlama al, sonra ortayı doldur.',
  ],
  '10-2': [
    ['Altı nota. Uzun melodiler parçalara ayrılınca kolaylaşır: üç ve üç.'],
    'Her notayı bir öncekine göre değil, eve göre yerleştirmeyi dene. Bir hata kalanları kaydırmaz.',
  ],
  '10-3': [
    ['On iki aralık; çıkan, inen ve aynı anda. Her soruda çalınış değişebilir, sorunun metnine bak.'],
    'Aynı anda çalınanlarda önce üst notayı ayır. İnenleri ters çevirip çıkan gibi düşün.',
  ],
  '10-4': [
    ['Aralık, akor, dizi, derece, yürüyüş ve melodi karışık. Yolda öğrendiğin her şey burada.'],
    'Her soruda önce ne sorulduğuna bak, sonra o türün kendi yöntemini kullan.',
  ],
};
const fillN = (x) => x.replace(/\{([A-G])\}/g, (_, c) => nm(LET.indexOf(c)));
const NUM = ['', '', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz'];
// one string, twelve frets: every sound in the course can be shown on it
const minorCh = (i) => ['i', 'iv', 'v', 'VI', 'VII', 'III'].includes(i);
function strip(k, i, own, m = 'asc') {
  let f = [],
    cap = '',
    ttl = '',
    data = '';
  if (own) {
    ttl = own[0];
    f = own[1].map((x, j) => [x, j + 1, 1]);
    data = `data-own="${own[1].join(' ')}"`;
  } else {
    ttl = name(k, i);
    data = `data-k="${k}" data-i="${i}" data-m="${m}"`;
    if (k === 'int') {
      const [, n, h] = INT[i];
      for (let j = 1; j < n; j++) if (j === 1 || NAT[j - 1] < h) f.push([NAT[j - 1], nm(j - 1), j === 1]);
      f.push([h, spell(60, [n, h]), 1]);
      cap =
        i === 'TT'
          ? '6 perde. ' + INT[i][3]
          : NUM[n][0].toLocaleUpperCase('tr') + NUM[n].slice(1) + ' harf, ' + h + ' perde. ' + INT[i][3];
    } else if (k === 'deg') {
      f = SC.maj[1].map(([n, h]) => [h, n === 8 ? 1 : n, String(n) === i]);
      cap = DEG[i][2];
    } else if (k === 'prog') {
      const [n, h, ql] = PR[i],
        r = minorCh(i) ? 57 : 60;
      f = CH[ql][1]
        .map(([a, b]) => [(h + b) % 12, spell(r, [((n + a - 2) % 7) + 1, (h + b) % 12]), 1])
        .sort((a, b) => a[0] - b[0]);
      cap =
        (minorCh(i) ? nm(5) + ' minörde ' : nm(0) + ' majörde ') +
        spell(r, [n, h]) +
        CH[ql][3] +
        ' akoru. ' +
        PR[i][3];
    } else {
      f = T[k][i][1].map(([n, h]) => [h, formula([[n, h]]), 1]);
      cap = T[k][i][2];
    }
  }
  return `<button class="strp" data-a="strip" ${data} aria-label="${ttl} dinle"><span class="sh"><span class="ply">${I.play(22)}</span><b>${ttl}</b></span><span class="sf" aria-hidden="true">${Array.from(
    { length: 13 },
    (_, c) => {
      const d = f.find((x) => x[0] === c);
      return `<i>${d ? `<em class="${d[2] ? '' : 'dim'}" data-f="${c}">${d[1]}</em>` : ''}</i>`;
    },
  ).join(
    '',
  )}</span><span class="sn" aria-hidden="true">${Array.from({ length: 13 }, (_, c) => `<i>${[0, 3, 5, 7, 9, 12].includes(c) ? c : ''}</i>`).join('')}</span>${cap ? `<span class="small">${cap}</span>` : ''}</button>`;
}
function teach(l) {
  const [ps, tip, ex] = TX[l.id],
    its =
      l.sp.length > 1
        ? []
        : l.sp.flatMap((x) => (['dir', 'mel'].includes(x.k) ? [] : x.items.map((i) => [x.k, i])));
  const md = l.sp[0].m?.length === 1 ? l.sp[0].m[0] : 'asc',
    isNew = ([k, i]) => !LS.slice(0, l.n).some((p) => p.sp.some((x) => x.k === k && x.items.includes(i)));
  const a = its.length <= 3 ? its : its.filter(isNew),
    b = its.filter((x) => !a.includes(x));
  return `<h1>${l.t}</h1>${ps.map((p) => `<p>${fillN(p)}</p>`).join('')}${(ex || []).map((e) => (typeof e === 'string' ? strip(...e.split(':')) : strip('', '', e))).join('')}${a.map((x) => strip(...x, null, md)).join('')}<div class="tip"><h3>Nasıl dinlemeli?</h3><p>${fillN(tip)}</p></div>${b.length ? `<details><summary>${a.length ? 'Dersteki diğer sesler' : 'Dersteki sesleri dinle'}</summary><div class="stk">${b.map((x) => strip(...x, null, md)).join('')}</div></details>` : ''}${a.length || b.length || ex ? '<p class="small">Şeritler tek bir gitar telini gösterir. Alttaki sayılar perde numarası; dokununca çalar.</p>' : ''}`;
}
const helpFor = () =>
  L.l
    ? teach(L.l)
    : q.k === 'mel'
      ? teach(LS.find((l) => l.id === '3-0'))
      : q.k === 'dir'
        ? teach(LS.find((l) => l.id === '0-0'))
        : `<h1>${SK[q.k]}</h1>${q.D.sp.items.map((i) => strip(q.k, i)).join('')}`;
let lit = [];
function playStrip(b, d) {
  let es, r;
  if (d.own !== undefined) {
    r = 55;
    es = seq(
      d.own.split(' ').map((x) => r + +x),
      0.65,
    );
  } else {
    const k = d.k,
      i = d.i;
    r = demoRoot(k);
    if (k === 'prog') {
      r = minorCh(i) ? 45 : 48;
      const h = minorCh(i) ? 'i' : 'I',
        cs = chordsOf(i === h ? [h] : [h, i, h], r);
      es = cs.flatMap((c, j) => strum(c, j * 1.1, j === cs.length - 1 ? 1.6 : 1.05));
    } else es = sound(k, i, r, { m: d.m });
  }
  play(es);
  lit.forEach(clearTimeout);
  lit = [];
  document.querySelectorAll('.strp em.on').forEach((e) => e.classList.remove('on'));
  const hi =
    d.k === 'deg'
      ? es.slice(-1)
      : d.k === 'prog'
        ? es.filter((e) => d.i === (minorCh(d.i) ? 'i' : 'I') || (e.t >= 1.1 && e.t < 2))
        : es;
  hi.forEach((e) => {
    const f = d.k === 'prog' ? (((e.m - r) % 12) + 12) % 12 : e.m - r,
      el = b.querySelector(`em[data-f="${f}"]`);
    if (el)
      lit.push(
        setTimeout(() => el.classList.add('on'), e.t * 1e3 + 60),
        setTimeout(() => el.classList.remove('on'), (e.t + Math.min(e.d, 1.2)) * 1e3 + 40),
      );
  });
}
