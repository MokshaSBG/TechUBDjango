function carder2(cardcontainer,arry1){
    for (let i = 0; i < arry1.length; i++) {
        const link1 = document.createElement('a');
        link1.href = arry1[i][0];

        const card = document.createElement('div');
        card.className = 'card';

        const image = document.createElement('img');
        image.src = `images/`+arry1[i][1];
        image.alt = arry1[i][2];

        const text = document.createElement('p');
        text.textContent = arry1[i][2];

        card.appendChild(image);
        card.appendChild(text);
        link1.appendChild(card)
        cardcontainer.appendChild(link1);
    }
}

function carder1(container,texts,count){
    const btn = document.createElement('button');
    btn.textContent = `Show all`;
    btn.type = 'button'
    btn.className = 'showmorebtn';

    const cardcontainer = document.createElement('div');
    cardcontainer.className = 'itemcard-container';

    btn.addEventListener('click',() => {
        if(btn.textContent == 'Show all'){
            cardcontainer.innerHTML = '';
            btn.textContent =`Show few`;
            count = texts.length;
        }else{
            cardcontainer.innerHTML = '';
            btn.textContent =`Show all`;
            count = 4;
        }
        carder(cardcontainer,texts,count);
    });
    carder(cardcontainer,texts,count);
    container.appendChild(cardcontainer);
    container.appendChild(btn);
}

function carder(cardContainer,texts,count){
    for (let i = 0; i < count; i++) {

        const card = document.createElement('div');
        card.className = 'itemcard';
    
        const img = document.createElement('img');
        img.src = `images/`+texts[i % texts.length][1];
        img.alt = texts[i % texts.length][0];
    
        const text = document.createElement('p');
        text.textContent = texts[i % texts.length][0];

        const button = document.createElement('button');
        button.textContent = `Learn more`;
        button.type = 'button';
        button.onclick = nocomponent;
    
        card.appendChild(img);
        card.appendChild(text);
        card.appendChild(button);
        cardContainer.appendChild(card);
    }
    
}

function carder3(){
    for(i=0;i<upcominglist.length;i++){
        const card = document.createElement('div');
        card.className = 'upcomingcard'

        const image = document.createElement('img');
        image.src = `images/`+upcominglist[i][1];
        image.alt = upcominglist[i][0];

        const details = document.createElement('div');
        details.className = 'upcoming-details';

        const itemname = document.createElement('h3');
        itemname.textContent = upcominglist[i][0];

        const itemdetails = document.createElement('p');
        itemdetails.textContent = upcominglist[i][2];

        upcomingcardcontainer.appendChild(card);
        card.appendChild(image);
        card.appendChild(details);
        details.appendChild(itemname);
        details.appendChild(itemdetails);
    }

}

function nocomponent(){
    alert("No content avialable");
}

const productscont = document.getElementById('Devices');
const brandscont = document.getElementById('brands');

const productlist = [
    ['#phones','phonelogo.png','Phones'],
    ['#laptops','laptoplogo.png','Laptops'],
    ['#watches','watchlogo.png','Watches'],
    ['#vr','vrheadsetlogo.png','VR/AR'],
];

const brandlist = [
    ['#samsung','samsunglogo.png','Samsung'],
    ['#apple','applelogo.png','Apple'],
    ['#huawei','huaweilogo.png','Huawei'],
    ['#xiaomi','xiaomilogo.png','Xiaomi'],
    ['#meta','metalogo.png','Meta'],
];


const samsung = document.getElementById('samsung');
const apple = document.getElementById('apple');
const huawei = document.getElementById('huawei');
const xiaomi = document.getElementById('xiaomi');
const meta = document.getElementById('meta');

const samsunglist = [
    ['Samsung Galaxy S24 FE','samsunggalaxys24fe.png'],
    ['Galaxy Watch Ultra','galaxywatchultra.png'],
    ['Galaxy Book 5 pro 360','galaxybook5pro360.png'],
    ['Samsung Galaxy S24 Ultra','samsunggalaxys24ultra.png'],
    ['Samsung Galaxy s24 +','samsunggalaxys24plus.png'],
];

const applelist = [
    ['iphone 16 Pro Max','iphone16promax.png'],
    ['iPhone 16 plus','iphone16plus.png'],
    ['Apple Watch series 10','applewatchserise10.png'],
    ['Apple vision pro','applevisionpro.png'],
    ['M3 Mac book pro','m3macbookpro.png'],
];

const huaweilist = [
    ['Huawei mate XT','huaweimatext.png'],
    ['Huawei Watch GT5','huaweiwatchgt5.png'],
    ['Huawei mate X3','huaweimatex3.png'],
    ['Huawei mate 60 pro','huaweimate60pro.png'],
];

const xiaomilist = [
    ['Xiaomi 14T','xiaomi14T.png'],
    ['Xiaomi Watch 2','xiaomiwatch2.png'],
    ['Redmi 14c','redmi14c.png'],
    ['Xiaomi Watch S3','xiaomiwatchs3.png'],
];

