# Картинки для сайту

Просто клади файлы в папку `img/` под этими именами — сайт сам их подхватит (сейчас вместо них показывается плейсхолдер с подписью пути).

Важно про AI-генерацию: модели часто рисуют руки с ошибками (лишний/неправильный палец, кривые ногти) — для темы "маникюр" это особенно заметно и порталит доверие с первого взгляда. Поэтому для рук/ногтей больше подходят реальные фото (свои или сток), а AI лучше использовать для некритичных фоновых картинок. Ниже — оба варианта на каждый файл.

| Файл | Что должно быть | Промпт для AI (Midjourney/DALL·E/SDXL) | Альтернатива: сток |
|---|---|---|---|
| `img/hero.jpg` | Крупный план ухоженных рук со свежим маникюром, тёплый свет | `close-up of elegant female hands with fresh glossy nail polish, warm natural window light, soft shadows, shallow depth of field, photorealistic, editorial beauty photography --ar 4:5` | Unsplash/Pexels: "manicure hands close up" |
| `img/course-1.jpg` | Процесс аппаратного маникюра — мастер работает фрезером | `nail technician using electric nail drill on client's hand, close-up, salon setting, soft studio light, photorealistic --ar 4:3` | Pexels: "nail technician manicure process" |
| `img/course-2.jpg` | Педикюр — ухоженные ступни, аккуратное покрытие | `close-up of feet with fresh pedicure, pastel nail polish, clean spa setting, soft light, photorealistic --ar 4:3` | Pexels: "pedicure feet spa" |
| `img/course-3.jpg` | Французский маникюр крупным планом | `close-up of hands with classic french manicure, clean white tips, neutral background, soft light, photorealistic --ar 4:3` | Unsplash: "french manicure close up" |
| `img/gallery-1.jpg`…`gallery-4.jpg` | Разные работы студенток (курс — разные формы/цвета) | `close-up of nail art manicure, [almond/square/oval] shape, [color] polish, salon photography, photorealistic --ar 4:5` (меняй форму/цвет в скобках на каждое фото) | Instagram/Pinterest мастеров маникюра (со своего аккаунта — не чужой без разрешения) |

**Лучший вариант на самом деле** — сфоткать реальные работы твоих студенток на телефон при дневном свете у окна (без вспышки в лоб) и назвать файлы как в таблице. Это и решает проблему с руками, и выглядит убедительнее любого AI-фото для лендинга, который продаёт живых людей.

Если нужен логотип/favicon — просто добавь `img/favicon.png` и подключи в `<head>` каждой страницы:
```html
<link rel="icon" href="img/favicon.png" type="image/png">
```
