# Kulak Teli

Gitaristler için telefonda günlük kulak eğitimi. Dersler bir gitar sapı üzerinde perde perde ilerler: 11 ünite, 50 ders.

- **Konular:** yön, aralık, derece, akor, dizi (modlar ve Hicaz dahil), akor yürüyüşü, kulaktan melodi
- **Kısa dersler:** çoğu 4–6 soru, başında tel şeritli anlatım
- **Sonsuz mod:** biten dersi istediğin kadar sürdür, üst üste doğru rekorunu kır
- **Günlük tekrar:** zorlandığın ve zamanı gelen sesler
- **Ses:** kayıt dosyası yok; clean elektro gitar ve piyano tarayıcıda sentezlenir

Saf HTML, CSS ve JavaScript. Çalışması için derleme ya da bağımlılık gerekmez.

## Çalıştırma

`index.html` dosyasını tarayıcıda aç ya da:

```sh
npm start        # http://localhost:8000
```

Telefondan denemek için aynı ağdayken `http://<bilgisayarın-ip-adresi>:8000`.

## Yapı

| Dosya               | İçerik                                                  |
| ------------------- | ------------------------------------------------------- |
| `js/theory.js`      | Aralık, akor, dizi, derece tabloları ve nota adlandırma |
| `js/course.js`      | Üniteler ve dersler                                     |
| `js/teach.js`       | Ders anlatımları ve tel şeridi                          |
| `js/state.js`       | İlerleme kaydı, seri, tekrar zamanlaması                |
| `js/audio.js`       | Gitar (Karplus–Strong) ve piyano sentezi                |
| `js/questions.js`   | Soru üretimi                                            |
| `js/lesson.js`      | Ders, test, tekrar ve sonsuz mod akışı                  |
| `js/views.js`       | Yol, Çalış ve İlerleme ekranları                        |
| `js/lesson-view.js` | Soru ekranı, gitar sapı, piyano                         |
| `js/sheets.js`      | Ayarlar ve alttan açılan pencereler                     |
| `js/main.js`        | Olaylar ve başlangıç                                    |

Betikler modül değildir; ortak kapsamı paylaşır ve `index.html` içindeki sırayla yüklenir.

### Ders eklemek

1. `js/course.js` içindeki `U` dizisinde ilgili ünitenin sonuna dersi ekle: `['Ders adı', s('int', 'm3 M3')]`
2. `js/teach.js` içindeki `TX` tablosuna `'ünite-ders'` anahtarıyla (sıfırdan sayarak) anlatımını yaz.

İlerleme bu anahtarlarla saklanır. Araya ders eklemek sonrakilerin kaydını kaydırır; bu yüzden ünitenin sonuna ekle.

## Test

```sh
npm install
npx playwright install chromium
npm test
```

Test, notaların akordunu ölçer, bütün dersleri telefon boyutunda baştan sona çözer, sonsuz modu ve cevap sırasının tahmin edilemezliğini denetler.

## Tek dosyalık sürüm

```sh
npm run build    # dist/index.html
```

Claude artifact'i olarak yayımlanan sürüm budur. Orada ilerleme Claude hesabına da kaydedilir; başka yerde yalnızca tarayıcıda (`localStorage`) tutulur.
