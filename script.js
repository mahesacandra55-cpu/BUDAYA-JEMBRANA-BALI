function showContent(jenis) {
  const konten = document.getElementById("konten");

  if (jenis === "makepung") {
    konten.innerHTML = `

<img src="image/MAKEPUNG.jpg">

<h2>MAKEPUNG</h2>

<p>

Makepung merupakan tradisi balap kerbau khas Kabupaten Jembrana, Bali.

Tradisi ini awalnya dilakukan oleh para petani setelah selesai membajak sawah.

Seiring perkembangan zaman, Makepung berubah menjadi perlombaan budaya yang menarik perhatian wisatawan lokal maupun internasional.

Makepung menjadi simbol semangat, kebersamaan, dan identitas masyarakat Bali Barat yang diwariskan secara turun-temurun.

</p>

`;
  } else {
    konten.innerHTML = `

<img src="image/JEGOG.jpg">

<h2>JEGOG</h2>

<p>

Jegog adalah kesenian musik bambu raksasa khas Kabupaten Jembrana.

Instrumen Jegog dibuat menggunakan bambu besar dengan resonansi suara yang unik dan khas.

Kesenian ini telah berkembang menjadi identitas budaya masyarakat Jembrana dan sering dipentaskan dalam berbagai festival budaya.

Jegog tidak hanya menjadi hiburan, tetapi juga simbol pelestarian warisan budaya Bali.

</p>

`;
  }

  konten.classList.remove("show");

  setTimeout(() => {
    konten.classList.add("show");
  }, 100);

  document
    .getElementById("detail")

    .scrollIntoView({
      behavior: "smooth",
    });
}
