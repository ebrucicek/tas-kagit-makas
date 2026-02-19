// Taş - Kağıt - Makas

let puan = 0;

do {

  let kullanicicevabi = prompt(`Taş - Kağıt - Makas? Çıkmak İçin "Çıkış" Yazın.`);

  kullanicicevabi = kullanicicevabi.toLowerCase();

  if (kullanicicevabi === "çıkış") {
    break;
  }

  let bilgisayarHamlesi = ["taş", "kağıt", "makas"].at(Math.floor(Math.random() * 3));

  console.log(`Senin cevabın: ${kullanicicevabi}`);
  console.log(`Bilgisayarın cevabı: ${bilgisayarHamlesi}`);

  if (kullanicicevabi === bilgisayarHamlesi) {
    console.log("Berabere :|");

  } else if (
    (kullanicicevabi === "taş" && bilgisayarHamlesi === "makas") ||
    (kullanicicevabi === "makas" && bilgisayarHamlesi === "kağıt") ||
    (kullanicicevabi === "kağıt" && bilgisayarHamlesi === "taş")) {
    console.log("Kazandınız :)");
    puan += 10;

  } else {
    console.log("Kaybettiniz :(");
    puan -= 10;

  }
  console.log(`Skor: ${puan}`);

} while (true);

console.log(`Oyun bitti. Toplam skor: ${puan}`);
