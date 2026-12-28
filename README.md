# Maftuna — Winter Night V4

## Yangilash

ZIP ichidagi barcha fayllarni mavjud GitHub repository ildiziga joylang. **index.html, style.css, script.js, village.js** bir darajada, barcha media, 3D model va kutubxonalar **assets/** papkasida bo‘lsin. V4 da alohida turntable papkasi kerak emas. Vercel framework: Other, build command: bo‘sh, output: . (root). Commit'dan keyin Vercel qayta deploy qiladi.

## V4

- Quti fotografik bir butun obyekt: lenta baxmal qutini o‘raydi, tugun qopqoqqa tegib turadi. Barmoqni lenta uchida ushlab pastga tortish 16 bosqichli, bitta sprite ichidagi untying animatsiyasini boshqaradi. Yetarli masofadan oldin qo‘yib yuborilsa qayta bog‘lanadi. Keyin qopqoq ochiladi.
- Ichkaridagi uy, loglar, derazalar, qorli archalar, o‘rindiqlar va fonarlar Blender'da yaratilgan haqiqiy 3D geometriya (GLB) va teksturalardir. Three.js yordamida bir butun platforma 15 soniyada 360° uzluksiz aylanadi. Shisha va yog‘och taglik qimirlamaydi. WebGL ishlamasa, o‘sha modeldan Blender'da render qilingan 14 soniyalik uzluksiz MP4 ishlaydi.
- Sir ochilganda 3D manzara yo‘qoladi, tabiiy fotografik binafsha aurora animatsiyasi ko‘rinadi. Yozuv oyna egriligiga moslab harflar bo‘yicha chiziladi, pastdan kirib yuqoridan nurga aylanib chiqib ketadi.
- Jingle Bells 99 soniya, Für Elise 134 soniya, so‘ng yakuniy Jingle Bells 15 soniya. Avtomatik ovoz cheklansa musiqa tugmasini bosing.
- Matn script.js ichidagi lines massivida.

## Tekshiruv va chegaralar

Blender'da modelning old, yon va orqa tomoni real render qilindi; MP4 davomiyligi va sahna holatlari kod orqali tekshirildi. Quti animatsiyasi fotoreal tasvirlar asosidagi vizual simulyatsiya, to‘liq fizik mato simulyatsiyasi emas. 3D manzara original suratga mutlaqo aynan o‘xshamaydi; u original, teksturali miniature 3D model. Jonli telefon brauzerida yakuniy vizual sinov qilinmagan.
