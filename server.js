// Web sunucusu kurmak için Express'i çağırdık.
const express = require('express');
// Başka sitelere istek atmak (HTML'i indirmek) için Axios'u çağırdık.
const axios = require('axios');
// İnen HTML'i parçalayıp veri seçmek için Cheerio'yu çağırdık.
const cheerio = require('cheerio');

const app = express();
const port = 3000;

// Ana sayfa rotası (Kontrol amaçlı)
app.get('/', (req, res) => {
    res.send('Merhaba! Verileri çekmek için /veriler adresine gitmelisin.');
});

// İSTENEN GÖREV: /veriler adresine gidildiğinde example.com'u tara.
// 'async' kullanıyoruz çünkü internetten veri çekmek zaman alan bir işlemdir, beklememiz gerekir.
app.get('/veriler', async (req, res) => {
    try {
        // 1. ADIM: Hedef siteye istek atıyoruz.
        const url = 'https://example.com/';
        // await: Cevap gelene kadar bekle diyoruz.
        const response = await axios.get(url);

        // 2. ADIM: Gelen HTML verisini (response.data) Cheerio'ya yüklüyoruz.
        // Artık '$' işareti ile sayfadaki elementleri seçebiliriz (jQuery gibi).
        const $ = cheerio.load(response.data);

        // 3. ADIM: Sayfanın başlığını (title) alıyoruz.
        const pageTitle = $('title').text();

        // 4. ADIM: Sayfanın açıklamasını alıyoruz.
        // Example.com basit bir site olduğu için meta description yok.
        // Bu yüzden ilk paragrafı ('p') veya div içindeki yazıyı alacağız.
        // $('div > p') -> div'in içindeki ilk p etiketini bul demektir.
        const pageDescription = $('div > p').first().text();

        // 5. ADIM: Elde ettiğimiz verileri bir obje (JSON) olarak hazırlıyoruz.
        const result = {
            title: pageTitle,
            description: pageDescription
        };

        // 6. ADIM: Kullanıcıya JSON formatında cevabı dönüyoruz.
        res.json(result);

    } catch (error) {
        // Eğer siteye ulaşamazsak veya bir hata olursa burası çalışır.
        console.error(error);
        res.status(500).json({ error: 'Veri çekilirken bir hata oluştu.' });
    }
});

app.listen(port, () => {
    console.log(`Uygulama çalışıyor: http://localhost:${port}`);
});