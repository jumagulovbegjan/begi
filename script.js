const cartBtn = document.querySelector('.cart-btn');
const cartModal = document.querySelector('.cart-modal');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.querySelector('.cart-items');
const totalEl = document.querySelector('.total');
const btn2 = document.querySelectorAll('.btn_2');
const likeBtns = document.querySelector('.like');
const price = document.querySelectorAll('.narxi');
const span1 = document.querySelector('.span')
const span2 = document.querySelector('.span2')
const zakaz = document.querySelector('.order-btn')


zakaz.addEventListener('click', () => {
  alert('hali qilmadm ustoz 😁')
})




let cart = [];

let cartNumber = 0;

cartBtn.addEventListener('click', () => {
  cartModal.classList.add('active');
});
closeCart.addEventListener('click', () => {
  cartModal.classList.remove('active');
});



btn2.forEach(btn => {
  btn.addEventListener("click", () => {
    cartNumber++;
    span2.textContent = cartNumber;
  })
})

 btn2.forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card__info, .card__info_3, .card__info__2')
    const name = card.querySelector('h3').innerText;
  const price = Number(card.querySelector('.narxi').innerText.replace(/\D/g, ''));

    const img = card.querySelector('img')?.src || '';


    const exsising = cart.find(i => i.name === name)
