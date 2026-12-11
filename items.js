// =====================================================================
// HOW TO EDIT
//  • Price: change the number after  pln:
//  • Reserved: add  st:'res',   right after  pln:...,
//  • Sold:     add  st:'sold',  right after  pln:...,
//  • Back on sale: delete the st:'...' part
// Example:  ...,pln:700,st:'sold',url:...
// After editing, press "Commit changes". The site updates in 1-2 minutes.
// =====================================================================
const RATE=3.70; // USD/PLN exchange rate
const CONTACT='Message Zhenya: @JannyAleks — tell her which item you want. First come, first served.';
const ITEMS=[
{id:'m1',cat:'mon',n:'LG 27QN880-B Ergo',sp:['27", QHD 2560×1440, IPS, 75 Hz, HDR10','USB-C 60 W — charges your laptop','Ergo arm, clamps to the desk'],y:'2021',nw:'discontinued',pln:650,url:'https://www.lg.com/uk/business/monitor-products/lg-27qn880',p:['a76383c4']},

{id:'m2',cat:'mon',n:'LG 27UK850-W',sp:['27", 4K 3840×2160, IPS, HDR10','USB-C 60 W, 2×5 W speakers','White, height / tilt / pivot stand'],y:'2019',nw:'discontinued, successor ~1,190 zł',pln:600,url:'https://www.lg.com/uk/monitors/uhd-4k-5k/27uk850-w',p:['9a2008be']},

{id:'m3',cat:'mon',n:'Philips 27B2U4601',sp:['27", QHD 2560×1440, IPS, 120 Hz','USB-C with laptop charging','Height-adjustable SmartErgoBase'],y:'2025',nw:'~1,260 zł',pln:850,url:'https://www.x-kom.pl/p/1355555-monitor-led-27-265-284-philips-27b2u4601-00.html',p:['d2b18a82']},

{id:'m11',cat:'mon',n:'Philips 27B2U4601',sp:['27", QHD 2560×1440, IPS, 120 Hz','USB-C with laptop charging','Height-adjustable SmartErgoBase'],y:'2025',nw:'~1,260 zł',pln:850,url:'https://www.x-kom.pl/p/1355555-monitor-led-27-265-284-philips-27b2u4601-00.html',p:['27deb3a2']},

{id:'m4',cat:'mon',n:'ASUS ROG Strix XG279CNS',sp:['27", Full HD, Fast IPS, 380 Hz','0.3 ms, DisplayHDR 400, G-Sync compatible','USB-C, HDMI 2.1, DisplayPort 1.4 — gaming'],y:'2025',nw:'~1,680 zł',pln:1100,url:'https://rog.asus.com/monitors/27-to-31-5-inches/rog-strix-xg279cns',p:['534a400b']},

{id:'m5',cat:'mon',n:'Dell 27 Plus S2725DC',sp:['27", QHD 2560×1440, IPS, 144 Hz','USB-C with laptop charging','Built-in speakers, white body'],y:'2025',nw:'~950–1,160 zł',pln:700,url:'https://www.rtings.com/monitor/reviews/dell/s2725dc',p:['142a7067']},

{id:'m9',cat:'mon',n:'Dell 27 Plus S2725DC',sp:['27", QHD 2560×1440, IPS, 144 Hz','USB-C with laptop charging','Built-in speakers, white body'],y:'2025',nw:'~950–1,160 zł',pln:700,url:'https://www.rtings.com/monitor/reviews/dell/s2725dc',p:['3f47979f']},

{id:'m7',cat:'mon',n:'Dell UltraSharp U2720Q',sp:['27", 4K 3840×2160, IPS','USB-C with laptop charging, USB hub','Pro UltraSharp series, fully adjustable stand'],y:'2020',nw:'~1,900 zł refurbished',pln:1300,url:'https://rtings.com/monitor/reviews/dell/ultrasharp-u2720q',p:['16fe2322']},

{id:'m10',cat:'mon',n:'Dell S2722DC',sp:['27", QHD 2560×1440, IPS, 75 Hz','USB-C with laptop charging','Built-in speakers, height-adjustable'],y:'2021',nw:'~1,000 zł',pln:550,url:'https://www.dell.com/en-in/shop/dell-27-usb-c-monitor-s2722dc/apd/210-bccz/monitors-monitor-accessories',p:['38313edb']},

{id:'m12',cat:'mon',n:'Dell S2722DC',sp:['27", QHD 2560×1440, IPS, 75 Hz','USB-C with laptop charging','Built-in speakers, height-adjustable'],y:'2021',nw:'~1,000 zł',pln:550,url:'https://www.dell.com/en-in/shop/dell-27-usb-c-monitor-s2722dc/apd/210-bccz/monitors-monitor-accessories',p:['c8f9ff4a']},

{id:'m8',cat:'mon',n:'HP OMEN 27"',sp:['27", gaming','Height-adjustable stand'],y:'',nw:'',pln:600,note:'Exact model to be confirmed',p:['d7bb9ac6','fe16476f']},

{id:'imac',cat:'other',n:'iMac 24" M1, blue',sp:['Apple M1, 16 GB memory, 1 TB SSD','24" 4.5K Retina display','macOS Tahoe, fully updated'],y:'2021',nw:'current iMac from ~8,000 zł',pln:3800,url:'https://support.apple.com/en-au/111895',p:['5bd17522']},

{id:'ps5',cat:'other',n:'PlayStation 5 Slim Digital, 1 TB',sp:['Digital Edition — no disc drive','1 TB SSD','Original box'],y:'2025',nw:'~2,700 zł',pln:1700,st:'sold',url:'https://direct.playstation.com/en-us/consoles/console/playstation5-digital-edition-console.3006647',p:['4aaaf0b1','910164fc']},

{id:'fridge',cat:'other',n:'MPM beverage cooler, glass door',sp:['About 90 L, about 83 cm tall','Glass door, wire shelves','Perfect condition'],y:'',nw:'similar MPM ~1,000 zł',pln:550,note:'Exact model to be confirmed',url:'https://www.euro.com.pl/witryny-chlodnicze/mpm-91-vt-21-83cm.bhtml',ul:'Similar model',p:['548c5763']},

{id:'tv',cat:'other',n:'Xiaomi TV S Mini LED 65" (2025)',sp:['65", 4K, QD-Mini LED, 144 Hz','Google TV, Dolby Vision IQ and Dolby Atmos','On feet, can be wall-mounted'],y:'2025',nw:'~3,200 zł (2026 model)',pln:2200,url:'https://www.mi.com/pl/product/xiaomi-tv-s-mini-led-65-2025/specs/',p:['5829936b','df6f9be1']}
];