const metalist = [
    ['Meta Quest 3s','metaquest3s.png'],
    ['Meta orion','metaorion.png'],
    ['Meta Quest 3','metaquest3.png'],
    ['Meta Quest 2','metaquest2.png']
];

const phones = document.getElementById('phones');
const laptops = document.getElementById('laptops');
const watches = document.getElementById('watches');
const vrar = document.getElementById('vr');

const phoneslist = [
    ['Samsung Galaxy S24 FE','samsunggalaxys24fe.png'],
    ['Xiaomi 14T','xiaomi14T.png'],
    ['Huawei mate XT','huaweimatext.png'],
    ['iphone 16 Pro Max','iphone16promax.png'],
    ['iPhone 16 plus','iphone16plus.png'],
    ['Huawei mate X3','huaweimatex3.png'],
    ['Huawei mate 60 pro','huaweimate60pro.png'],
    ['Samsung Galaxy S24 Ultra','samsunggalaxys24ultra.png'],
    ['Redmi 14c','redmi14c.png'],
    ['Nothing Phone(2a)','nothingphone2a.png'],
];

const laptopslist = [
    ['Galaxy Book 5 pro 360','galaxybook5pro360.png'],
    ['M3 Mac book pro','m3macbookpro.png'],
    ['Lenovo Think pad E16','lenovothinkpade16.png'],
    ['MSI Katana A17','msikatanaa17.png'],
    ['MSI Sword 17','msisword17.png'],
    ['MSI Raider A18','msiraidera18.png'],
];

const watcheslist = [
    ['Xiaomi Watch 2','xiaomiwatch2.png'],
    ['Huawei Watch GT5','huaweiwatchgt5.png'],
    ['Apple Watch series 10','applewatchserise10.png'],
    ['Galaxy Watch Ultra','galaxywatchultra.png'],
    ['Xiaomi Watch S3','xiaomiwatchs3.png'],
];

const vrlist=[
    ['Meta Quest 3s','metaquest3s.png'],
    ['Meta orion','metaorion.png'],
    ['Meta Quest 3','metaquest3.png'],
    ['Apple vision pro','applevisionpro.png'],
    ['Meta Quest 2','metaquest2.png']
];


const heroimages = [
    "images/heroimg1.jpg",
    "images/heroimg2.jpg",
    "images/heroimg3.jpg"
];

let currentIndex = 0;

function heroimgchanger(){
    const heroimg = document.getElementById("heroimage");
    currentIndex = (currentIndex+1)%heroimages.length;
    heroimg.src = heroimages[currentIndex];
}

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

const upcominglist =[
    ['Google pixel 9A','pixel9a.png','The Google Pixel 9a, expected to launch in March 2025, is anticipated to be a budget-friendly addition to Google’s smartphone lineup. It might feature a design refresh, moving away from the iconic camera bar to a more streamlined look with a dual-camera system contained within an oval on the left-hand side. The Pixel 9a is rumored to have a bigger display compared to its predecessor, the Pixel 8a, and could be powered by the new Tensor G4 processor. The base variant might be priced around $499.'],
    ['M4 Macbook','m4macbook.png','M4 MacBook lineup is expected to launch in late 2024, featuring significant upgrades over previous models. The new lineup will include the 14-inch and 16-inch MacBook Pro models, equipped with M4, M4 Pro, and M4 Max chips. These chips, built on a refined 3-nanometer process, promise enhanced performance and efficiency. The base 14-inch MacBook Pro will start with 16GB of RAM, a notable increase from the previous 8GB. Design-wise, no major changes are anticipated, maintaining the sleek look introduced in 2021. Additionally, the 14-inch model will feature three Thunderbolt 4 ports, supporting up to two external displays. Prices are expected to start at $1,599 for the entry-level mode'],
    ['i phone SE 4','iphonese4.png','The iPhone SE 4, expected in 2025, will feature a 6.06-inch OLED display and the A18 chipset, similar to the iPhone 16 series. It will have a 48MP rear camera, a 12MP front camera, and support for Wi-Fi 6. The design will move away from the traditional home button, adopting a more modern look. With IP68-rated water and dust resistance, it aims to offer high-end features at a starting price of around $699.'],
]

const upcomingcardcontainer = document.getElementById('upcoming');



var samsungcount = 4;
var applecount = 4;
var huaweicount = 4;
var xiaomicount = 4;
var metacount = 4
var phonescount = 4;
var laptopscount = 4;
var watchescount = 4;
var vrarcount = 4;




heroimgchanger();
carder2(brandscont,brandlist);
carder2(productscont,productlist);
carder1(samsung,samsunglist,samsungcount);
carder1(apple,applelist,applecount);
carder1(huawei,huaweilist,huaweicount);
carder1(xiaomi,xiaomilist,xiaomicount);
carder1(meta,metalist,metacount);
carder1(phones,phoneslist,phonescount);
carder1(laptops,laptopslist,laptopscount);
carder1(watches,watcheslist,watchescount);
carder1(vrar,vrlist,vrarcount);
carder3();




setInterval(heroimgchanger,3000);


