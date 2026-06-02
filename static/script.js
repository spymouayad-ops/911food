const translations = {
    ar: {
        title: "911 FOOD",
        call: "اتصلوا بنا للاستفسار على الرقم: 0792377056",
        menu_btn: "قوائم الطعام الان",
        menu_title: "قائمة الطعام / Menu / Menu",
        pizza: " البيتزا", burger: "البورجر", drinks: " المشروبات", tacos: "الطاكوس", sweets: " تحليات",
        dev: "مطورة من قبل DJEBARI MOUAYAD - رقم الهاتف: 0792377056"
    },
    en: {
        title: "911 FOOD",
        call: "Call us for inquiries: 0792377056",
        menu_btn: "Food Menus Now",
        menu_title: "Menu",
        pizza: " Pizza", burger: " Burger", drinks: " Drinks", tacos: " Tacos", sweets: " Desserts",
        dev: "Developed by DJEBARI MOUAYAD - Phone: 0792377056"
    },
    fr: {
        title: "911 FOOD",
        call: "Contactez-nous pour toute question: 0792377056",
        menu_btn: "Menus de cuisine maintenant",
        menu_title: "Le Menu",
        pizza: " Pizza", burger: " Burger", drinks: " Boissons", tacos: " Tacos", sweets: " Desserts",
        dev: "Développé par DJEBARI MOUAYAD - Tél: 0792377056"
    }
};

// Set a CSS variable --vh to handle mobile browser dynamic toolbar height.
function setVh() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}
window.addEventListener('resize', setVh);
window.addEventListener('orientationchange', setVh);
document.addEventListener('DOMContentLoaded', setVh);
setVh();

function changeLanguage(lang) {
    document.body.style.direction = (lang === 'ar') ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

function openOrderModal(itemName) {
    document.getElementById('modal').style.display = 'block';
    document.getElementById('food_item_input').value = itemName;
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}