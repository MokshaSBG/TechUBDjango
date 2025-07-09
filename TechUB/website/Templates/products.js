const cardContainer1 = document.getElementById('card-container1');


const products = [
    ['T.UB Wireless Mouse','t.ubmouse.jpeg','20$'],
    ['Tech UB Mug','t.ubmug.jpeg','5$'],
    ['T.UB Pohone cover','t.ubphonecover.jpeg','3$'],
    ['T.UB Wallet','t.ubwallet.jpeg','10$'],
    ['Cap','t.ubcap1.jpeg','10$'],
    ['Cap','t.ubcap2.jpeg','10$'],
    ['Cap','t.ubcap3.jpeg','10$'],
    ['Cap','t.ubcap4.jpeg','10$'],
    ['Shoe','t.ubshoe1.jpeg','30$'],
    ['Shoe','t.ubshoe2.jpeg','30$'],
    ['Shoe','t.ubshoe3.jpeg','30$'],
    ['Shoe','t.ubshoe4.jpeg','30$'],
    ['T.UB white Tshirt','t.ubtshirt1.jpeg','20$'],
    ['T.UB Black Tshirt','t.ubtshirt2.jpeg','20$'],
    ['T.UB Blue Tshirt','t.ubtshirt3.jpeg','20$'],
    ['Tech UB Tshirt','t.ubtshirt4.jpeg','20$'],
    ['Bottle','t.ubbottle1.jpeg','20$'],
    ['Bottle','t.ubbottle2.jpeg','20$'],
    ['Bottle','t.ubbottle3.jpeg','20$'],
];

function carder(cardContainer,texts){
    for (let i = 0; i < texts.length; i++) {

        const card = document.createElement('div');
        card.className = 'itemcard';
    
        const img = document.createElement('img');
        img.src = `images/`+texts[i % texts.length][1];
        img.alt = texts[i % texts.length][0];
    
        const name = document.createElement('p');
        name.textContent = texts[i % texts.length][0];

        const price = document.createElement('p');
        price.textContent = texts[i % texts.length][2];

        const buynow = document.createElement('button');
        buynow.type = 'button';
        buynow.textContent = `Buy Now`
        buynow.id = 'item'+i;

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(buynow);
        cardContainer.appendChild(card);
    }
}


const hamburger = document.getElementById('hamburger');
const hammenu = document.getElementById('hammenu');
const menubar1 = document.getElementById('menubar1');
const menubar2 = document.getElementById('menubar2');
const menubar3 = document.getElementById('menubar3');

hamburger.addEventListener('click', () => {
    hammenu.classList.toggle('hammenu2');
    menubar1.classList.toggle('menubar1');
    menubar2.classList.toggle('menubar2');
    menubar3.classList.toggle('menubar3');
});


const themebutton = document.getElementById("themebutton");
const htmlelement = document.documentElement;

function changetheme(){
    if(themebutton.checked == true){
        htmlelement.classList.add('darkmode');
        htmlelement.classList.remove('lightmode');
    }else{
        htmlelement.classList.add('lightmode');
        htmlelement.classList.remove('darkmode');
    }
}


themebutton.addEventListener('click',changetheme);

carder(cardContainer1,products);