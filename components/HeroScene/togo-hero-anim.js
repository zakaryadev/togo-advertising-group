/*!
 * TOGO GROUP — Hero animatsiya: «Bo‘sh devordan — shahar belgisigacha»
 * 5 sahna: o‘lchov → UV bosma → kran bilan montaj → 3D harflar + LED → shahar ko‘rdi
 * Tun / kunduz: sayt mavzusiga (html[data-theme="dark|light"]) o‘zi moslashadi,
 *   paneldagi ☀/☾ tugma bilan qo‘lda almashtirsa ham bo‘ladi.
 * Qo‘yish: <div data-togo-hero-anim></div>  — o‘zi ishga tushadi.
 * Til: <html lang="uz|ru|en"> dan o‘qiydi; yoki TogoHeroAnim.setLang('uz').
 * Rejim: data-mode="day|night" bilan majburlash mumkin; yoki TogoHeroAnim.setMode('day').
 */
(function () {
  'use strict';
  if (window.TogoHeroAnim) return;

  const NS = 'http://www.w3.org/2000/svg';
  const T = 18.4;
  const SC = [0, 2.2, 5.4, 8.6, 11.4, T];
  const I18N = {
    ru: { cap: ['Пустая стена', 'Точность', 'Высота', 'Сила бренда', 'Город ваш'],
          tag: ['Здесь могла быть ваша реклама.', '1440 dpi. Каждая капля на месте.', 'Монтируем там, куда другие не дотянутся.', 'Реклама, которая работает.', 'Вас видят на каждом шагу.'],
          seg: ['Стена', 'Печать', 'Высота', 'Сила', 'Город'],
          slogan: ['РЕКЛАМА,', 'КОТОРАЯ', 'РАБОТАЕТ'],
          labels: ['Объёмные буквы', 'Баннер', 'LED-экран', 'Панель-кронштейн', 'Стела', 'Флаги', 'Флаги-паруса', 'Брендинг авто'], m: 'м',
          aria: 'Анимация TOGO GROUP: от пустой стены до объёмных букв, баннера, LED-экрана, стелы, флагов и брендинга транспорта',
          pause: 'Пауза', play: 'Воспроизвести', toDay: 'Дневной вид', toNight: 'Ночной вид' },
    uz: { cap: ['Bo‘sh devor', 'Aniqlik', 'Balandlik', 'Brend kuchi', 'Shahar sizniki'],
          tag: ['Bu yerda sizning reklamangiz bo‘lishi mumkin edi.', '1440 dpi. Har bir tomchi o‘z joyida.', 'Boshqalar yetolmagan joyga o‘rnatamiz.', 'Ishlaydigan reklama.', 'Sizni har qadamda ko‘rishadi.'],
          seg: ['Devor', 'Bosma', 'Balandlik', 'Kuch', 'Shahar'],
          slogan: ['ISHLAYDIGAN', 'REKLAMA'],
          labels: ['Hajmli harflar', 'Banner', 'LED ekran', 'Panel-kronshteyn', 'Stela', 'Bayroqlar', 'Parus bayroqlar', 'Avto reklama'], m: 'm',
          aria: 'TOGO GROUP animatsiyasi: bo‘sh devordan hajmli harflar, banner, stela va avto reklamagacha',
          pause: 'To‘xtatish', play: 'Davom ettirish', toDay: 'Kunduzgi ko‘rinish', toNight: 'Tungi ko‘rinish' },
    en: { cap: ['Empty wall', 'Precision', 'Height', 'Brand power', 'The city is yours'],
          tag: ['Your ad could be here.', '1440 dpi. Every drop in place.', 'We install where others can’t reach.', 'Advertising that works.', 'Seen at every turn.'],
          seg: ['Wall', 'Print', 'Height', 'Power', 'City'],
          slogan: ['ADVERTISING', 'THAT WORKS'],
          labels: ['3D letters', 'Banner', 'LED screen', 'Blade sign', 'Pylon sign', 'Flags', 'Feather flags', 'Vehicle wrap'], m: 'm',
          aria: 'TOGO GROUP animation: from an empty wall to 3D letters, a banner, a pylon sign and a branded bus',
          pause: 'Pause', play: 'Play', toDay: 'Day view', toNight: 'Night view' }
  };
  // TOGO GROUP logosi (vektor): dumaloq belgi 100×100 va «TOGO GROUP» harflari (balandligi 100)
  const LOGO = {"emblem": "M14.7 22.3 11.0 27.8 8.8 32.3 6.7 38.2 5.9 41.7 5.3 46.4 5.5 55.4 7.0 62.4 8.6 67.1 10.4 71.0 13.5 75.9 15.5 78.5 19.8 83.0 22.3 85.1 26.4 87.9 30.9 90.4 33.7 91.6 38.9 93.3 46.4 94.5 55.4 94.3 62.4 92.8 67.1 91.2 71.0 89.4 75.9 86.3 78.5 84.3 82.8 80.2 85.1 77.5 89.6 70.6 91.0 67.5 92.8 62.4 93.9 58.1 94.5 53.4 94.3 45.2 45.0 45.2 45.6 48.5 46.6 50.5 49.3 53.2 52.8 54.6 54.2 54.8 84.5 54.8 84.7 55.0 83.6 59.7 82.0 64.2 80.4 67.5 78.3 70.6 76.7 72.6 73.0 76.3 70.1 78.5 66.1 81.0 59.3 83.6 52.6 84.9 46.4 84.9 40.5 83.8 35.8 82.2 31.9 80.2 28.6 77.9 23.3 72.8 21.1 69.9 17.8 64.2 16.0 58.9 14.9 52.8 14.9 22.3ZM29.2 10.2 24.9 12.9 24.9 52.6 25.4 55.0 26.6 59.1 28.0 62.2 30.9 66.3 34.6 69.7 39.3 72.6 43.1 74.0 47.4 74.8 53.8 74.6 56.0 74.2 59.1 73.2 63.8 70.8 66.5 68.7 69.7 65.2 49.1 65.2 45.0 64.2 43.1 63.4 40.5 61.6 38.0 59.1 37.0 57.7 35.0 53.0 34.6 50.7 34.6 34.8 34.8 34.6 69.7 34.6 66.7 31.3 63.8 29.0 60.5 27.2 56.6 25.8 52.1 24.9 34.8 24.9 34.6 24.7 34.6 8.0ZM44.6 5.5 44.6 15.1 53.4 14.9 58.9 16.0 63.6 17.6 68.7 20.2 72.8 23.3 77.5 28.2 80.2 32.1 81.6 35.0 92.0 35.0 88.8 27.8 86.7 24.5 84.0 21.1 78.5 15.5 73.4 11.9 67.1 8.6 59.9 6.3 53.6 5.3ZM47.0 0.0 41.5 0.6 37.6 1.4 29.9 4.1 25.4 6.3 20.0 9.8 16.8 12.5 12.5 16.8 9.8 20.0 6.3 25.4 2.9 32.9 1.4 37.6 0.6 41.5 0.0 47.0 0.0 52.8 0.6 58.3 1.4 62.2 4.1 69.9 6.3 74.4 9.8 79.8 12.5 83.0 16.8 87.3 20.0 90.0 25.4 93.5 32.9 96.9 37.6 98.4 41.5 99.2 46.8 99.8 53.0 99.8 58.3 99.2 62.2 98.4 66.9 96.9 70.3 95.5 75.5 92.8 79.8 90.0 83.0 87.3 87.3 83.0 90.0 79.8 92.8 75.5 95.5 70.3 97.3 65.6 98.4 62.2 99.4 56.9 99.8 52.8 99.8 47.0 99.4 42.9 98.4 37.6 95.5 29.4 92.8 24.3 90.0 20.0 87.3 16.8 83.0 12.5 79.8 9.8 75.5 7.0 70.3 4.3 66.9 2.9 62.2 1.4 58.3 0.6 52.8 0.0ZM46.6 2.5 53.2 2.5 56.9 2.9 62.0 3.9 66.5 5.3 74.4 9.2 78.1 11.7 81.6 14.5 85.3 18.2 88.1 21.7 90.6 25.4 93.7 31.3 95.3 35.8 96.5 40.5 97.3 46.8 97.3 53.0 96.9 56.9 95.7 62.6 94.5 66.5 90.6 74.4 88.1 78.1 85.3 81.6 81.6 85.3 78.1 88.1 73.4 91.2 68.5 93.7 61.1 96.1 53.2 97.3 44.4 97.1 36.4 95.5 31.3 93.7 26.4 91.2 19.8 86.7 13.1 80.0 8.6 73.4 6.1 68.5 4.3 63.4 3.3 59.3 2.5 53.2 2.7 44.4 4.3 36.4 6.1 31.3 8.6 26.4 13.1 19.8 19.8 13.1 26.4 8.6 31.3 6.1 36.4 4.3 40.5 3.3Z", "glyphs": [{"x": 0.0, "w": 49.7, "d": "M0.0 0.0 0.0 20.0 13.7 20.0 14.3 20.6 14.3 99.4 34.3 99.4 34.3 20.6 34.9 20.0 48.6 20.0 49.1 19.4 49.1 0.0Z"}, {"x": 58.9, "w": 54.9, "d": "M6.3 2.3 2.9 5.7 0.0 13.7 0.0 85.1 1.1 90.3 2.9 93.7 5.7 96.6 13.7 99.4 40.6 99.4 45.1 98.3 48.6 96.6 51.4 93.7 53.1 90.3 54.3 84.6 54.3 14.9 53.1 9.1 51.4 5.7 48.0 2.3 41.1 0.0 13.1 0.0ZM20.0 20.0 33.7 20.0 34.3 20.6 34.3 78.9 33.7 79.4 20.0 79.4 19.4 78.9 19.4 20.6Z"}, {"x": 122.9, "w": 54.9, "d": "M7.4 1.7 2.9 5.7 1.1 9.1 0.0 14.9 0.0 84.6 1.1 90.3 5.7 96.6 13.7 99.4 40.6 99.4 45.1 98.3 48.6 96.6 51.4 93.7 54.3 85.7 54.3 44.6 30.9 44.6 34.9 57.1 34.9 78.9 34.3 79.4 20.6 79.4 20.0 78.9 20.0 20.6 20.6 20.0 34.3 20.0 34.9 20.6 34.9 29.7 54.3 29.7 54.3 13.7 53.1 9.1 51.4 5.7 48.0 2.3 41.1 0.0 13.1 0.0Z"}, {"x": 186.9, "w": 54.9, "d": "M9.1 1.1 5.7 2.9 2.3 6.9 1.1 9.1 0.0 16.0 0.0 83.4 1.7 91.4 5.1 96.0 9.1 98.3 13.7 99.4 40.6 99.4 48.0 97.1 51.4 93.7 54.3 86.3 54.3 13.1 52.6 7.4 50.3 4.0 48.0 2.3 41.1 0.0 13.1 0.0ZM20.6 20.0 34.3 20.0 34.9 20.6 34.9 78.9 34.3 79.4 20.6 79.4 20.0 78.9 20.0 20.6Z"}, {"x": 285.7, "w": 54.9, "d": "M8.6 1.1 4.0 4.0 1.1 8.6 0.0 12.6 0.0 86.3 2.3 93.1 6.3 97.1 13.7 99.4 40.6 99.4 45.1 98.3 50.3 94.9 52.0 92.6 53.7 87.4 54.3 45.1 53.7 44.6 30.3 44.6 34.3 56.0 34.3 78.9 33.7 79.4 20.0 79.4 19.4 78.9 19.4 20.6 20.0 20.0 33.7 20.0 34.3 20.6 34.3 29.7 54.3 29.7 54.3 17.1 52.6 8.0 48.6 2.9 41.1 0.0 13.1 0.0Z"}, {"x": 349.7, "w": 58.9, "d": "M0.0 0.0 0.0 99.4 19.4 99.4 19.4 50.9 20.0 50.3 22.3 54.9 38.9 99.4 58.3 99.4 43.4 55.4 49.1 54.3 51.4 52.0 53.7 45.1 54.3 16.0 53.7 11.4 52.0 6.9 48.6 2.9 41.1 0.0ZM20.0 20.0 33.7 20.0 34.3 20.6 34.3 39.4 33.7 40.0 20.6 40.0 19.4 38.9 19.4 20.6Z"}, {"x": 413.7, "w": 54.9, "d": "M6.3 2.3 2.3 6.3 0.0 13.7 0.0 85.7 1.1 90.3 2.9 93.7 5.7 96.6 13.7 99.4 40.6 99.4 45.1 98.3 48.6 96.6 52.0 92.6 53.1 90.3 54.3 84.0 54.3 15.4 53.1 9.1 51.4 5.7 48.6 2.9 41.1 0.0 13.1 0.0ZM20.0 20.0 33.7 20.0 34.3 20.6 34.3 78.9 33.7 79.4 20.0 79.4 19.4 78.9 19.4 20.6Z"}, {"x": 477.7, "w": 54.9, "d": "M0.0 0.0 0.0 84.6 1.1 90.3 2.9 93.7 5.7 96.6 13.7 99.4 40.6 99.4 45.1 98.3 48.6 96.6 51.4 93.7 53.1 90.3 54.3 85.1 54.3 0.0 34.9 0.0 34.9 78.9 34.3 79.4 20.6 79.4 20.0 78.9 20.0 0.0Z"}, {"x": 541.7, "w": 54.9, "d": "M41.1 0.0 0.0 0.0 0.0 99.4 20.0 99.4 20.0 60.0 20.6 59.4 44.6 58.9 49.7 56.0 53.1 50.9 54.3 46.3 54.3 13.1 52.0 6.3 48.0 2.3ZM20.6 20.0 34.3 20.0 34.9 20.6 34.9 38.9 33.7 40.0 20.6 40.0 20.0 39.4 20.0 20.6Z"}], "total": 596.6};
  // To‘liq logo (asl o‘lcham 1639×489): belgi + TOGO GROUP + ADVERTISING — tomdagi hajmli reklama uchun
  const LOGO_FULL = {"w": 1639, "h": 489, "emblem": "M72 109 54 136 43 158 33 187 29 204 26 227 27 271 34 305 42 328 51 347 66 371 76 384 97 406 109 416 129 430 151 442 190 456 227 462 271 461 305 454 328 446 347 437 371 422 384 412 405 392 416 379 438 345 454 305 459 284 462 261 461 221 220 221 223 237 228 247 241 260 258 267 413 268 414 269 409 292 401 314 393 330 383 345 357 373 343 384 323 396 290 409 257 415 227 415 198 410 175 402 156 392 140 381 114 356 103 342 87 314 78 288 73 258ZM168 39 143 50 122 63 122 257 130 289 137 304 151 324 169 341 192 355 211 362 232 366 263 365 289 358 312 346 325 336 341 319 240 319 220 314 211 310 198 301 181 282 171 259 169 248 169 170 341 169 326 153 312 142 296 133 277 126 255 122 170 122ZM218 27 218 74 261 73 288 78 311 86 336 99 356 114 379 138 392 157 399 171 450 171 434 136 411 103 384 76 359 58 328 42 293 31 262 26ZM230 0 203 3 184 7 146 20 124 31 98 48 82 61 61 82 48 98 31 124 14 161 3 203 0 230 0 258 3 285 7 304 20 342 31 364 48 390 61 406 82 427 98 440 124 457 161 474 203 485 229 488 259 488 285 485 304 481 344 467 369 454 390 440 406 427 427 406 440 390 454 369 467 344 476 321 481 304 486 278 488 258 488 230 486 210 481 184 467 144 454 119 440 98 427 82 406 61 390 48 369 34 327 14 285 3 258 0ZM228 12 260 12 278 14 303 19 325 26 364 45 382 57 399 71 417 89 431 106 443 124 458 153 466 175 472 198 476 229 476 259 474 278 468 306 462 325 443 364 431 382 417 399 399 417 382 431 359 446 335 458 299 470 260 476 217 475 178 467 153 458 129 446 97 424 64 391 42 359 30 335 21 310 16 290 12 260 13 217 21 178 30 153 42 129 64 97 97 64 129 42 153 30 178 21 198 16Z", "r1": ["M595 51 595 86 620 87 620 225 655 225 655 87 681 85 681 51Z", "M716 52 709 55 703 61 698 75 698 200 700 209 703 215 708 220 722 225 769 225 777 223 783 220 788 215 791 209 793 199 793 77 791 67 788 61 782 55 770 51ZM733 86 758 87 757 190 732 189Z", "M823 54 815 61 812 67 810 77 810 199 812 209 820 220 834 225 881 225 889 223 895 220 900 215 905 201 905 129 864 129 871 151 871 189 846 190 845 87 870 86 871 103 905 103 905 75 903 67 900 61 894 55 882 51 833 51Z", "M932 56 926 63 922 79 922 197 925 211 931 219 938 223 946 225 993 225 1006 221 1012 215 1017 202 1017 74 1014 64 1006 55 994 51 945 51ZM958 86 983 87 982 190 957 189Z", "M1110 53 1102 58 1097 66 1095 73 1095 202 1097 210 1106 221 1119 225 1166 225 1174 223 1183 217 1186 213 1189 204 1190 130 1148 129 1155 149 1155 189 1130 190 1129 87 1154 86 1155 103 1190 103 1190 81 1187 65 1180 56 1167 51 1118 51Z", "M1207 51 1207 225 1241 225 1242 139 1274 224 1309 225 1283 148 1293 146 1297 142 1301 130 1302 79 1298 63 1292 56 1279 51ZM1242 86 1267 87 1266 121 1243 121 1241 119Z", "M1334 53 1323 62 1319 75 1319 201 1321 209 1324 215 1329 220 1343 225 1390 225 1398 223 1404 220 1410 213 1414 198 1414 78 1412 67 1409 61 1404 56 1391 51 1342 51ZM1354 86 1379 87 1378 190 1353 189Z", "M1431 51 1431 199 1433 209 1436 215 1441 220 1455 225 1502 225 1510 223 1516 220 1521 215 1526 200 1526 51 1492 51 1491 190 1466 189 1466 51Z", "M1620 52 1543 51 1543 225 1578 225 1579 155 1621 154 1630 149 1636 140 1638 132 1638 74 1634 62 1627 55ZM1579 86 1604 87 1604 119 1602 121 1578 120Z"], "r2": ["M648 273 617 436 648 436 650 422 652 420 683 420 685 423 687 436 718 437 688 274ZM668 312 679 387 656 388 656 379 666 317Z", "M735 273 735 437 788 437 800 436 810 433 814 430 818 423 821 407 821 300 818 286 815 281 809 276 796 273ZM767 305 788 306 790 310 791 367 790 402 788 404 765 403Z", "M833 273 863 436 899 437 902 428 929 273 897 274 883 378 880 373 875 353 865 274Z", "M943 273 943 436 1011 437 1011 404 974 403 974 371 1007 369 1007 339 976 339 974 335 974 307 1011 305 1011 273Z", "M1028 273 1027 436 1058 437 1059 368 1067 375 1089 436 1121 437 1097 367 1098 364 1107 361 1111 357 1113 352 1114 297 1111 285 1106 279 1095 274ZM1059 306 1082 307 1081 339 1058 338Z", "M1127 273 1126 305 1150 307 1150 437 1180 437 1180 307 1186 305 1203 305 1203 273Z", "M1218 273 1218 436 1248 437 1249 273Z", "M1281 274 1272 278 1266 286 1264 294 1263 326 1265 342 1270 351 1277 356 1308 370 1318 377 1318 397 1314 405 1301 406 1296 403 1294 387 1264 387 1263 405 1265 420 1268 427 1273 432 1282 436 1330 436 1339 432 1345 425 1347 419 1347 360 1344 354 1337 348 1299 330 1296 327 1295 307 1298 305 1306 304 1317 305 1318 320 1347 321 1347 292 1342 281 1332 274Z", "M1363 273 1363 436 1393 437 1393 273Z", "M1411 273 1411 436 1441 437 1443 347 1465 405 1475 436 1507 437 1508 274 1478 273 1477 275 1478 339 1477 353 1475 359 1449 273Z", "M1540 273 1531 280 1528 286 1526 297 1526 411 1528 422 1535 432 1548 437 1600 436 1611 429 1616 418 1617 346 1578 346 1584 364 1584 403 1560 404 1559 305 1583 304 1584 320 1617 320 1617 298 1615 286 1608 276 1596 271 1547 271Z"]};
  // Brend ranglari (ikkala rejimda bir xil). Qolganlari CSS o‘zgaruvchilari: '@nom' → var(--k-nom)
  const C = { y: '#FFC61A', yl: '#FFD24D', yd: '#C99400', dk: '#0b111d', navy: '#16203a' };
  const SANS = "Onest, Manrope, 'Segoe UI', system-ui, sans-serif";
  const MONO = "'JetBrains Mono', 'Space Mono', ui-monospace, Consolas, monospace";

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const P = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  const eio = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const eo = p => 1 - Math.pow(1 - p, 3);
  const ei = p => p * p * p;
  const bounce = p => {
    const n = 7.5625, d = 2.75;
    if (p < 1 / d) return n * p * p;
    if (p < 2 / d) return n * (p -= 1.5 / d) * p + .75;
    if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + .9375;
    return n * (p -= 2.625 / d) * p + .984375;
  };
  const f2 = v => Math.round(v * 100) / 100;
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function el(tag, a, p) {
    const e = document.createElementNS(NS, tag);
    let st = '';
    if (a) for (const k in a) { const v = a[k]; if (typeof v === 'string' && v[0] === '@') st += k + ':var(--k-' + v.slice(1) + ');'; else e.setAttribute(k, v); }
    if (st) e.setAttribute('style', st);
    if (p) p.appendChild(e);
    return e;
  }
  function S(e, k, v) { const c = e.__c || (e.__c = {}); if (c[k] !== v) { c[k] = v; e.setAttribute(k, v); } }
  function vis(e, on) { S(e, 'display', on ? 'inline' : 'none'); }
  function L(e, x1, y1, x2, y2) { S(e, 'x1', f2(x1)); S(e, 'y1', f2(y1)); S(e, 'x2', f2(x2)); S(e, 'y2', f2(y2)); }
  function clear(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function txt(e, s) { if (e.textContent !== s) e.textContent = s; }
  function fit(e, max) {
    e.removeAttribute('textLength');
    let w = 0; try { w = e.getComputedTextLength(); } catch (_) { /* hidden */ }
    if (!w) w = e.textContent.length * parseFloat(e.getAttribute('font-size')) * .64;
    if (w > max) { e.setAttribute('textLength', max); e.setAttribute('lengthAdjust', 'spacingAndGlyphs'); }
  }
  function detectLang(root) {
    const v = (root.getAttribute('data-lang') || document.documentElement.getAttribute('lang') || 'ru').toLowerCase().slice(0, 2);
    return I18N[v] ? v : 'ru';
  }
  function themeMode() {
    const H = document.documentElement, B = document.body;
    const th = ((H.getAttribute('data-theme') || '') + ' ' + ((B && B.getAttribute('data-theme')) || '')).toLowerCase();
    if (/light/.test(th)) return 'day';
    if (/dark/.test(th)) return 'night';
    const c = (' ' + H.className + ' ' + (B ? B.className : '') + ' ').toLowerCase();
    if (/\slight\s/.test(c)) return 'day';
    if (/\sdark\s/.test(c)) return 'night';
    const h = new Date().getHours();
    return h >= 7 && h < 19 ? 'day' : 'night';
  }

  // Kamera: [vaqt, fokusX, fokusY, masshtab]
  const CAM = [[0, 420, 322, 1.42], [2.2, 420, 322, 1.42], [2.9, 410, 385, 1.6], [5.4, 410, 385, 1.6], [6.1, 450, 345, 1.2],
               [8.6, 450, 345, 1.2], [9.25, 410, 205, 1.65], [11.4, 410, 205, 1.65], [12.8, 400, 318, 1], [T, 400, 318, 1]];
  function camAt(t) {
    for (let i = 0; i < CAM.length - 1; i++) {
      const a = CAM[i], b = CAM[i + 1];
      if (t <= b[0]) { const p = eio(P(t, a[0], b[0])); return [lerp(a[1], b[1], p), lerp(a[2], b[2], p), lerp(a[3], b[3], p)]; }
    }
    const z = CAM[CAM.length - 1]; return [z[1], z[2], z[3]];
  }
  function perim(p) {
    let d = p * 480;
    if (d < 160) return [490 - d, 205]; d -= 160;
    if (d < 80) return [330, 205 + d]; d -= 80;
    if (d < 160) return [330 + d, 285]; d -= 160;
    return [490, 285 - d];
  }
  const FLICK = [[10.4, 1], [10.45, 0], [10.53, .9], [10.58, .15], [10.64, 1], [10.69, 0], [10.74, 1]];
  function litLevel(t) { if (t < 10.4) return 0; let v = 0; for (const k of FLICK) if (t >= k[0]) v = k[1]; return v; }

  function mount(root) {
    if (root.__tgha) return root.__tgha;
    const uid = 'tgha' + Math.random().toString(36).slice(2, 7);
    const U = id => 'url(#' + uid + id + ')';
    const R = rng(20261214);
    let lang = detectLang(root);
    root.classList.add('tgha');
    root.setAttribute('role', 'img');
    clear(root);

    const svg = el('svg', { viewBox: '0 0 800 560', preserveAspectRatio: 'xMidYMid slice', class: 'tgha-svg', 'aria-hidden': 'true', focusable: 'false' }, root);
    const defs = el('defs', null, svg);
    const pat = el('pattern', { id: uid + 'd', width: 18, height: 18, patternUnits: 'userSpaceOnUse' }, defs);
    el('circle', { cx: 1.5, cy: 1.5, r: .9, fill: '@dot' }, pat);
    const fg = el('filter', { id: uid + 'g', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
    el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 2.4, result: 'b' }, fg);
    const fm = el('feMerge', null, fg);
    el('feMergeNode', { in: 'b' }, fm); el('feMergeNode', { in: 'b' }, fm); el('feMergeNode', { in: 'SourceGraphic' }, fm);
    const fh = el('filter', { id: uid + 'h', x: '-30%', y: '-60%', width: '160%', height: '220%' }, defs);
    el('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 1.3, result: 'b' }, fh);
    const fm2 = el('feMerge', null, fh); el('feMergeNode', { in: 'b' }, fm2); el('feMergeNode', { in: 'SourceGraphic' }, fm2);
    const px = el('pattern', { id: uid + 'x', width: 2, height: 2, patternUnits: 'userSpaceOnUse' }, defs);
    el('rect', { x: 1.4, y: 0, width: .6, height: 2, fill: '#000' }, px); el('rect', { x: 0, y: 1.4, width: 2, height: .6, fill: '#000' }, px);
    const cpe = el('clipPath', { id: uid + 'e', clipPathUnits: 'userSpaceOnUse' }, defs);
    el('rect', { x: 168, y: 222, width: 94, height: 52 }, cpe);
    const grad = (tag, id, at, stops) => { const g = el(tag, Object.assign({ id: uid + id }, at), defs); stops.forEach(s => el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] }, g)); };
    grad('radialGradient', 's', {}, [[0, C.y, .55], [.45, C.y, .16], [1, C.y, 0]]);
    grad('linearGradient', 'w', { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, C.y, .2], [.6, C.y, .05], [1, C.y, 0]]);
    grad('linearGradient', 'c', { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, '#ffd98a', .3], [1, '#ffd98a', 0]]);
    grad('linearGradient', 'b', { x1: 0, y1: 0, x2: 1, y2: 0 }, [[0, '#fff3c4', .42], [1, '#fff3c4', 0]]);
    grad('linearGradient', 'B', { x1: 1, y1: 0, x2: 0, y2: 0 }, [[0, '#fff3c4', .35], [1, '#fff3c4', 0]]);
    grad('linearGradient', 'k', { x1: 0, y1: 0, x2: 0, y2: 470, gradientUnits: 'userSpaceOnUse' }, [[0, '@sky1', 1], [1, '@sky2', 1]]);
    grad('radialGradient', 'u', {}, [[0, '#FFE58A', .55], [.5, '#FFE58A', .18], [1, '#FFE58A', 0]]);
    const cp = el('clipPath', { id: uid + 'p', clipPathUnits: 'userSpaceOnUse' }, defs);
    const clipR = el('rect', { x: 300, y: 394, width: 200, height: 0 }, cp);

    // ---- osmon (kameraga bog‘liq emas) ----
    el('rect', { x: -400, y: -400, width: 1600, height: 1400, fill: U('k') }, svg);
    el('rect', { x: -400, y: -400, width: 1600, height: 1400, fill: U('d') }, svg);
    const sun = el('g', { opacity: 0 }, svg);
    el('circle', { cx: 712, cy: 80, r: 70, fill: U('u') }, sun);
    const rays = el('g', { transform: 'translate(712 80)' }, sun);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; el('line', { x1: f2(Math.cos(a) * 26), y1: f2(Math.sin(a) * 26), x2: f2(Math.cos(a) * 33), y2: f2(Math.sin(a) * 33), stroke: '#FFC61A', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .75 }, rays); }
    el('circle', { cx: 712, cy: 80, r: 19, fill: '#FFD24D', stroke: '#FFC61A', 'stroke-width': 2 }, sun);
    const clouds = [];
    [[80, 62, 1.05, 5], [420, 104, .7, 8], [640, 168, 1.25, 3.4], [-180, 140, .85, 6]].forEach(c => {
      const g = el('g', null, sun);
      el('path', { d: 'M6 30 a14 14 0 0 1 10 -17 a18 18 0 0 1 33 -6 a13 13 0 0 1 22 9 a10 10 0 0 1 3 14 Z', fill: '#ffffff', stroke: '#cfdcec', 'stroke-width': 1.2 }, g);
      clouds.push({ g, x: c[0], y: c[1], s: c[2], v: c[3] });
    });
    const moon = el('g', { opacity: .9 }, svg);
    el('circle', { cx: 712, cy: 78, r: 16, fill: '@moon', stroke: '@ln', 'stroke-width': 1.2 }, moon);
    el('circle', { cx: 707, cy: 74, r: 3, fill: 'none', stroke: '@crat' }, moon);
    el('circle', { cx: 718, cy: 84, r: 2, fill: 'none', stroke: '@crat' }, moon);
    const starG = el('g', null, svg);
    const stars = [];
    for (let i = 0; i < 18; i++) stars.push([el('circle', { cx: f2(R() * 800), cy: f2(14 + R() * 200), r: f2(.6 + R() * .9), fill: '#c9d4ea' }, starG), .6 + R() * 2.2, R() * 6.28]);

    // ---- dunyo (kamera harakatlantiradi) ----
    const world = el('g', null, svg);
    const far = el('g', null, world);
    { let x = -150; while (x < 950) { const w = 34 + R() * 58, top = 292 + R() * 78;
        el('rect', { x: f2(x), y: f2(top), width: f2(w), height: f2(480 - top), fill: '@far', stroke: '@farS', 'stroke-width': .8 }, far);
        if (R() < .3) el('line', { x1: f2(x + w / 2), y1: f2(top), x2: f2(x + w / 2), y2: f2(top - 10 - R() * 14), stroke: '@farS' }, far);
        x += w - 1; } }

    const birds = el('g', { opacity: 0 }, world);
    const birdP = [[0, 0], [-16, 7], [-30, 2], [-12, -10], [-42, 12]].map(o => ({ o, e: el('path', { d: '', fill: 'none', stroke: '@bird', 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, birds), ph: R() * 6 }));

    const mids = el('g', null, world);
    const wins = [];
    function win(g, x, y, w, h, hero) {
      el('rect', { x, y, width: w, height: h, fill: '@fd', stroke: '@wst', 'stroke-width': .8 }, g);
      const warm = hero || R() < .3;
      const l = el('rect', { x: x + .7, y: y + .7, width: w - 1.4, height: h - 1.4, fill: warm ? '@winA' : '@winB', opacity: 0 }, g);
      const pre = !hero && R() < .09;
      wins.push({ e: l, th: hero ? 12.1 + R() * 1.4 : pre ? -1 : (R() < .84 ? 11.9 + R() * 1.9 : 99), m: hero ? .5 : f2(.42 + R() * .4) });
    }
    function bld(x, y, w, h, cols, rows) {
      const g = el('g', null, mids);
      el('rect', { x: x - 3, y: y - 5, width: w + 6, height: 5, fill: '@fl', stroke: '@ln' }, g);
      el('rect', { x, y, width: w, height: h, fill: '@fl', stroke: '@ln', 'stroke-width': 1.2 }, g);
      const ww = 11, wh = 14, mx = 13, gx = (w - 2 * mx - cols * ww) / (cols - 1);
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) win(g, f2(x + mx + c * (ww + gx)), y + 18 + r * 27, ww, wh);
      return g;
    }
    bld(32, 262, 108, 208, 3, 6);
    const b2 = bld(152, 206, 126, 264, 3, 9);
    const b4 = bld(548, 238, 104, 232, 3, 7);
    bld(666, 292, 122, 178, 3, 5);
    el('line', { x1: 215, y1: 201, x2: 215, y2: 172, stroke: '@ln2', 'stroke-width': 1.4 }, b2);
    const avia = el('circle', { cx: 215, cy: 170, r: 2.3, fill: '#ff4d4d' }, b2);
    el('path', { d: 'M576 233 V220 M596 233 V220', stroke: '@ln', 'stroke-width': 1.2 }, b4);
    el('rect', { x: 572, y: 207, width: 28, height: 14, rx: 3, fill: '@fl', stroke: '@ln' }, b4);

    // ---- asosiy bino ----
    const hero = el('g', null, world);
    const spill = el('ellipse', { cx: 410, cy: 124, rx: 215, ry: 120, fill: U('s'), opacity: 0 }, hero);
    el('rect', { x: 294, y: 164, width: 232, height: 7, fill: '@fl', stroke: '@ln2' }, hero);
    el('rect', { x: 300, y: 171, width: 220, height: 299, fill: '@fl', stroke: '@ln2', 'stroke-width': 1.3 }, hero);
    [296, 352, 410].forEach(y => el('line', { x1: 300, y1: y, x2: 520, y2: y, stroke: '@fln' }, hero));
    [304, 360].forEach(y => [318, 368, 420, 470].forEach(x => {
      win(hero, x, y, 32, 38, true);
      el('path', { d: `M${x + 16} ${y} V${y + 38} M${x} ${y + 15} H${x + 32}`, stroke: '@wst', 'stroke-width': 1.2 }, hero);
    }));
    el('path', { d: 'M308 418 H512 L506 411 H314 Z', fill: '@awn', stroke: '@ln2' }, hero);
    const store = [];
    [[316, 421, 68, 45], [436, 421, 68, 45], [392, 424, 36, 46]].forEach((r, i) => {
      el('rect', { x: r[0], y: r[1], width: r[2], height: r[3], fill: '@fd', stroke: '@ln2' }, hero);
      store.push(el('rect', { x: r[0] + 1, y: r[1] + 1, width: r[2] - 2, height: r[3] - 2, fill: i === 2 ? C.yl : C.y, opacity: 0 }, hero));
    });
    el('line', { x1: 410, y1: 424, x2: 410, y2: 470, stroke: '@ln2' }, hero);
    const wash = el('rect', { x: 300, y: 171, width: 220, height: 299, fill: U('w'), opacity: 0 }, hero);

    const frameDash = el('rect', { x: 330, y: 205, width: 160, height: 80, fill: 'none', stroke: C.yd, 'stroke-width': 1.1, 'stroke-dasharray': '5 4', opacity: 0 }, hero);
    const frameDraw = el('path', { d: 'M490 205 H330 V285 H490 Z', fill: 'none', stroke: C.y, 'stroke-width': 1.4, 'stroke-dasharray': 480, 'stroke-dashoffset': 480, opacity: 0 }, hero);
    const frameGlow = el('rect', { x: 326.5, y: 201.5, width: 167, height: 87, rx: 2, fill: 'none', stroke: C.yl, 'stroke-width': 2.2, filter: U('g'), opacity: 0 }, hero);
    const frameSolid = el('rect', { x: 326.5, y: 201.5, width: 167, height: 87, rx: 2, fill: '@frm', stroke: '@ln2', 'stroke-width': 3, opacity: 0 }, hero);

    const dims = el('g', { opacity: 0 }, hero);
    const dimL = ['M330 190 V198 M330 194 H490 M490 190 V198', 'M314 205 H322 M318 205 V285 M314 285 H322']
      .map(d => el('path', { d, fill: 'none', stroke: '@dim', 'stroke-width': .9, 'stroke-dasharray': 200, 'stroke-dashoffset': 200 }, dims));
    const dimT = el('g', { opacity: 0 }, dims);
    el('rect', { x: 394, y: 187, width: 32, height: 13, rx: 3, fill: '@lblBg', stroke: '@lblS' }, dimT);
    const dW = el('text', { x: 410, y: 196.4, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 8, fill: '@lblTx' }, dimT);
    const gH = el('g', { transform: 'translate(318 245) rotate(-90)' }, dimT);
    el('rect', { x: -16, y: -6.5, width: 32, height: 13, rx: 3, fill: '@lblBg', stroke: '@lblS' }, gH);
    const dH = el('text', { x: 0, y: 2.9, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 8, fill: '@lblTx' }, gH);

    const rail = el('g', { opacity: 0 }, hero);
    el('line', { x1: 304, y1: 157, x2: 516, y2: 157, stroke: '@ln2', 'stroke-width': 1.6 }, rail);
    for (let x = 310; x <= 512; x += 14) el('line', { x1: x, y1: 157, x2: x, y2: 164, stroke: '@ln2' }, rail);
    // temir konstruksiya (karkas): ustunlar, to‘sinlar, qiya bog‘ichlar, kosinkalar
    const steel = el('g', { opacity: 0 }, hero);
    { const xs = []; for (let x = 316; x <= 505; x += 23.5) xs.push(x);
      [100, 123, 150].forEach(y => el('line', { x1: 311, y1: y, x2: 509, y2: y, stroke: '@ln2', 'stroke-width': 1.2 }, steel));
      xs.forEach((x, i) => {
        if (i < xs.length - 1) { const x2 = xs[i + 1];
          el('path', { d: i % 2 ? 'M' + x + ' 150 L' + f2(x2) + ' 123 M' + x + ' 100 L' + f2(x2) + ' 123' : 'M' + x + ' 123 L' + f2(x2) + ' 150 M' + x + ' 123 L' + f2(x2) + ' 100', fill: 'none', stroke: '@ln', 'stroke-width': .8 }, steel); }
        el('line', { x1: f2(x), y1: 157, x2: f2(x), y2: 96, stroke: '@ln2', 'stroke-width': 1.5 }, steel);
        el('path', { d: 'M' + f2(x - 4) + ' 157 L' + f2(x) + ' 151 L' + f2(x + 4) + ' 157 Z', fill: '@ln2' }, steel);
      }); }
    const letG = el('g', null, hero);
    const litG = el('g', { filter: U('h'), opacity: 0 }, hero);

    // ---- ko‘cha ----
    const street = el('g', null, world);
    el('rect', { x: -200, y: 470, width: 1200, height: 16, fill: '@sw' }, street);
    el('line', { x1: -200, y1: 470, x2: 1000, y2: 470, stroke: '@ln2', 'stroke-width': 1.2 }, street);
    el('rect', { x: -200, y: 486, width: 1200, height: 200, fill: '@road' }, street);
    el('line', { x1: -200, y1: 486, x2: 1000, y2: 486, stroke: '@ln' }, street);
    for (let x = -190; x < 1000; x += 42) el('rect', { x, y: 505, width: 22, height: 1.6, fill: '@dash' }, street);
    const roadGlow = el('ellipse', { cx: 410, cy: 528, rx: 170, ry: 22, fill: U('s'), opacity: 0 }, street);

    const lampG = el('g', null, world);
    const cones = [];
    [72, 196, 612, 784].forEach(x => {
      cones.push(el('path', { d: `M${x + 7} 421 L${x + 16} 421 L${x + 40} 486 L${x - 18} 486 Z`, fill: U('c'), opacity: .6 }, lampG));
      el('path', { d: `M${x} 486 V416 H${x + 13}`, fill: 'none', stroke: '@ln2', 'stroke-width': 2 }, lampG);
      el('rect', { x: x + 6, y: 415, width: 11, height: 4, rx: 2, fill: '@lamp' }, lampG);
    });

    const emblem = (p, x, y, size, fill) => el('path', { d: LOGO.emblem, transform: 'translate(' + x + ' ' + y + ') scale(' + f2(size / 100) + ')', fill, 'fill-rule': 'evenodd' }, p);
    const wordmark = (p, x, y, h, fill, from, to) => { const g = el('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + f2(h / 100) + ')' }, p); const gl = LOGO.glyphs.slice(from || 0, to || 99), x0 = gl[0].x; gl.forEach(q => el('path', { d: q.d, transform: 'translate(' + f2(q.x - x0) + ' 0)', fill, 'fill-rule': 'evenodd' }, g)); return g; };

    // ---- LED ekran (chap binoda) ----
    const led = el('g', null, world);
    el('rect', { x: 165, y: 219, width: 100, height: 58, rx: 2, fill: '#0b111d', stroke: '@ln2', 'stroke-width': 1.6 }, led);
    el('path', { d: 'M190 277 V284 M240 277 V284', stroke: '@ln2', 'stroke-width': 2 }, led);
    const ledOn = el('g', { 'clip-path': U('e'), opacity: 0 }, led);
    const ledStrip = el('g', null, ledOn);
    [0, 1, 2].forEach(i => {
      const x = 168 + i * 94, g = el('g', null, ledStrip);
      if (i % 2 === 0) { el('rect', { x, y: 222, width: 94, height: 52, fill: C.y }, g); emblem(g, x + 8, 228, 40, C.navy); wordmark(g, x + 54, 238, 9, C.navy, 0, 4); wordmark(g, x + 54, 251, 9, C.navy, 4, 9); }
      else { el('rect', { x, y: 222, width: 94, height: 52, fill: C.navy }, g); el('rect', { x: x + 10, y: 262, width: 74, height: 2, fill: C.y }, g);
        const t1 = el('text', { x: x + 47, y: 246, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 900, 'font-size': 15, fill: C.y }, g); t1.textContent = '24/7'; }
    });
    el('rect', { x: 168, y: 222, width: 94, height: 52, fill: U('x'), opacity: .28 }, ledOn);

    // ---- panel-kronshteyn (dumaloq laytboks) ----
    const blade = el('g', null, world);
    const bladeGlow = el('circle', { cx: 539, cy: 318, r: 12.5, fill: 'none', stroke: C.yl, 'stroke-width': 2, filter: U('g'), opacity: 0 }, blade);
    el('path', { d: 'M520 311 H527 M520 325 H527', stroke: '@ln2', 'stroke-width': 2 }, blade);
    el('circle', { cx: 539, cy: 318, r: 12.5, fill: C.navy, stroke: C.y, 'stroke-width': 1.6 }, blade);
    emblem(blade, 530, 309, 18, C.y);

    // ---- bayroqlar ----
    const flagG = el('g', null, world);
    const flags = [[246, 338], [268, 326], [290, 314]].map(f => {
      const pole = el('line', { x1: f[0], y1: 484, x2: f[0], y2: f[1] - 3, stroke: '@ln2', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, flagG);
      el('circle', { cx: f[0], cy: f[1] - 4, r: 1.6, fill: '@ln2' }, flagG);
      const cloth = el('path', { d: '', fill: C.y, stroke: C.yd, 'stroke-width': .6 }, flagG);
      const mark = el('path', { d: LOGO.emblem, fill: C.navy, 'fill-rule': 'evenodd' }, flagG);
      return { x: f[0], top: f[1], pole, cloth, mark };
    });

    // ---- parus bayroqlar ----
    const sails = [[692, C.y, C.navy], [722, '#2563EB', C.y], [752, C.y, C.navy]].map(f => {
      const g = el('g', null, world);
      el('path', { d: 'M' + (f[0] - 7) + ' 484 L' + f[0] + ' 479 L' + (f[0] + 7) + ' 484', fill: 'none', stroke: '@ln2', 'stroke-width': 1.6 }, g);
      el('line', { x1: f[0], y1: 482, x2: f[0], y2: 404, stroke: '@ln2', 'stroke-width': 1.4 }, g);
      el('path', { d: 'M' + f[0] + ' 406 C' + (f[0] + 4) + ' 403 ' + (f[0] + 17) + ' 405 ' + (f[0] + 17) + ' 424 L' + (f[0] + 13) + ' 466 L' + f[0] + ' 470 Z', fill: f[1], stroke: f[1] === C.y ? C.yd : '#1d4ed8', 'stroke-width': .7 }, g);
      emblem(g, f[0] + 2.5, 412, 11, f[2]);
      return { g, x: f[0] };
    });

    // ---- stela (pilon) ----
    const stela = el('g', null, world);
    const stGlow = el('rect', { x: 528, y: 406, width: 22, height: 76, rx: 2, fill: 'none', stroke: C.yl, 'stroke-width': 2.2, filter: U('g'), opacity: 0 }, stela);
    el('rect', { x: 524, y: 481, width: 30, height: 5, rx: 1.5, fill: '@ln2' }, stela);
    el('rect', { x: 528, y: 406, width: 22, height: 76, rx: 2, fill: C.y, stroke: C.yd, 'stroke-width': .8 }, stela);
    el('rect', { x: 529.5, y: 407.5, width: 19, height: 19, rx: 1.5, fill: C.navy }, stela);
    emblem(stela, 530.6, 408.6, 16.8, C.y);
    { const wT = LOGO.glyphs[3].x + LOGO.glyphs[3].w, sc = f2(44 / wT); const g = el('g', { transform: 'translate(530.4 477) rotate(-90) scale(' + sc + ')' }, stela);
      LOGO.glyphs.slice(0, 4).forEach(q => el('path', { d: q.d, transform: 'translate(' + q.x + ' 0)', fill: C.navy, 'fill-rule': 'evenodd' }, g)); }

    // ---- piyodalar (telefon bilan suratga olishadi) ----
    const peds = [];
    [[118, 484, 1], [160, 483, .92], [572, 484, 1], [640, 483, .95]].forEach((p, i) => {
      const g = el('g', { transform: `translate(${p[0]} ${p[1]}) scale(${p[2]})`, opacity: 0 }, world);
      el('path', { d: 'M-2 -9 L-2.5 0 M2 -9 L2.5 0', stroke: '@pedS', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
      el('rect', { x: -4.5, y: -21, width: 9, height: 13, rx: 3.5, fill: '@ped', stroke: '@pedS' }, g);
      el('circle', { cx: 0, cy: -25, r: 3.4, fill: '@ped', stroke: '@pedS' }, g);
      el('line', { x1: 2, y1: -18, x2: 6, y2: -26, stroke: '@pedS', 'stroke-width': 2, 'stroke-linecap': 'round' }, g);
      el('rect', { x: 5, y: -31, width: 3, height: 5, rx: .8, fill: '@dim' }, g);
      peds.push({ g, fl: el('circle', { cx: 6.5, cy: -29, r: 1, fill: '#fff', stroke: '#9fc4ff', 'stroke-width': .6, opacity: 0 }, g), tf: [13.6, 14.5, 15.4, 16.3][i] });
    });

    // ---- usta (kaska, jilet) ----
    const wk = el('g', null, world);
    const legA = el('line', { stroke: '@leg', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, wk);
    const legB = el('line', { stroke: '@leg', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, wk);
    const armB = el('line', { stroke: C.yd, 'stroke-width': 2.8, 'stroke-linecap': 'round' }, wk);
    el('rect', { x: -6, y: -28, width: 12, height: 16, rx: 3, fill: C.y, stroke: C.yd, 'stroke-width': .6 }, wk);
    el('line', { x1: -6, y1: -19, x2: 6, y2: -19, stroke: '#fff4cc', 'stroke-width': 1.2, opacity: .8 }, wk);
    el('circle', { cx: 0, cy: -33, r: 4.6, fill: '@head', stroke: '@headS' }, wk);
    el('path', { d: 'M-5.2 -34 A5.2 5.2 0 0 1 5.2 -34 Z', fill: C.y }, wk);
    el('line', { x1: -7.6, y1: -34, x2: 5.2, y2: -34, stroke: C.y, 'stroke-width': 1.2, 'stroke-linecap': 'round' }, wk);
    const armA = el('line', { stroke: C.y, 'stroke-width': 2.8, 'stroke-linecap': 'round' }, wk);
    const dev = el('rect', { width: 5, height: 3.4, rx: .8, fill: '#e9edf5', stroke: '#56627c', 'stroke-width': .4 }, wk);

    const laser = el('g', { opacity: 0 }, world);
    const lzGlow = el('line', { stroke: '#ff3b3b', 'stroke-width': 3.2, opacity: .3, 'stroke-linecap': 'round' }, laser);
    const lz = el('line', { stroke: '#ff4f4f', 'stroke-width': .9 }, laser);
    const lzDot = el('circle', { r: 2.2, fill: '#ff5a5a', filter: U('g') }, laser);

    // ---- printer + banner ----
    const prLegs = el('g', null, world);
    el('path', { d: 'M302 394 L297 486 M518 394 L523 486 M299 468 H521', fill: 'none', stroke: '@ln2', 'stroke-width': 2.4 }, prLegs);
    el('path', { d: 'M291 486 H305 M515 486 H529', stroke: '@ln2', 'stroke-width': 3, 'stroke-linecap': 'round' }, prLegs);
    const sheetOuter = el('g', { 'clip-path': U('p') }, world);
    const sheet = el('g', null, sheetOuter);
    const sheetArt = el('g', null, sheet);
    const prBox = el('g', null, world);
    el('rect', { x: 294, y: 346, width: 196, height: 11, rx: 5.5, fill: '@prR', stroke: '@ln2' }, prBox);
    el('rect', { x: 286, y: 355, width: 248, height: 39, rx: 6, fill: '@pr', stroke: '@ln2', 'stroke-width': 1.3 }, prBox);
    el('line', { x1: 298, y1: 366, x2: 490, y2: 366, stroke: '@prRail', 'stroke-width': 1.5 }, prBox);
    const carr = el('g', null, prBox);
    el('rect', { x: 0, y: 0, width: 24, height: 12, rx: 2, fill: '@carr', stroke: '@carrS' }, carr);
    ['#22d3ee', '#ec4899', C.y, '#334155'].forEach((c, i) => el('rect', { x: 2.5 + i * 5, y: 12, width: 4, height: 2.6, fill: c }, carr));
    el('rect', { x: 495, y: 360, width: 34, height: 29, rx: 3, fill: '@fd', stroke: '@ln2' }, prBox);
    el('rect', { x: 499, y: 364, width: 26, height: 10, rx: 1.5, fill: '#122034' }, prBox);
    const prPct = el('text', { x: 512, y: 371.4, 'text-anchor': 'middle', 'font-family': MONO, 'font-size': 6, fill: C.y }, prBox);
    const led1 = el('circle', { cx: 504, cy: 381, r: 2, fill: '#2b3756' }, prBox);
    const led2 = el('circle', { cx: 512, cy: 381, r: 2, fill: '#2b3756' }, prBox);
    el('text', { x: 297, y: 389, 'font-family': MONO, 'font-size': 6, fill: '@mute', 'letter-spacing': '.08em' }, prBox).textContent = 'UV · 3.2 m';
    el('line', { x1: 324, y1: 393.6, x2: 496, y2: 393.6, stroke: '@slot', 'stroke-width': 2.2 }, prBox);
    const wet = el('rect', { x: 330, y: 393.5, width: 160, height: 1.5, fill: '#fff', opacity: 0 }, prBox);
    const cut = el('rect', { x: 322, y: 392.5, width: 176, height: 3.5, rx: 1.5, fill: '#fff', opacity: 0 }, prBox);

    const bolts = [[330, 205], [490, 205], [330, 285], [490, 285]].map(p => el('circle', { cx: p[0], cy: p[1], r: 2, fill: 'none', stroke: '#fff', 'stroke-width': 1.4, opacity: 0 }, world));

    // ---- avtokran (TOGO) ----
    const crane = el('g', null, world);
    el('rect', { x: 548, y: 500, width: 172, height: 18, rx: 3, fill: '@chs', stroke: '@ln2' }, crane);
    const outr = el('path', { d: '', stroke: '@ln2', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }, crane);
    el('rect', { x: 578, y: 482, width: 58, height: 19, rx: 3, fill: C.y, stroke: C.yd, 'stroke-width': .8 }, crane);
    el('text', { x: 607, y: 495.3, 'text-anchor': 'middle', 'font-family': SANS, 'font-weight': 800, 'font-size': 9, fill: C.dk, 'letter-spacing': '.06em' }, crane).textContent = 'TOGO';
    el('path', { d: 'M686 500 V472 H714 L728 487 V518 H686 Z', fill: C.y, stroke: C.yd }, crane);
    el('path', { d: 'M691 477 H712 L721 487 H691 Z', fill: C.dk }, crane);
    const wheels = [572, 602, 668, 700].map(x => {
      const g = el('g', { transform: `translate(${x} 524)` }, crane);
      el('circle', { r: 9, fill: '@whl', stroke: '@whS', 'stroke-width': 2.4 }, g);
      const sp = el('path', { d: 'M-5 0 H5 M0 -5 V5', stroke: '@whS', 'stroke-width': 1.6 }, g);
      el('circle', { r: 2.2, fill: '@whS' }, g);
      return sp;
    });
    const boomF = el('line', { stroke: C.yd, 'stroke-width': 4.2, 'stroke-linecap': 'round' }, crane);
    const ram = el('line', { stroke: '#5a6a8c', 'stroke-width': 3, 'stroke-linecap': 'round' }, crane);
    const boomB = el('line', { stroke: C.y, 'stroke-width': 7, 'stroke-linecap': 'round' }, crane);
    el('circle', { cx: 606, cy: 482, r: 4.5, fill: C.dk, stroke: C.y, 'stroke-width': 1.6 }, crane);
    const tipC = el('circle', { r: 3, fill: C.dk, stroke: C.y, 'stroke-width': 1.4 }, crane);
    const cable = el('line', { stroke: '@cable', 'stroke-width': 1 }, crane);
    const hook = el('path', { d: 'M-3 -5 H3 V0 H-3 Z M0 0 V4 Q0 8 -3.5 7', fill: 'none', stroke: '@hook', 'stroke-width': 1.3 }, crane);

    // ---- mashina va brendlangan avtobus ----
    const car = el('g', null, world);
    const carBeam = el('polygon', { points: '0,494 -80,484 -80,506', fill: U('B') }, car);
    el('path', { d: 'M0 503 V494 Q0 491 4 491 H12 L19 483 H41 L48 491 H55 Q58 491 58 494 V503 Z', fill: '@car', stroke: '@carS' }, car);
    el('path', { d: 'M15 490 L20 485.5 H29 V490 Z M32 490 V485.5 H40 L44 490 Z', fill: '@carW' }, car);
    el('rect', { x: 0, y: 494, width: 2.4, height: 3, fill: '#fff3c4' }, car);
    el('rect', { x: 56, y: 494, width: 2, height: 3, fill: '#ff4d4d' }, car);
    const carW = [12, 46].map(x => { const g = el('g', { transform: `translate(${x} 503)` }, car); el('circle', { r: 4.4, fill: '@whl', stroke: '@whS', 'stroke-width': 1.6 }, g); return el('path', { d: 'M-2.5 0 H2.5', stroke: '@whS' }, g); });

    const bus = el('g', null, world);
    const busBeam = el('polygon', { points: '150,529 255,515 255,547', fill: U('b') }, bus);
    el('rect', { x: 0, y: 504, width: 150, height: 36, rx: 6, fill: C.y, stroke: C.yd, 'stroke-width': .8 }, bus);
    el('rect', { x: 4, y: 501, width: 140, height: 4, rx: 2, fill: C.yd }, bus);
    el('rect', { x: 8, y: 510, width: 112, height: 11, rx: 2, fill: C.dk }, bus);
    [36, 64, 92].forEach(x => el('rect', { x: x - 1, y: 510, width: 2, height: 11, fill: C.y }, bus));
    el('path', { d: 'M126 509 H140 Q147 509 147 516 V525 H126 Z', fill: C.dk }, bus);
    wordmark(bus, 10, 525, 9, C.dk);
    emblem(bus, 98, 522, 12, C.dk);
    el('rect', { x: 0, y: 518, width: 2, height: 7, fill: '#ff4d4d' }, bus);
    el('rect', { x: 147.5, y: 527, width: 2.5, height: 5, fill: '#fff5cc' }, bus);
    const busW = [30, 122].map(x => { const g = el('g', { transform: `translate(${x} 541)` }, bus); el('circle', { r: 8, fill: '@whl', stroke: '@whS', 'stroke-width': 2 }, g); const sp = el('path', { d: 'M-4.5 0 H4.5 M0 -4.5 V4.5', stroke: '@whS', 'stroke-width': 1.4 }, g); el('circle', { r: 2, fill: '@whS' }, g); return sp; });

    // ---- reklama turlari: strelkali yozuvlar ----
    const tagsG = el('g', null, world);
    // kind: 'r' — yozuv o‘ngda, 'l' — chapda, 'u' — tepada
    const mkTag = (parent, tx, ty, lx, ly, kind) => {
      const g = el('g', { opacity: 0 }, parent);
      const d = kind === 'u' ? 'M' + tx + ' ' + ty + ' V' + ly : 'M' + tx + ' ' + ty + ' L' + (kind === 'r' ? lx - 8 : lx + 8) + ' ' + ly + ' H' + lx;
      const ln = el('path', { d, fill: 'none', stroke: '@tagS', 'stroke-width': 1, 'stroke-dasharray': 200, 'stroke-dashoffset': 200 }, g);
      el('circle', { cx: tx, cy: ty, r: 2.2, fill: '@tagS' }, g);
      const pill = el('g', { opacity: 0 }, g);
      const bg = el('rect', { x: lx, y: kind === 'u' ? ly - 18 : ly - 9, width: 80, height: 18, rx: 9, fill: '@tagBg', stroke: '@tagS', 'stroke-width': 1 }, pill);
      const tx2 = el('text', { x: kind === 'r' ? lx + 10 : kind === 'l' ? lx - 10 : lx, y: kind === 'u' ? ly - 5.7 : ly + 3.3, 'text-anchor': kind === 'r' ? 'start' : kind === 'l' ? 'end' : 'middle', 'font-family': MONO, 'font-size': 9, 'font-weight': 700, 'letter-spacing': '.06em', fill: '@tagTx' }, pill);
      return { g, ln, pill, bg, tx: tx2, kind, lx };
    };
    const tags = [
      mkTag(tagsG, 512, 118, 578, 118, 'r'),   // hajmli harflar
      mkTag(tagsG, 494, 232, 578, 192, 'r'),   // banner
      mkTag(tagsG, 168, 240, 124, 200, 'l'),   // LED ekran
      mkTag(tagsG, 552, 318, 590, 300, 'r'),   // panel-kronshteyn
      mkTag(tagsG, 551, 420, 590, 384, 'r'),   // stela
      mkTag(tagsG, 246, 338, 196, 306, 'l'),   // bayroqlar
      mkTag(tagsG, 712, 412, 712, 362, 'u'),   // parus
      mkTag(bus, 75, 503, 75, 480, 'u')        // avto reklama
    ];
    const TAG_T = [13.1, 13.35, 13.6, 13.85, 14.1, 14.35, 14.6, 14.85];

    const fade = el('rect', { x: -400, y: -400, width: 1600, height: 1400, fill: '@fade', opacity: 1 }, svg);

    // ---- HUD ----
    const hud = document.createElement('div');
    hud.className = 'tgha-hud';
    hud.innerHTML =
      '<div class="tgha-tl"><div class="tgha-chip"><span class="tgha-dot"></span><span class="tgha-num">01</span><span class="tgha-sep">/</span><span class="tgha-cap"></span></div><div class="tgha-tag"></div></div>' +
      '<div class="tgha-tr"><span class="tgha-tc">00:00:00</span>' +
      '<button class="tgha-btn tgha-md" type="button">' +
      '<svg class="i-moon" viewBox="0 0 12 12"><path d="M8.6 8.9A4.6 4.6 0 0 1 4.1 1.2 4.8 4.8 0 1 0 10.8 7.4a4.6 4.6 0 0 1-2.2 1.5Z"/></svg>' +
      '<svg class="i-sun" viewBox="0 0 12 12"><circle cx="6" cy="6" r="2.4"/><path d="M6 .6v1.6M6 9.8v1.6M.6 6h1.6M9.8 6h1.6M2.2 2.2l1.1 1.1M8.7 8.7l1.1 1.1M2.2 9.8l1.1-1.1M8.7 3.3l1.1-1.1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/></svg></button>' +
      '<button class="tgha-btn tgha-pp" type="button">' +
      '<svg class="i-pause" viewBox="0 0 12 12"><rect x="2" y="1.5" width="2.8" height="9" rx=".8"/><rect x="7.2" y="1.5" width="2.8" height="9" rx=".8"/></svg>' +
      '<svg class="i-play" viewBox="0 0 12 12"><path d="M3 1.4 10.4 6 3 10.6Z"/></svg></button></div>' +
      '<div class="tgha-bar">' + [0, 1, 2, 3, 4].map(i => '<button class="tgha-seg" type="button" data-i="' + i + '"><i><b></b></i><span></span></button>').join('') + '</div>';
    root.appendChild(hud);
    const chip = hud.querySelector('.tgha-tl'), num = hud.querySelector('.tgha-num'), cap = hud.querySelector('.tgha-cap'), tagEl = hud.querySelector('.tgha-tag');
    const tc = hud.querySelector('.tgha-tc'), pp = hud.querySelector('.tgha-pp'), md = hud.querySelector('.tgha-md');
    const segs = Array.prototype.map.call(hud.querySelectorAll('.tgha-seg'), b => ({ b, fill: b.querySelector('b'), label: b.querySelector('span'), w: '' }));

    // ---- holat ----
    const letters = [];
    let lastScene = -1, swapT = 0;
    let cur = 0, base = 0, startAt = 0, raf = 0, playing = true, inView = true, dead = false;
    let mode = '', override = null, kFrom = 0, kTo = 0, kT0 = 0, kRaf = 0;
    const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const nowS = () => performance.now() / 1000;
    const dayK = () => lerp(kFrom, kTo, eio(P(nowS(), kT0, kT0 + .9)));

    // ---- tilga bog‘liq qismlar ----
    // tomdagi hajmli reklama: to‘liq TOGO GROUP ADVERTISING logosi (tilga bog‘liq emas)
    { const LW = 200, k = LW / LOGO_FULL.w, ox = 410 - LW / 2, oy = 152 - LOGO_FULL.h * k, sh = 2 / k;
      const TR = (dx, dy) => 'translate(' + f2(ox + dx) + ' ' + f2(oy + dy) + ') scale(' + k.toFixed(4) + ')';
      const items = [[LOGO_FULL.emblem, 9.05]]
        .concat(LOGO_FULL.r1.map((d, i) => [d, 9.2 + i * .06]))
        .concat(LOGO_FULL.r2.map((d, i) => [d, 9.45 + i * .05]));
      items.forEach(it => {
        const g = el('g', null, letG);
        el('path', { d: it[0], transform: TR(2, 2), fill: '@ltSh', 'fill-rule': 'evenodd' }, g);
        el('path', { d: it[0], transform: TR(0, 0), fill: '@ltF', stroke: '@ltS', 'stroke-width': f2(.7 / k), 'fill-rule': 'evenodd' }, g);
        el('path', { d: it[0], transform: TR(0, 0), fill: C.y, stroke: C.yd, 'stroke-width': f2(.6 / k), 'fill-rule': 'evenodd' }, litG);
        letters.push({ g, ts: it[1] });
      });
      void sh; }
    function buildLang() {
      const D = I18N[lang];
      clear(sheetArt);
      el('rect', { x: 0, y: 0, width: 160, height: 80, fill: C.y }, sheetArt);
      el('path', { d: 'M104 0 H160 V80 H86 Z', fill: C.navy }, sheetArt);
      emblem(sheetArt, 108, 15, 50, C.y);
      const n = D.slogan.length, fs = n > 2 ? 14.5 : 16.5, step = n > 2 ? 15.5 : 18, y0 = n > 2 ? 24 : 31;
      D.slogan.forEach((line, i) => { const t = el('text', { x: 10, y: y0 + i * step, 'font-family': SANS, 'font-weight': 900, 'font-size': fs, fill: C.dk }, sheetArt); t.textContent = line; fit(t, 76); });
      const uy = y0 + (n - 1) * step + 8;
      el('rect', { x: 10, y: uy, width: 24, height: 3, fill: C.dk }, sheetArt);
      el('path', { d: 'M40 ' + (uy + 1.5) + ' H52 M48 ' + (uy - 2) + ' L52 ' + (uy + 1.5) + ' L48 ' + (uy + 5), stroke: C.dk, 'stroke-width': 1.6, fill: 'none' }, sheetArt);
      el('rect', { x: .5, y: .5, width: 159, height: 79, fill: 'none', stroke: C.yd, 'stroke-width': 1 }, sheetArt);
      txt(dW, '6 ' + D.m); txt(dH, '3 ' + D.m);
      tags.forEach((o, i) => {
        txt(o.tx, D.labels[i].toUpperCase());
        let w = 0; try { w = o.tx.getComputedTextLength(); } catch (_) { /* hidden */ }
        if (!w) w = D.labels[i].length * 6.1;
        const W = f2(w + 20); o.bg.setAttribute('width', W);
        if (o.kind === 'l') o.bg.setAttribute('x', f2(o.lx - W));
        if (o.kind === 'u') o.bg.setAttribute('x', f2(o.lx - W / 2));
      });
      segs.forEach((o, i) => { o.label.textContent = D.seg[i]; o.b.setAttribute('aria-label', D.seg[i]); });
      root.setAttribute('aria-label', D.aria);
      const sc = Math.max(lastScene, 0);
      cap.textContent = D.cap[sc]; tagEl.textContent = D.tag[sc];
      pp.setAttribute('aria-label', playing ? D.pause : D.play);
      md.setAttribute('aria-label', mode === 'day' ? D.toNight : D.toDay);
    }
    function setScene(sc, instant) {
      segs.forEach((o, i) => o.b.classList.toggle('on', i === sc));
      const apply = () => { num.textContent = '0' + (sc + 1); cap.textContent = I18N[lang].cap[sc]; tagEl.textContent = I18N[lang].tag[sc]; chip.classList.remove('swap'); };
      clearTimeout(swapT);
      if (instant) return apply();
      chip.classList.add('swap'); swapT = setTimeout(apply, 170);
    }

    // ---- bitta kadrni chizish (t — soniya) ----
    function render(t) {
      const K = dayK(), N = 1 - K;       // K: 0 = tun, 1 = kunduz
      const cam = camAt(t), s = cam[2] * (1 + .006 * Math.sin(t * .9));
      S(world, 'transform', 'translate(400 280) scale(' + s.toFixed(4) + ') translate(' + f2(-cam[0]) + ' ' + f2(-cam[1]) + ')');
      S(far, 'transform', 'translate(' + f2((cam[0] - 400) * .3) + ' ' + f2((cam[1] - 280) * .18) + ')');

      // osmon: tun ↔ kunduz
      S(sun, 'opacity', f2(K)); vis(sun, K > 0);
      S(moon, 'opacity', f2(.9 * N)); vis(moon, N > 0);
      vis(starG, N > 0);
      if (N > 0) for (const st of stars) S(st[0], 'opacity', f2(N * (.25 + .35 * (.5 + .5 * Math.sin(t * st[1] + st[2])))));
      if (K > 0) {
        S(rays, 'transform', 'translate(712 80) rotate(' + f2(t * 6) + ')');
        for (const c of clouds) S(c.g, 'transform', 'translate(' + f2(((c.x + t * c.v + 200) % 1100) - 200) + ' ' + c.y + ') scale(' + c.s + ')');
      }
      S(avia, 'opacity', f2(((t * 1.1) % 1 < .14 ? 1 : .18) * (1 - .5 * K)));
      const fl = t < 2.3 && (Math.sin(t * 37) + Math.sin(t * 23.3 + 1)) > .7 ? .1 : .6;
      cones.forEach((c, i) => S(c, 'opacity', f2((i === 2 ? fl : .6) * N)));
      for (const w of wins) S(w.e, 'opacity', w.th < 0 ? w.m : w.th > 50 ? 0 : f2(P(t, w.th, w.th + .18) * w.m));

      // 01 — o‘lchov
      const pL = eio(P(t, .55, 1.75));
      S(frameDraw, 'stroke-dashoffset', f2(480 * (1 - pL)));
      S(frameDraw, 'opacity', t < .55 ? 0 : f2(1 - P(t, 1.85, 2.15)));
      S(frameDash, 'opacity', f2(P(t, 1.8, 2.1) * (1 - P(t, 7.5, 7.85)) * .9));
      S(frameDash, 'stroke-dashoffset', f2(-t * 12));
      const pd = eio(P(t, 1.05, 1.6));
      S(dims, 'opacity', t > 1 ? f2(1 - P(t, 7.3, 7.7)) : 0);
      dimL.forEach(d => S(d, 'stroke-dashoffset', f2(200 * (1 - pd))));
      S(dimT, 'opacity', f2(P(t, 1.45, 1.8)));

      // usta
      const wp = P(t, 5.6, 7.6), wx = lerp(600, 218, eio(wp)), walking = wp > 0 && wp < 1;
      const m = P(t, .3, .55) * (1 - P(t, 1.9, 2.2));
      const ch = P(t, 10.74, 10.9) * (1 - P(t, 11.8, 12.1));
      const jy = ch > 0 ? -Math.abs(Math.sin((t - 10.74) * 8.5)) * 3 * ch : 0;
      const ax = lerp(lerp(-4, -11, m), -6, ch), ay = lerp(lerp(-14, -34, m), -38, ch);
      let la = -3, lb = 3, bob = 0;
      if (walking) { const ph = (t - 5.6) * 13; la = -2.5 + 3.5 * Math.sin(ph); lb = 2.5 - 3.5 * Math.sin(ph); bob = -Math.abs(Math.sin(ph)) * 1.2; }
      S(wk, 'transform', 'translate(' + f2(wx) + ' ' + f2(482 + jy + bob) + ')');
      L(legA, -2.4, -13, la, 0); L(legB, 2.4, -13, lb, 0);
      L(armA, -3, -25, ax, ay); L(armB, 3, -25, lerp(4, 6, ch), lerp(-14, -38, ch));
      S(dev, 'x', f2(ax - 2.5)); S(dev, 'y', f2(ay - 1.7)); S(dev, 'opacity', f2(m));
      const lOn = t > .5 && t < 1.92;
      S(laser, 'opacity', lOn ? f2(.85 + .15 * Math.sin(t * 60)) : 0);
      if (lOn) {
        const hx = wx + ax, hy = 482 + ay, q = perim(pL);
        L(lz, hx, hy, q[0], q[1]); L(lzGlow, hx, hy, q[0], q[1]);
        S(lzDot, 'cx', f2(q[0])); S(lzDot, 'cy', f2(q[1]));
      }

      // 02 — UV printer
      const pin = P(t, 2.35, 2.85), pout = P(t, 6.15, 6.5), pOp = pin * (1 - pout), pOn = pOp > 0;
      const pdy = 26 * (1 - eo(pin)) + 18 * ei(pout);
      vis(prLegs, pOn); vis(prBox, pOn);
      const printing = t >= 2.9 && t < 5.0;
      if (pOn) {
        [prLegs, prBox].forEach(g => { S(g, 'opacity', f2(pOp)); S(g, 'transform', 'translate(0 ' + f2(pdy) + ')'); });
        const hx = printing ? 298 + 168 * (.5 - .5 * Math.cos(Math.PI * 2 * (t - 2.9) / .55)) : 466;
        S(carr, 'transform', 'translate(' + f2(hx) + ' 360)');
        const pct = Math.round(P(t, 2.9, 5.0) * 100);
        txt(prPct, t < 2.9 ? 'READY' : pct < 100 ? pct + '%' : 'DONE');
        S(led1, 'fill', printing ? ((t * 4) % 1 < .5 ? '#22c55e' : '#14532d') : t >= 5 ? '#22c55e' : '#2b3756');
        S(led2, 'fill', printing ? C.y : '#2b3756');
        S(wet, 'opacity', printing ? f2(.3 + .3 * Math.sin(t * 40)) : 0);
        const cq = P(t, 5.0, 5.2); S(cut, 'opacity', cq > 0 && cq < 1 ? f2(.9 * (1 - cq)) : 0);
      }
      let sTop = 394, sh = 80, clipOn = true, rot = 0;
      const sOn = t >= 2.9;
      if (sOn) {
        if (t < 5.0) sh = 80 * P(t, 2.9, 5.0);
        else {
          clipOn = false;
          if (t >= 6.45 && t < 7.8) { const e = eio(P(t, 6.45, 7.8)); sTop = 394 - 189 * e; rot = Math.sin((t - 6.45) * 5.2) * 2.4 * Math.sin(Math.PI * P(t, 6.45, 7.8)); }
          else if (t >= 7.8) sTop = 205;
        }
      }
      vis(sheetOuter, sOn);
      if (sOn) {
        if (clipOn) S(clipR, 'height', f2(sh));
        S(sheetOuter, 'clip-path', clipOn ? U('p') : 'none');
        S(sheet, 'transform', 'translate(330 ' + f2(clipOn ? 394 + sh - 80 : sTop) + ')' + (rot ? ' rotate(' + f2(rot) + ' 80 0)' : ''));
      }
      bolts.forEach((b, i) => { const q = P(t, 7.85 + i * .08, 8.1 + i * .08), on = q > 0 && q < 1; S(b, 'opacity', on ? f2(1 - q) : 0); if (on) { S(b, 'r', f2(1.5 + 6 * q)); S(b, 'stroke', K > .5 ? C.yd : '#fff'); } });
      S(frameSolid, 'opacity', f2(P(t, 7.75, 7.95)));

      // 03 — avtokran
      const ox = t < 8.3 ? lerp(400, 0, eo(P(t, 5.4, 5.95))) : lerp(0, 440, ei(P(t, 8.3, 8.95)));
      const cOn = t > 5.38 && t < 8.97;
      vis(crane, cOn);
      if (cOn) {
        S(crane, 'transform', 'translate(' + f2(ox) + ' 0)');
        const deg = 'rotate(' + f2((-ox / 9 * 57.2958) % 360) + ')';
        wheels.forEach(w => S(w, 'transform', deg));
        const ol = 16 * P(t, 5.95, 6.15) * (1 - P(t, 8.12, 8.3)), oy = f2(512 + ol);
        S(outr, 'd', 'M556 512 V' + oy + ' M551 ' + oy + ' H561 M712 512 V' + oy + ' M707 ' + oy + ' H717');
        const px = 606, py = 482, pol = (x, y) => [Math.atan2(y - py, x - px), Math.hypot(x - px, y - py)];
        const r0 = [-.07, 128];
        let a, l, cb = 22;
        if (t < 5.95) { a = r0[0]; l = r0[1]; }
        else if (t < 6.4) { const p = eio(P(t, 5.95, 6.4)), g = pol(410, 354); a = lerp(r0[0], g[0], p); l = lerp(r0[1], g[1], p); cb = lerp(22, 40, p); }
        else if (t < 8.1) { const g = pol(410, 354 - 189 * eio(P(t, 6.45, 7.8))); a = g[0]; l = g[1]; cb = 40; }
        else { const p = eio(P(t, 8.1, 8.5)), g = pol(410, 165); a = lerp(g[0], r0[0], p); l = lerp(g[1], r0[1], p); cb = lerp(40, 22, p); }
        const ca = Math.cos(a), sa = Math.sin(a), tx = px + ca * l, ty = py + sa * l, bl = Math.min(l, 118);
        L(boomF, px, py, tx, ty); L(boomB, px, py, px + ca * bl, py + sa * bl);
        L(ram, 626, 498, px + ca * 50, py + sa * 50);
        S(tipC, 'cx', f2(tx)); S(tipC, 'cy', f2(ty));
        L(cable, tx, ty + 3, tx, ty + cb - 5);
        S(hook, 'transform', 'translate(' + f2(tx) + ' ' + f2(ty + cb) + ')');
      }

      // 04 — 3D harflar + LED (kunduzi yorug‘lik kamroq ko‘rinadi)
      S(rail, 'opacity', f2(P(t, 8.7, 8.9)));
      const stk = eo(P(t, 8.75, 9.2)); vis(steel, stk > 0);
      if (stk > 0) { S(steel, 'opacity', 1); S(steel, 'transform', 'translate(0 157) scale(1 ' + f2(stk) + ') translate(0 -157)'); }
      letters.forEach(o => { const ti = o.ts, p = P(t, ti, ti + .45); vis(o.g, p > 0); if (p > 0) S(o.g, 'transform', 'translate(0 ' + f2(-150 * (1 - bounce(p))) + ')'); });
      const Lv = litLevel(t), G = Lv * (.45 + .55 * eo(P(t, 10.76, 11.5)));
      vis(litG, Lv > 0); S(litG, 'opacity', f2(Lv * (.9 + .1 * K)));
      S(spill, 'opacity', f2(G * (.5 - .2 * K))); S(wash, 'opacity', f2(G * (.6 - .3 * K))); S(roadGlow, 'opacity', f2(G * .55 * N));
      S(frameGlow, 'opacity', f2(G * (.9 - .4 * K)));
      store.forEach((r, i) => S(r, 'opacity', f2(G * (i === 2 ? .42 : .26) * (1 - .35 * K))));

      // 05 — shahar ko‘rdi
      const po = P(t, 12.2, 12.7);
      peds.forEach(p => { S(p.g, 'opacity', f2(po)); const q = P(t, p.tf, p.tf + .25), on = q > 0 && q < 1; S(p.fl, 'opacity', on ? f2(1 - q) : 0); if (on) S(p.fl, 'r', f2(1 + 7 * q)); });
      const bp = P(t, 12.2, 17.6), bOn = bp > 0 && bp < 1;
      vis(bus, bOn);
      if (bOn) { const bx = lerp(-200, 830, bp); S(bus, 'transform', 'translate(' + f2(bx) + ' 0)'); const d = 'rotate(' + f2((bx / 8 * 57.2958) % 360) + ')'; busW.forEach(w => S(w, 'transform', d)); S(busBeam, 'opacity', f2(N)); }
      const cpp = P(t, 12.9, 17.0), cOn2 = cpp > 0 && cpp < 1;
      vis(car, cOn2);
      if (cOn2) { const cx = lerp(840, -140, cpp); S(car, 'transform', 'translate(' + f2(cx) + ' 0)'); const d = 'rotate(' + f2((cx / 4.4 * 57.2958) % 360) + ')'; carW.forEach(w => S(w, 'transform', d)); S(carBeam, 'opacity', f2(N)); }
      // qushlar (faqat kunduzi)
      const bdp = P(t, 11.9, T - .2), bdOn = K > 0 && bdp > 0 && bdp < 1;
      vis(birds, bdOn);
      if (bdOn) {
        S(birds, 'opacity', f2(K));
        S(birds, 'transform', 'translate(' + f2(lerp(-80, 880, bdp)) + ' ' + f2(105 - 25 * bdp + 4 * Math.sin(t * 1.3)) + ')');
        birdP.forEach(b => { const w = 2.6 * Math.sin(t * 11 + b.ph); S(b.e, 'd', 'M' + (b.o[0] - 5) + ' ' + f2(b.o[1] - w) + ' Q' + (b.o[0] - 2.5) + ' ' + f2(b.o[1] - 2 - w * .4) + ' ' + b.o[0] + ' ' + b.o[1] + ' Q' + (b.o[0] + 2.5) + ' ' + f2(b.o[1] - 2 - w * .4) + ' ' + (b.o[0] + 5) + ' ' + f2(b.o[1] - w)); });
      }

      // sikl o‘tishi
      // LED ekran: chiroq yoqilganda yonadi, slaydlar almashadi
      S(ledOn, 'opacity', f2(Lv)); vis(ledOn, Lv > 0);
      if (Lv > 0) { const ph = ((t - 10.4) * .55) % 2, i = Math.floor(ph), f = ph - i, mv = eio(P(f, .78, 1)); S(ledStrip, 'transform', 'translate(' + f2(-94 * (i + mv)) + ' 0)'); }
      // panel-kronshteyn devordan chiqadi
      const bk = P(t, 12.55, 12.95); vis(blade, bk > 0);
      if (bk > 0) { S(blade, 'transform', 'translate(520 0) scale(' + f2(eo(bk)) + ' 1) translate(-520 0)'); S(bladeGlow, 'opacity', f2(P(t, 12.9, 13.2) * (.8 - .55 * K))); }
      // bayroqlar ko‘tariladi va hilpiraydi
      flags.forEach((f, i) => {
        const pg = eo(P(t, 12.3 + i * .1, 12.7 + i * .1)), hf = eo(P(t, 12.7 + i * .12, 13.3 + i * .12)), on = pg > 0;
        vis(f.pole, on); vis(f.cloth, hf > 0); vis(f.mark, hf > 0);
        if (on) S(f.pole, 'y2', f2(484 - (484 - f.top + 3) * pg));
        if (hf > 0) {
          const y = lerp(476, f.top, hf), w = 22, h = 13, ph = t * 7 + i * 1.3, a = (k) => f2(1.6 * Math.sin(ph - k * 2.2) * k);
          S(f.cloth, 'd', 'M' + f.x + ' ' + f2(y) + ' Q' + f2(f.x + w * .5) + ' ' + f2(y + a(.5) * 2) + ' ' + (f.x + w) + ' ' + f2(y + a(1)) + ' L' + (f.x + w) + ' ' + f2(y + h + a(1)) + ' Q' + f2(f.x + w * .5) + ' ' + f2(y + h + a(.5) * 2) + ' ' + f.x + ' ' + f2(y + h) + ' Z');
          S(f.mark, 'transform', 'translate(' + f2(f.x + 6.5) + ' ' + f2(y + 2.5 + a(.45)) + ') scale(.08)');
        }
      });
      // parus bayroqlar yerdan chiqib tebranadi
      sails.forEach((sl, i) => { const k = P(t, 12.8 + i * .12, 13.3 + i * .12); vis(sl.g, k > 0);
        if (k > 0) { const kk = k < 1 ? 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2) : 1;
          S(sl.g, 'transform', 'translate(0 484) scale(1 ' + f2(kk) + ') rotate(' + f2(2.2 * Math.sin(t * 2.1 + i * 1.7) * Math.min(1, kk)) + ' ' + sl.x + ' 0) translate(0 -484)'); } });

      // stela yerdan o‘sib chiqadi
      const sk = P(t, 12.7, 13.3), skOn = sk > 0;
      vis(stela, skOn);
      if (skOn) { const k = sk < 1 ? (function (p) { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); })(sk) : 1;
        S(stela, 'transform', 'translate(0 ' + f2(486 * (1 - k)) + ') scale(1 ' + f2(k) + ')');
        S(stGlow, 'opacity', f2(P(t, 13.1, 13.5) * (.85 - .55 * K))); }
      // reklama turlari yozuvlari
      const tOut = 1 - P(t, T - .95, T - .7);
      tags.forEach((o, i) => { const a = TAG_T[i], q = P(t, a, a + .35), on = q > 0 && tOut > 0;
        S(o.g, 'opacity', on ? f2(tOut) : 0); vis(o.g, on);
        if (on) { S(o.ln, 'stroke-dashoffset', f2(200 * (1 - eo(q)))); S(o.pill, 'opacity', f2(P(t, a + .2, a + .45))); } });

      S(fade, 'opacity', f2(t < .5 ? 1 - eo(P(t, 0, .5)) : P(t, T - .65, T - .05)));

      // HUD
      let sc = 0; while (sc < 4 && t >= SC[sc + 1]) sc++;
      segs.forEach((o, i) => { const v = (i < sc ? 100 : i > sc ? 0 : P(t, SC[i], SC[i + 1]) * 100).toFixed(1) + '%'; if (o.w !== v) { o.w = v; o.fill.style.width = v; } });
      if (sc !== lastScene) { setScene(sc, lastScene < 0); lastScene = sc; }
      const ss = Math.floor(t), ff = Math.floor((t % 1) * 25);
      txt(tc, '00:' + (ss < 10 ? '0' : '') + ss + ':' + (ff < 10 ? '0' : '') + ff);
    }

    // ---- vaqt boshqaruvi ----
    const canRun = () => playing && inView && !document.hidden && !reduced && !dead;
    function tick() { raf = 0; if (!canRun()) return; cur = (base + nowS() - startAt) % T; render(cur); raf = requestAnimationFrame(tick); }
    function go() { if (raf || !canRun()) return; base = cur; startAt = nowS(); raf = requestAnimationFrame(tick); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function seek(x) { cur = ((x % T) + T) % T; base = cur; startAt = nowS(); render(cur); }
    function setPlaying(v) { playing = v; root.classList.toggle('tgha-paused', !v); pp.setAttribute('aria-label', v ? I18N[lang].pause : I18N[lang].play); v ? go() : stop(); }

    // ---- tun / kunduz ----
    function applyMode(instant) {
      const forced = (root.getAttribute('data-mode') || '').toLowerCase();
      const m = forced === 'day' || forced === 'night' ? forced : (override || themeMode());
      if (m === mode) return;
      const first = !mode;
      mode = m;
      const target = m === 'day' ? 1 : 0;
      if (first || instant || reduced) {
        root.classList.add('tgha-noanim');
        kFrom = kTo = target; kT0 = 0;
        requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('tgha-noanim')));
      } else { kFrom = dayK(); kTo = target; kT0 = nowS(); }
      root.classList.toggle('tgha-day', m === 'day');
      md.setAttribute('aria-label', m === 'day' ? I18N[lang].toNight : I18N[lang].toDay);
      if (!first && !raf) {               // pauzada ham o‘tish silliq ko‘rinsin
        cancelAnimationFrame(kRaf);
        const step = () => { render(cur); if (nowS() < kT0 + .95 && !raf && !dead) kRaf = requestAnimationFrame(step); };
        kRaf = requestAnimationFrame(step);
      }
    }

    pp.addEventListener('click', () => setPlaying(!playing));
    md.addEventListener('click', () => { override = mode === 'day' ? 'night' : 'day'; applyMode(); });
    segs.forEach((o, i) => o.b.addEventListener('click', () => { if (reduced) seek(SC[i + 1] - .3); else { seek(i === 0 ? .5 : SC[i] + .02); go(); } }));
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { inView = es[0].isIntersecting; inView ? go() : stop(); }, { threshold: .05 }) : null;
    if (io) io.observe(root);
    const onVis = () => document.hidden ? stop() : go();
    document.addEventListener('visibilitychange', onVis);
    const mo = new MutationObserver(recs => {
      const l = detectLang(root); if (l !== lang) { lang = l; buildLang(); render(cur); }
      if (recs.some(r => r.attributeName !== 'lang' && r.attributeName !== 'data-lang')) {
        if (recs.some(r => r.target !== root)) override = null;   // sayt mavzusi o‘zgardi → unga ergashamiz
        applyMode();
      }
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme', 'class'] });
    if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    mo.observe(root, { attributes: true, attributeFilter: ['data-lang', 'data-mode'] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!dead) { buildLang(); render(cur); } });

    applyMode(true);
    buildLang();
    if (reduced) { cur = 15.6; render(cur); } else { render(0); go(); }

    const api = {
      setLang(l) { root.setAttribute('data-lang', l); },
      setMode(m) { if (m === 'day' || m === 'night') root.setAttribute('data-mode', m); else root.removeAttribute('data-mode'); },
      seek(x) { seek(x); }, play() { setPlaying(true); }, pause() { setPlaying(false); },
      get time() { return cur; }, get mode() { return mode; }, duration: T,
      destroy() { dead = true; stop(); cancelAnimationFrame(kRaf); if (io) io.disconnect(); mo.disconnect(); document.removeEventListener('visibilitychange', onVis); clearTimeout(swapT); clear(root); root.classList.remove('tgha', 'tgha-paused', 'tgha-day', 'tgha-noanim'); delete root.__tgha; }
    };
    root.__tgha = api;
    return api;
  }

  function auto() { document.querySelectorAll('[data-togo-hero-anim]').forEach(mount); }
  window.TogoHeroAnim = {
    mount,
    setLang(l) { document.querySelectorAll('.tgha').forEach(r => r.__tgha && r.__tgha.setLang(l)); },
    setMode(m) { document.querySelectorAll('.tgha').forEach(r => r.__tgha && r.__tgha.setMode(m)); }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})();

export {};
