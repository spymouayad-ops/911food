const translations = {
    ar: {
        title: "911 FOOD",
        call: "اتصلوا بنا للاستفسار على الرقم: 012345678",
        menu_btn: "قوائم الطعام الان",
        menu_title: "قائمة الطعام / Menu / Menu",
        pizza: "1 البيتزا", burger: "2 البورجر", drinks: "3 المشروبات", tacos: "4 الطاكوس", sweets: "5 تحليات",
        dev: "مطورة من قبل DJEBARI MOUAYAD - رقم الهاتف: 0792377056"
    },
    en: {
        title: "911 FOOD",
        call: "Call us for inquiries: 012345678",
        menu_btn: "Food Menus Now",
        menu_title: "Menu",
        pizza: "1 Pizza", burger: "2 Burger", drinks: "3 Drinks", tacos: "4 Tacos", sweets: "5 Desserts",
        dev: "Developed by DJEBARI MOUAYAD - Phone: 0792377056"
    },
    fr: {
        title: "911 FOOD",
        call: "Contactez-nous pour toute question: 012345678",
        menu_btn: "Menus de cuisine maintenant",
        menu_title: "Le Menu",
        pizza: "1 Pizza", burger: "2 Burger", drinks: "3 Boissons", tacos: "4 Tacos", sweets: "5 Desserts",
        dev: "Développé par DJEBARI MOUAYAD - Tél: 0792377056"
    }
};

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