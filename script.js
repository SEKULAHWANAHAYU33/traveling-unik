const translations = {
  id: {
    headerTitle: "Temukan Tempat Unik di Dunia",
    headerSubtitle: "Perjalananmu dimulai dari sini 🚀",
    kelimutuTitle: "Danau Kelimutu - Indonesia",
    kelimutuDesc: "Danau dengan tiga warna berbeda yang berubah secara alami.",
    cappadociaTitle: "Cappadocia - Turki",
    cappadociaDesc: "Pemandangan balon udara dan formasi batu yang luar biasa.",
    footerText: "© 2025 Traveling Unik | Dibuat dengan 💙"
  },
  en: {
    headerTitle: "Discover Unique Places Around the World",
    headerSubtitle: "Your journey starts here 🚀",
    kelimutuTitle: "Kelimutu Lake - Indonesia",
    kelimutuDesc: "A lake with three different colors that change naturally.",
    cappadociaTitle: "Cappadocia - Turkey",
    cappadociaDesc: "Hot air balloons and extraordinary rock formations.",
    footerText: "© 2025 Traveling Unik | Made with 💙"
  }
};

function updateLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = translations[lang][key];
  });
}

document.getElementById("languageSelect").addEventListener("change", function() {
  updateLanguage(this.value);
});

function openModal(title, text) {
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalText').innerText = text;
  document.getElementById('modal').style.display = 'block';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

updateLanguage("id");
