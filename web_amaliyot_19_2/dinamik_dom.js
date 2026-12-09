const btnElementQosh = document.getElementById("btnElementQosh");
const topshiriqMatni = document.getElementById("topshiriqMatni");
const royxatKonteyner = document.getElementById("royxatKonteyner");

// Tugma bosilganda element qo'shish hodisasi
btnElementQosh.addEventListener("click", elementYaratish);

// Enter tugmasi bosilganda ham qo'shish imkoniyati
topshiriqMatni.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    elementYaratish();
  }
});

function elementYaratish() {
  const matn = topshiriqMatni.value.trim();

  // Bo'sh qiymat kiritilishini oldini olish
  if (matn === "") {
    alert("Iltimos, vazifa nomini kiriting!");
    return;
  }

  // 1. Yangi <li> elementi yaratish
  const yangiLi = document.createElement("li");
  yangiLi.className = "element-band";

  // 2. Ichki matn uchun <span> yaratish
  const matnBloki = document.createElement("span");
  matnBloki.textContent = matn;

  // 3. Dinamik "O'chirish" tugmasi yaratish
  const btnOchir = document.createElement("button");
  btnOchir.className = "btn-ochir";
  btnOchir.textContent = "O'chirish";

  // Tugmaga o'chirish hodisasini biriktirish (Closure orqali)
  btnOchir.addEventListener("click", function() {
    yangiLi.remove(); // Ushbu <li> elementini DOM dan to'liq o'chiradi
  });

  // 4. Elementlarni birlashtirish
  yangiLi.appendChild(matnBloki);
  yangiLi.appendChild(btnOchir);

  // 5. Tayyor <li> ni asosiy ro'yxatga (ul ga) joylashtirish
  royxatKonteyner.appendChild(yangiLi);

  // Kiritish maydonini tozalash
  topshiriqMatni.value = "";
  topshiriqMatni.focus();
}

// Dastlabki tayyor ma'lumotlar massivi
const boshlangichVazifalar = [
  "HTML5 semantik teglarini takrorlash",
  "CSS Flexbox va Grid maketini loyihalash",
  "DOM manipulyatsiyasi amaliyotini topshirish"
];

// Sahifa ochilganda massiv elementlarini avtomatik chiqarish
boshlangichVazifalar.forEach(vazifa => {
  topshiriqMatni.value = vazifa;
  elementYaratish();
});