if(exsising) {
  exsising.amount++;


}else{
  cart.push({name, price, img, amount: 1})
}
updateCart()
  });
 });

 function updateCart() {
  cartItems.innerHTML = '';

  cart.forEach(item => {
    const div = document.createElement('div');

    div.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
        
        <img src="${item.img}" 
             style="width:60px; height:60px; border-radius:8px; object-fit:cover;">
        
        <div>
          <h4>${item.name}</h4>
          <p>${item.amount}</p>
          <p>${item.price * item.amount} so'm</p>
        </div>

      </div>
    `;

    cartItems.appendChild(div);
    
  });
  
}



cartItems.addEventListener("click", e => {
    if(e.target.classList.contains("plus")) {
      const name = e.target.dataset.name;
      const item = cart.find(i => i.name === name);
      item.amount++;
       updateCart();
    }


    if(e.target.classList.contains ("minus")) {
       const name = e.target.dataset.name;
      const item = cart.find(i => i.name === name);

      if(item.amount > 1) {
        item.amount--;
        

      }else{
        cart = cart.filter(i => i.name !== name)

      }
       updateCart()
    };
  });

  function updateCart() {
    cartItems.innerHTML = '';
    cart.forEach(item => {
      const div = document.createElement('div')
      div.innerHTML = `
         <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
        <img src="${item.img}" style="width:60px; height:60px; border-radius:8px; object-fit:cover;">
        <div>
          <h4>${item.name}</h4>
          <p>${item.amount} ta</p>
          <p>${item.price * item.amount} so'm</p>
          <button class="minus" data-name="${item.name}">-</button>
          <button class="plus" data-name="${item.name}">+</button>
     
        </div>
      </div>
      
      `
      cartItems.appendChild(div);
    })
   const total = cart.reduce((sum, item) => sum + (item.price * item.amount), 0);
   totalEl.textContent = total.toLocaleString() + "UZS"; 
  }



const likeBtn = document.querySelector('.like'); 
const likeModal = document.querySelector('.cart-modal1');
const closeLike = document.querySelector('.close-cart1');
const likeItems = document.querySelector('.cart-items1');


const likeButtons = document.querySelectorAll('.btn_1');


let liked = [];

let likeNumber = 0;

likeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
likeNumber++;
span1.textContent = likeNumber;
  })
})

likeBtn.addEventListener('click', () => {
  likeModal.classList.add('active');
});
closeLike.addEventListener('click', () => {
  likeModal.classList.remove('active');
});



likeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card__info, .card__info_3, .card__info__2');
    const name = card.querySelector('h3').innerText;
    const img = card.querySelector('img').src;



    const nmadr = liked.find(item => item.name === name)


    if(nmadr) {
     nmadr.amount++;
     
    }else{
      liked.push({
        name, img, amount: 1
      })
    }
     yangilash()
  });
});



function  yangilash() {
  likeItems.innerHTML = "";


  liked.forEach(item => {
    const div = document.createElement('div')
    div.classList.add("likeitem");
    div.innerHTML = `
 <div style=" display:flex; gap: 10px; ">
  <div style="display:flex; align-items:center; gap:15px;">
      <img src="${item.img}" style="width:65px; height:65px; border-radius:10px; object-fit:cover;">
      <h4 style="font-size:16px; font-weight:600; margin:0;">${item.name}</h4>
  </div>

  

  <button class="delete-like" data-name="${item.name}"
     style="color:white; display: flex;
  height: 30px;
  align-self: center; background:black; border-radius:8px;">
     X
  </button>
</div>


    `;

    likeItems.appendChild(div);


  });

 likeItems.addEventListener("click", e => {
  if (e.target.classList.contains("delete-like")) {

    const name = e.target.dataset.name;

    liked = liked.filter(i => i.name !== name);

    yangilash();
  }
});

}
let lang = "uz";

const translate = {
  uz: {
    yoqtragan: "Menga yoqanlari",
    SAVATCHA:"Savatcha",
    link1:"Soatlar",
    link2:"Uzuklar",
    link3:"Sirg'alar",
    link4:"Bilakuzuklar",
    link5:"Debriyajlar",
    link6:"Zanjirlar",
      links1: "Chegirmalar",
    links2: "Blog",
    links3: "Tez-tez beriladigan savollar",
    links4: "Yetkazib berish",
    links5:"Kafolat",
    links6:"Qaytish",
    textTitle:"Erkaklar soati",
    textTitle1: "Qora erkaklar sirg'asi",
    ALOQALAR:"ALOQALAR",
    textInfo:"S. Askiya, Yakkasaroy tumani, Toshkent, Oʻzbekiston",
    textInfo1: "IJTIMOIY OAV",
     texttitle5:"Ko'proq",
      Title23:"So'ngi yangiliklar",
      h2Text: "Birinchi yapon soatingizni qanday tanlash mumkin - ekspert maslahati",
      titleText:"Qaysi yapon soatlarini sotib olish haqida o'ylayotganda, quyidagi raqamlarni yodda tuting: Yaponiyada soat sanoati bilan qandaydir bog'liq bo'lgan taxminan 2800 kompaniya bor...",
      textInf2:"HAIQIN erkaklar uchun hashamatli mexanik soat",
      textInf3:"Suv o'tkazmaydigan erkaklar qo'shaloq turbillonli avtomatik soat – butun dunyo bo'ylab bepul yetkazib berish bilan onlayn xarid qiling!",
  },
  ru: {
    yoqtragan:"понравилось",
    SAVATCHA:"Корзина",
    link1:"Часы",
    link2:"Кольца",
    link3:"Серьги",
    link4:"Браслеты",
    link5:"Клатчи",
    link6:"Цепочки",
    links1: "Скидки",
    links2: "Блог",
    links3: "Частые Вопросы",
    links4: "Доставка",
    links5:"Гарантия",
    links6:"Возврат",
     textTitle:"Мужские часы",
      textTitle1: "Qora erkaklar sirg'asi",
      КОНТАКТЫ:"КОНТАКТЫ",
      textInfo:"Ул. Аския, Яккасарайский район, Ташкент, Узбекистан",
      textInfo1:"СОЦИАЛЬНЫЕ СЕТИ",
      texttitle5:"Еще",
      Title23:"Последние новости",
      h2Text: "Как выбрать первые японские часы – советы эксперта",
      titleText:"Задумавшись о том, какие японские часы приобрести, следует держать в уме следующие цифры: в Японии существуют около 2800 фирм, так или иначе связанных с часовым ...",
      textInf2:"HAIQIN Мужские роскошные механические часы",
      textInf3:"Водонепроницаемые часы с двойным турбийоном мужские автоматические часы — купить товар онлайн с бесплатной доставкой до всему миру!",
  }
};

const translateBtn = document.querySelector(".tillar");

translateBtn.addEventListener("click", () => {
  lang = (lang === "ru") ? "uz" : "ru";

  translateBtn.textContent = (lang === "ru") ? "UZ" : "RU";

  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    el.textContent = translate[lang][key];
  });
});