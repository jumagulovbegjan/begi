
let lang = "uz";
const translate = {
  uz: {
    link1:"Soatlar",
    link2:"Uzuklar",
    link3:"Sirg'alar",
    link4:"Bilakuzuklar",
     link5:"Debriyajlar",
      link6:"Zanjirlar"
  },

  ru: {
     link1:"Часы",
    link2:"Кольца",
    link3:"Серьги",
    link4:"Браслеты",
     link5:"Клатчи",
      link6:"Цепочки"

  }
}

const translate1 = document.querySelector("tillar")
 translate1.addEventListener("click", () => {
  lang = (lang ==="uz") ? "ru" : "uz"


  translate1.textContent = (lang === "uz") ? "RU" : "UZ";

  document.querySelector("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    el.textContent = translate[lang][key]

  })
 })
