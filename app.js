const EMAILJS_PUBLIC_KEY = 'OZ-VMloWPmteouRCC';
const EMAILJS_SERVICE_ID = 'service_k06bgfu';
const EMAILJS_TEMPLATE_ID = 'template_vyuj4p5';

const REZERVNA_SLIKA = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80';

const pocetneKategorije = [
    { id: 1, naziv: 'Procesori', oznaka: 'procesori' },
    { id: 2, naziv: 'Grafičke karte', oznaka: 'graficke' },
    { id: 3, naziv: 'Matične ploče', oznaka: 'ploce' },
    { id: 4, naziv: 'RAM Memorija', oznaka: 'ram' },
    { id: 5, naziv: 'SSD Diskovi', oznaka: 'ssd' },
    { id: 6, naziv: 'Periferije', oznaka: 'periferije' }
];


const pocetniProizvodjaci = [
    { id: 1, naziv: 'AMD' },
    { id: 2, naziv: 'Intel' },
    { id: 3, naziv: 'NVIDIA' },
    { id: 4, naziv: 'ASUS' },
    { id: 5, naziv: 'Kingston' },
    { id: 6, naziv: 'Samsung' },
    { id: 7, naziv: 'Logitech' },
    { id: 8, naziv: 'Corsair' },
    { id: 9, naziv: 'MSI' },
    { id: 10, naziv: 'Gigabyte' },
    { id: 11, naziv: 'G.Skill' },
    { id: 12, naziv: 'Western Digital' },
    { id: 13, naziv: 'Razer' },
    { id: 14, naziv: 'HyperX' }
];


const SLIKE = {
    cpu1: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&q=80',
    cpu2: 'https://images.unsplash.com/photo-1555617766-c94804975da3?w=600&q=80',
    cpu3: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=600&q=80',
    gpu1: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600&q=80',
    gpu2: 'https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?w=600&q=80',
    gpu3: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80',
    mb1: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
    mb2: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=600&q=80',
    mb3: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&q=80',
    ram1: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=600&q=80',
    ram2: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?w=600&q=80',
    ssd1: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80',
    ssd2: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=600&q=80',
    mis1: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80',
    mis2: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&q=80',
    tast1: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=600&q=80',
    tast2: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
    slus1: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80'
};


const pocetniProizvodi = [

    { id: 1, naziv: 'AMD Ryzen 7 7800X3D', opis: 'Vrhunski gejming procesor sa 3D V-Cache tehnologijom koji donosi maksimalan broj frejmova u modernim igrama.', cena: 48900, slika: SLIKE.cpu1, stanje: 12, specifikacije: '8 jezgara / 16 niti, 4.2-5.0 GHz, Socket AM5, 120W', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 1, proizvodjac_naziv: 'AMD' },
    { id: 2, naziv: 'Intel Core i5-14600K', opis: 'Hibridna arhitektura sa 14 jezgara odlična za igranje, strimovanje i zahtevan svakodnevni rad.', cena: 36400, slika: SLIKE.cpu2, stanje: 15, specifikacije: '14 jezgara (6P+8E), do 5.3 GHz, Socket LGA1700', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 2, proizvodjac_naziv: 'Intel' },
    { id: 3, naziv: 'AMD Ryzen 5 7600X', opis: 'Brz šestojezgarni Zen 4 procesor sa visokim radnim taktom za moderne DDR5 gejming konfiguracije.', cena: 26800, slika: SLIKE.cpu3, stanje: 20, specifikacije: '6 jezgara / 12 niti, 4.7-5.3 GHz, Socket AM5', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 1, proizvodjac_naziv: 'AMD' },
    { id: 4, naziv: 'Intel Core i7-14700K', opis: 'Snažan dvadesetojezgarni procesor za ozbiljan rad u renderovanju, montaži videa i 4K gejmingu.', cena: 49500, slika: SLIKE.cpu2, stanje: 9, specifikacije: '20 jezgara (8P+12E), do 5.6 GHz, LGA1700', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 2, proizvodjac_naziv: 'Intel' },
    { id: 5, naziv: 'AMD Ryzen 7 5700X3D', opis: 'Najbolja gejming nadogradnja za postojeće AM4 matične ploče zahvaljujući velikoj L3 keš memoriji.', cena: 27900, slika: SLIKE.cpu1, stanje: 14, specifikacije: '8 jezgara / 16 niti, 96MB L3 keš, Socket AM4', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 1, proizvodjac_naziv: 'AMD' },
    { id: 6, naziv: 'Intel Core i5-12400F', opis: 'Najisplativiji procesor za budžetske gejming računare sa niskom potrošnjom i stabilnim performansama.', cena: 14500, slika: SLIKE.cpu3, stanje: 25, specifikacije: '6 jezgara / 12 niti, do 4.4 GHz, LGA1700, 65W', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 2, proizvodjac_naziv: 'Intel' },
    { id: 7, naziv: 'AMD Ryzen 9 7900X', opis: 'Dvanaest jezgara visokih performansi za profesionalne radne stanice, kompajliranje i multitasking.', cena: 45200, slika: SLIKE.cpu1, stanje: 7, specifikacije: '12 jezgara / 24 niti, do 5.6 GHz, Socket AM5', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 1, proizvodjac_naziv: 'AMD' },
    { id: 8, naziv: 'Intel Core i9-14900K', opis: 'Vrhunski Intel procesor sa 24 jezgra i taktom do 6.0 GHz za beskompromisne entuzijaste.', cena: 69900, slika: SLIKE.cpu2, stanje: 4, specifikacije: '24 jezgra (8P+16E), do 6.0 GHz, LGA1700', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 2, proizvodjac_naziv: 'Intel' },
    { id: 9, naziv: 'AMD Ryzen 5 5600', opis: 'Dokazani šestojezgarni procesor koji uz fabrički kuler pruža odlične performanse po pristupačnoj ceni.', cena: 13900, slika: SLIKE.cpu3, stanje: 30, specifikacije: '6 jezgara / 12 niti, do 4.4 GHz, Socket AM4, 65W', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 1, proizvodjac_naziv: 'AMD' },
    { id: 10, naziv: 'AMD Ryzen 7 9800X3D', opis: 'Najnovija generacija Zen 5 procesora sa unapređenom 3D keš arhitekturom za ekstremni gejming.', cena: 64900, slika: SLIKE.cpu1, stanje: 5, specifikacije: '8 jezgara / 16 niti, do 5.2 GHz, Socket AM5', kategorija_id: 1, kategorija_oznaka: 'procesori', kategorija_naziv: 'Procesori', proizvodjac_id: 1, proizvodjac_naziv: 'AMD' },

    { id: 11, naziv: 'ASUS ROG Strix RTX 4070 Ti 12GB', opis: 'Napredno hlađenje sa tri aksijalna ventilatora, masivnim hladnjakom i punom Ray Tracing podrškom.', cena: 98500, slika: SLIKE.gpu1, stanje: 5, specifikacije: '12GB GDDR6X, 192-bit, PCIe 4.0, DLSS 3', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 4, proizvodjac_naziv: 'ASUS' },
    { id: 12, naziv: 'NVIDIA GeForce RTX 4060 8GB', opis: 'Energetski efikasna grafička karta nove generacije namenjena glatkom igranju u 1080p rezoluciji.', cena: 39900, slika: SLIKE.gpu2, stanje: 14, specifikacije: '8GB GDDR6, 128-bit, DLSS 3, potrošnja 115W', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 3, proizvodjac_naziv: 'NVIDIA' },
    { id: 13, naziv: 'Gigabyte RTX 4070 Super Windforce', opis: 'Odlična karta za 1440p igranje na maksimalnim detaljima uz tih rad sa tri ventilatora.', cena: 78900, slika: SLIKE.gpu3, stanje: 8, specifikacije: '12GB GDDR6X, 192-bit, 3x Windforce hlađenje', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 10, proizvodjac_naziv: 'Gigabyte' },
    { id: 14, naziv: 'MSI Ventus 2X RTX 4060 Ti 8GB', opis: 'Kompaktan dizajn sa dva Torx 4.0 ventilatora, pogodan i za manja kućišta.', cena: 49800, slika: SLIKE.gpu2, stanje: 11, specifikacije: '8GB GDDR6, PCIe 4.0, 3x DP + 1x HDMI', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 9, proizvodjac_naziv: 'MSI' },
    { id: 15, naziv: 'AMD Radeon RX 7800 XT 16GB', opis: 'Velikih 16GB video memorije čini ovu kartu sjajnim izborom za 1440p gejming visoke rezolucije.', cena: 64500, slika: SLIKE.gpu1, stanje: 9, specifikacije: '16GB GDDR6, 256-bit, FSR 3, PCIe 4.0', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 1, proizvodjac_naziv: 'AMD' },
    { id: 16, naziv: 'ASUS Dual Radeon RX 7600 8GB', opis: 'Pouzdan i tih model sa dva ventilatora za svakodnevno igranje popularnih naslova u Full HD-u.', cena: 33500, slika: SLIKE.gpu3, stanje: 16, specifikacije: '8GB GDDR6, 128-bit, Axial-tech ventilatori', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 4, proizvodjac_naziv: 'ASUS' },
    { id: 17, naziv: 'MSI Gaming X Slim RTX 4080 Super', opis: 'Snažan 4K gejming i profesionalni 3D rendering u elegantnom kućištu sa tri ventilatora.', cena: 132000, slika: SLIKE.gpu1, stanje: 3, specifikacije: '16GB GDDR6X, 256-bit, Tri Frozr 3 hlađenje', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 9, proizvodjac_naziv: 'MSI' },
    { id: 18, naziv: 'Gigabyte Radeon RX 7700 XT 12GB', opis: 'Balansirane performanse za moderne AAA igre na visokim podešavanjima u 2K rezoluciji.', cena: 54900, slika: SLIKE.gpu3, stanje: 10, specifikacije: '12GB GDDR6, 192-bit, PCIe 4.0', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 10, proizvodjac_naziv: 'Gigabyte' },
    { id: 19, naziv: 'ASUS TUF Gaming RTX 4090 24GB', opis: 'Najmoćnija grafička karta za 4K 120Hz gejming i zahtevne AI proračune.', cena: 229000, slika: SLIKE.gpu1, stanje: 2, specifikacije: '24GB GDDR6X, 384-bit, 3.65-slot hladnjak', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 4, proizvodjac_naziv: 'ASUS' },
    { id: 20, naziv: 'MSI GeForce RTX 3060 Ventus 12GB', opis: 'Proverena karta sa 12GB VRAM-a, idealna za gejming i rad u programima za obradu videa.', cena: 35900, slika: SLIKE.gpu2, stanje: 18, specifikacije: '12GB GDDR6, 192-bit, Ray Tracing', kategorija_id: 2, kategorija_oznaka: 'graficke', kategorija_naziv: 'Grafičke karte', proizvodjac_id: 9, proizvodjac_naziv: 'MSI' },

    { id: 21, naziv: 'ASUS TUF Gaming B650-PLUS WiFi', opis: 'Izdržljiva AM5 ploča sa pojačanom naponskom jedinicom, hladnjacima za M.2 slotove i Wi-Fi 6 modulom.', cena: 24200, slika: SLIKE.mb1, stanje: 14, specifikacije: 'AM5, ATX, 4x DDR5, PCIe 5.0 M.2, Wi-Fi 6', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 4, proizvodjac_naziv: 'ASUS' },
    { id: 22, naziv: 'ASUS PRIME Z790-P DDR5', opis: 'Pouzdana osnova za Intel 13. i 14. generaciju procesora sa podrškom za brzu DDR5 memoriju.', cena: 26500, slika: SLIKE.mb2, stanje: 8, specifikacije: 'LGA1700, ATX, DDR5 do 7200MHz, 3x M.2', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 4, proizvodjac_naziv: 'ASUS' },
    { id: 23, naziv: 'MSI MAG B650 Tomahawk WiFi', opis: 'Jedna od najpopularnijih AM5 ploča sa vrhunskim hlađenjem VRM sekcije i bogatom konekcijom.', cena: 25900, slika: SLIKE.mb3, stanje: 11, specifikacije: 'AM5, ATX, 14+2+1 VRM, 2.5G LAN, Wi-Fi 6E', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 9, proizvodjac_naziv: 'MSI' },
    { id: 24, naziv: 'Gigabyte B650 AORUS Elite AX', opis: 'Kvalitetna gejming ploča sa lakom montažom M.2 diskova bez šrafova i brzim USB-C portovima.', cena: 27400, slika: SLIKE.mb1, stanje: 9, specifikacije: 'AM5, ATX, 4x DDR5, 3x M.2, Wi-Fi 6E', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 10, proizvodjac_naziv: 'Gigabyte' },
    { id: 25, naziv: 'ASUS ROG Strix B550-F Gaming', opis: 'Vrhunska AM4 matična ploča za Ryzen 5000 seriju procesora sa odličnim zvučnim čipom.', cena: 19800, slika: SLIKE.mb2, stanje: 13, specifikacije: 'AM4, ATX, 4x DDR4, PCIe 4.0, 2.5Gb Ethernet', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 4, proizvodjac_naziv: 'ASUS' },
    { id: 26, naziv: 'MSI PRO B760M-P DDR4', opis: 'Kompaktna Micro-ATX ploča za kancelarijske i kućne Intel konfiguracije sa pristupačnom cenom.', cena: 12400, slika: SLIKE.mb3, stanje: 22, specifikacije: 'LGA1700, mATX, 4x DDR4, 2x M.2 slot', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 9, proizvodjac_naziv: 'MSI' },
    { id: 27, naziv: 'Gigabyte Z790 Gaming X AX', opis: 'Snažna Z790 platforma spremna za overklokovanje otključanih Intel K procesora.', cena: 29500, slika: SLIKE.mb1, stanje: 6, specifikacije: 'LGA1700, ATX, DDR5, 4x M.2, Wi-Fi 6E', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 10, proizvodjac_naziv: 'Gigabyte' },
    { id: 28, naziv: 'Gigabyte B550M DS3H', opis: 'Najprodavanija budžetska ploča za AM4 procesore sa podrškom za dva M.2 NVMe diska.', cena: 11200, slika: SLIKE.mb2, stanje: 27, specifikacije: 'AM4, mATX, 4x DDR4, PCIe 4.0 x16', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 10, proizvodjac_naziv: 'Gigabyte' },
    { id: 29, naziv: 'MSI MPG Z790 Edge WiFi', opis: 'Premijum matična ploča sa masivnim aluminijumskim hladnjacima i pet M.2 slotova.', cena: 38900, slika: SLIKE.mb3, stanje: 4, specifikacije: 'LGA1700, ATX, DDR5 do 7200+ MHz, Wi-Fi 6E', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 9, proizvodjac_naziv: 'MSI' },
    { id: 30, naziv: 'ASUS ROG Crosshair X670E Hero', opis: 'Vrhunska ploča za najzahtevnije korisnike sa PCIe 5.0 podrškom za grafiku i diskove.', cena: 68500, slika: SLIKE.mb1, stanje: 2, specifikacije: 'AM5, ATX, 18+2 faze, USB4, Wi-Fi 6E', kategorija_id: 3, kategorija_oznaka: 'ploce', kategorija_naziv: 'Matične ploče', proizvodjac_id: 4, proizvodjac_naziv: 'ASUS' },

    { id: 31, naziv: 'Kingston Fury Beast 32GB DDR5 6000MHz', opis: 'Brzi dvokanalni memorijski kit sa niskoprofilnim hladnjacima i sertifikovanim EXPO i XMP profilima.', cena: 14200, slika: SLIKE.ram1, stanje: 22, specifikacije: '2x16GB, DDR5, 6000MHz, CL36, AMD EXPO', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },
    { id: 32, naziv: 'Corsair Vengeance 16GB DDR4 3600MHz', opis: 'Stabilna i proverena memorija za nadogradnju postojećih DDR4 konfiguracija uz nisku latenciju.', cena: 6200, slika: SLIKE.ram2, stanje: 30, specifikacije: '2x8GB, DDR4, 3600MHz, CL16, crni aluminijum', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 8, proizvodjac_naziv: 'Corsair' },
    { id: 33, naziv: 'G.Skill Trident Z5 RGB 32GB DDR5', opis: 'Premijum memorijski moduli sa atraktivnim RGB osvetljenjem i visokim radnim taktom.', cena: 16800, slika: SLIKE.ram1, stanje: 15, specifikacije: '2x16GB, DDR5, 6400MHz, CL32, RGB', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 11, proizvodjac_naziv: 'G.Skill' },
    { id: 34, naziv: 'Kingston Fury Beast 16GB DDR4 3200MHz', opis: 'Najtraženiji komplet od 16GB za pouzdan rad i gejming na AM4 i LGA1700 pločama.', cena: 5400, slika: SLIKE.ram2, stanje: 35, specifikacije: '2x8GB, DDR4, 3200MHz, CL16, Plug N Play', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },
    { id: 35, naziv: 'Corsair Vengeance RGB 32GB DDR5', opis: 'Dinamičko RGB osvetljenje u deset zona sa iCUE kontrolom i stabilnim 6000MHz profilom.', cena: 15900, slika: SLIKE.ram1, stanje: 12, specifikacije: '2x16GB, DDR5, 6000MHz, CL30, iCUE RGB', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 8, proizvodjac_naziv: 'Corsair' },
    { id: 36, naziv: 'G.Skill Ripjaws S5 32GB DDR5 6000MHz', opis: 'Minimalistički dizajn visine samo 33mm, idealan za sisteme sa velikim vazdušnim kulerima.', cena: 13600, slika: SLIKE.ram2, stanje: 18, specifikacije: '2x16GB, DDR5, 6000MHz, CL30, Low-Profile', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 11, proizvodjac_naziv: 'G.Skill' },
    { id: 37, naziv: 'Kingston Fury Renegade 32GB DDR4', opis: 'Agresivni crni hladnjaci i niska CL16 latencija za maksimalne performanse na DDR4 platformi.', cena: 10900, slika: SLIKE.ram1, stanje: 14, specifikacije: '2x16GB, DDR4, 3600MHz, CL16, XMP', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },
    { id: 38, naziv: 'Corsair Vengeance 64GB DDR5 5600MHz', opis: 'Veliki kapacitet od 64GB za video montažu, virtuelne mašine i rad sa zahtevnim bazama.', cena: 26400, slika: SLIKE.ram2, stanje: 6, specifikacije: '2x32GB, DDR5, 5600MHz, CL40', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 8, proizvodjac_naziv: 'Corsair' },
    { id: 39, naziv: 'Kingston Fury Beast 16GB DDR5 5600MHz', opis: 'Pristupačan ulazak u DDR5 svet sa stabilnim radom i niskim zagrevanjem.', cena: 7800, slika: SLIKE.ram1, stanje: 21, specifikacije: '2x8GB, DDR5, 5600MHz, CL36', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },
    { id: 40, naziv: 'G.Skill Trident Z Neo 32GB DDR4', opis: 'Optimizovana za AMD Ryzen procesore sa finom RGB difuzijom svetla.', cena: 11800, slika: SLIKE.ram2, stanje: 10, specifikacije: '2x16GB, DDR4, 3600MHz, CL18, RGB', kategorija_id: 4, kategorija_oznaka: 'ram', kategorija_naziv: 'RAM Memorija', proizvodjac_id: 11, proizvodjac_naziv: 'G.Skill' },

    { id: 41, naziv: 'Samsung 990 PRO 1TB NVMe M.2', opis: 'Ekstremno brz PCIe 4.0 SSD za munjevito učitavanje operativnog sistema i zahtevnih igara.', cena: 13800, slika: SLIKE.ssd1, stanje: 19, specifikacije: 'M.2 2280, PCIe 4.0, čitanje 7450 MB/s, upis 6900 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 6, proizvodjac_naziv: 'Samsung' },
    { id: 42, naziv: 'Kingston NV2 2TB M.2 NVMe', opis: 'Veliki prostor od 2TB za kolekciju igara i multimedije po veoma pristupačnoj ceni.', cena: 14900, slika: SLIKE.ssd2, stanje: 17, specifikacije: 'M.2 2280, PCIe 4.0 x4, čitanje do 3500 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },
    { id: 43, naziv: 'Samsung 980 PRO 1TB NVMe', opis: 'Dokazani PCIe 4.0 disk sa DRAM kešom, odličan i za PC računare i za PlayStation 5 konzolu.', cena: 11900, slika: SLIKE.ssd1, stanje: 23, specifikacije: 'M.2 2280, čitanje 7000 MB/s, upis 5000 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 6, proizvodjac_naziv: 'Samsung' },
    { id: 44, naziv: 'Kingston KC3000 1TB PCIe 4.0', opis: 'Visoke brzine čitanja i upisa sa grafenskim hladnjakom za niske temperature pod opterećenjem.', cena: 11400, slika: SLIKE.ssd2, stanje: 16, specifikacije: 'M.2 2280, čitanje 7000 MB/s, upis 6000 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },
    { id: 45, naziv: 'WD Black SN850X 2TB NVMe', opis: 'Gejming SSD vrhunske klase sa Game Mode 2.0 optimizacijom za najkraće vreme učitavanja.', cena: 21500, slika: SLIKE.ssd1, stanje: 9, specifikacije: 'M.2 2280, PCIe 4.0, čitanje do 7300 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 12, proizvodjac_naziv: 'Western Digital' },
    { id: 46, naziv: 'Kingston NV2 1TB M.2 NVMe', opis: 'Odličan odnos cene i kapaciteta za svakodnevni rad, školu i gejming.', cena: 7600, slika: SLIKE.ssd2, stanje: 32, specifikacije: 'M.2 2280, PCIe 4.0, čitanje 3500 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },
    { id: 47, naziv: 'Samsung 990 PRO 2TB NVMe', opis: 'Dva terabajta najbrže PCIe 4.0 memorije sa vrhunskom energetskom efikasnošću.', cena: 22900, slika: SLIKE.ssd1, stanje: 8, specifikacije: 'M.2 2280, čitanje 7450 MB/s, upis 6900 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 6, proizvodjac_naziv: 'Samsung' },
    { id: 48, naziv: 'WD Blue SN580 1TB NVMe', opis: 'Pouzdan disk bez DRAM-a sa HMB tehnologijom za brzo podizanje sistema i programa.', cena: 8400, slika: SLIKE.ssd2, stanje: 20, specifikacije: 'M.2 2280, PCIe 4.0, čitanje 4150 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 12, proizvodjac_naziv: 'Western Digital' },
    { id: 49, naziv: 'Corsair MP600 PRO LPX 1TB', opis: 'Fabrički ugrađen niskoprofilni aluminijumski hladnjak za stabilne performanse bez obaranja brzine.', cena: 12800, slika: SLIKE.ssd1, stanje: 11, specifikacije: 'M.2 2280, čitanje 7100 MB/s, aluminijumski hladnjak', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 8, proizvodjac_naziv: 'Corsair' },
    { id: 50, naziv: 'Kingston A400 480GB 2.5" SATA', opis: 'Klasičan 2.5-inčni SATA SSD za ubrzanje starijih laptopova i desktop računara bez M.2 slota.', cena: 4300, slika: SLIKE.ssd2, stanje: 28, specifikacije: '2.5" SATA III, čitanje 500 MB/s, upis 450 MB/s', kategorija_id: 5, kategorija_oznaka: 'ssd', kategorija_naziv: 'SSD Diskovi', proizvodjac_id: 5, proizvodjac_naziv: 'Kingston' },

    { id: 51, naziv: 'Logitech G Pro X Superlight', opis: 'Ultralaki bežični gejming miš težine ispod 63 grama razvijen za profesionalni e-sport.', cena: 16900, slika: SLIKE.mis1, stanje: 11, specifikacije: 'HERO 25K senzor, <63g, do 70h baterije, Lightspeed', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 7, proizvodjac_naziv: 'Logitech' },
    { id: 52, naziv: 'Logitech G513 Carbon RGB', opis: 'Mehanička tastatura sa kućištem od brušenog aluminijuma, taktilnim svičevima i naslonom za dlanove.', cena: 15400, slika: SLIKE.tast1, stanje: 7, specifikacije: 'GX Brown svičevi, LIGHTSYNC RGB, USB passthrough', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 7, proizvodjac_naziv: 'Logitech' },
    { id: 53, naziv: 'Logitech G502 HERO', opis: 'Legendarni ergonomski miš sa 11 programabilnih tastera i tegovima za podešavanje balansa.', cena: 6900, slika: SLIKE.mis2, stanje: 24, specifikacije: 'HERO 25K senzor, 11 tastera, podesivi tegovi 5x3.6g', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 7, proizvodjac_naziv: 'Logitech' },
    { id: 54, naziv: 'Razer DeathAdder V3', opis: 'Izuzetno lagan žičani miš od 59 grama sa Focus Pro 30K optičkim senzorom i brzim prekidačima.', cena: 8900, slika: SLIKE.mis1, stanje: 15, specifikacije: '30.000 DPI, 59g, 8000Hz polling rate, Speedflex kabl', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 13, proizvodjac_naziv: 'Razer' },
    { id: 55, naziv: 'HyperX Alloy Origins Core TKL', opis: 'Kompaktna tenkeyless mehanička tastatura sa aluminijumskim telom i odvojivim USB-C kablom.', cena: 11800, slika: SLIKE.tast2, stanje: 13, specifikacije: 'HyperX Red linearni svičevi, TKL format, RGB', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 14, proizvodjac_naziv: 'HyperX' },
    { id: 56, naziv: 'HyperX Cloud II Gaming Slušalice', opis: 'Čuvene gejming slušalice sa memorijskom penom, aluminijumskim ramom i odvojivim mikrofonom.', cena: 9600, slika: SLIKE.slus1, stanje: 18, specifikacije: '53mm drajveri, 7.1 surround USB zvučna karta', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 14, proizvodjac_naziv: 'HyperX' },
    { id: 57, naziv: 'Razer BlackWidow V4 X', opis: 'Mehanička tastatura pune veličine sa makro tasterima i prepoznatljivim kliktajućim svičevima.', cena: 16200, slika: SLIKE.tast1, stanje: 9, specifikacije: 'Razer Green svičevi, 6 makro tastera, Chroma RGB', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 13, proizvodjac_naziv: 'Razer' },
    { id: 58, naziv: 'Logitech G Pro X Slušalice', opis: 'Profesionalne e-sport slušalice sa Blue VO!CE tehnologijom mikrofona za kristalno čist glas.', cena: 14500, slika: SLIKE.slus1, stanje: 10, specifikacije: 'PRO-G 50mm drajveri, Blue VO!CE mikrofon, USB DAC', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 7, proizvodjac_naziv: 'Logitech' },
    { id: 59, naziv: 'Corsair K70 RGB PRO', opis: 'Turnirska mehanička tastatura sa PBT kapicama tastera i 8000Hz AXON obradom signala.', cena: 18900, slika: SLIKE.tast2, stanje: 6, specifikacije: 'Cherry MX Red, PBT Double-Shot, aluminijumski okvir', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 8, proizvodjac_naziv: 'Corsair' },
    { id: 60, naziv: 'Logitech MX Master 3S', opis: 'Vrhunski bežični miš za programiranje, dizajn i kancelarijski rad sa tihim klikovima i MagSpeed točkićem.', cena: 12900, slika: SLIKE.mis2, stanje: 14, specifikacije: '8000 DPI senzor na staklu, USB-C, Bluetooth / Bolt', kategorija_id: 6, kategorija_oznaka: 'periferije', kategorija_naziv: 'Periferije', proizvodjac_id: 7, proizvodjac_naziv: 'Logitech' }
];

let sviProizvodi = JSON.parse(localStorage.getItem('kuler_proizvodi_v2')) || pocetniProizvodi;
let porudzbine = JSON.parse(localStorage.getItem('kuler_porudzbine')) || [];
let korpa = JSON.parse(localStorage.getItem('kuler_korpa')) || [];

let aktivnaKategorija = 'sve';
let aktivanProizvodjac = 'svi';
let aktivnoSortiranje = 'podrazumevano';
let korpaCeoEkran = false;

function sacuvajStanjeAplikacije() {
    localStorage.setItem('kuler_proizvodi_v2', JSON.stringify(sviProizvodi));
    localStorage.setItem('kuler_porudzbine', JSON.stringify(porudzbine));
}

// Brojac karaktera za textarea polja
function poveziBrojacKaraktera(textareaId, brojacId) {
    const polje = document.getElementById(textareaId);
    const brojac = document.getElementById(brojacId);
    if (!polje || !brojac) return;

    const max = parseInt(polje.getAttribute('maxlength'), 10) || 500;

    const osvezi = () => {
        const trenutno = polje.value.length;
        brojac.textContent = `${trenutno} / ${max}`;
        brojac.classList.remove('blizu-limita', 'na-limitu');
        if (trenutno >= max) {
            brojac.classList.add('na-limitu');
        } else if (trenutno >= Math.floor(max * 0.85)) {
            brojac.classList.add('blizu-limita');
        }
    };

    polje.addEventListener('input', osvezi);
    osvezi();
}

// Scroll Reveal animacija
const posmatracSkrola = new IntersectionObserver((unosi) => {
    unosi.forEach((unos, indeks) => {
        if (unos.isIntersecting) {
            setTimeout(() => {
                unos.target.classList.add('vidljivo');
            }, (indeks % 4) * 70);
            posmatracSkrola.unobserve(unos.target);
        }
    });
}, { threshold: 0.08 });

function aktivirajSkrolAnimacije() {
    document.querySelectorAll('.otkrij-pri-skrolu').forEach(el => posmatracSkrola.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    osveziBrojKorpe();
    iscrtajKorpu();

    // Povezivanje brojaca karaktera
    poveziBrojacKaraktera('kontaktPoruka', 'brojacKontaktPoruka');
    poveziBrojacKaraktera('noviOpis', 'brojacNoviOpis');

    if (window.emailjs && EMAILJS_PUBLIC_KEY !== 'TVOJ_PUBLIC_KEY') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    if (document.getElementById('mrezaPopusta')) {
        ucitajPopusteNaPocetnoj();
    }

    if (document.getElementById('mrezaProizvoda')) {
        ucitajKategorije();
        ucitajProizvodjace();
        ucitajProizvode();

        document.getElementById('poljePretrage').addEventListener('input', ucitajProizvode);
        document.getElementById('selectProizvodjac').addEventListener('change', (e) => {
            aktivanProizvodjac = e.target.value;
            ucitajProizvode();
        });
        document.getElementById('selectSortiranje').addEventListener('change', (e) => {
            aktivnoSortiranje = e.target.value;
            ucitajProizvode();
        });
        document.getElementById('formaNoviProizvod').addEventListener('submit', dodajNoviProizvod);
    }

    if (document.getElementById('formaKontakt')) {
        document.getElementById('formaKontakt').addEventListener('submit', async (e) => {
            e.preventDefault();
            const ime = document.getElementById('kontaktIme').value;
            const email = document.getElementById('kontaktEmail').value;
            const telefon = document.getElementById('kontaktTelefon').value;
            const naslov = document.getElementById('kontaktNaslov').value.trim();
            const poruka = document.getElementById('kontaktPoruka').value.trim();

            const greska = validirajKontaktFormu(ime, email, telefon, naslov, poruka);
            if (greska) return alert(greska);

            const dugme = document.getElementById('dugmePosaljiKontakt');
            dugme.disabled = true;
            dugme.textContent = 'Slanje poruke...';

            if (window.emailjs && EMAILJS_PUBLIC_KEY !== 'TVOJ_PUBLIC_KEY') {
                try {
                    await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, e.target);
                    alert('Poruka je uspešno poslata na naš email putem EmailJS servisa!');
                    e.target.reset();
                    document.getElementById('kontaktPoruka').dispatchEvent(new Event('input'));
                } catch (err) {
                    alert('Došlo je do greške pri slanju preko EmailJS-a. Proverite Service/Template ID.');
                    console.error(err);
                }
            } else {
                alert('Poruka je uspešno validirana i spremna za slanje! (Za pravi EmailJS prenos upišite svoje ID ključeve na vrhu app.js fajla).');
                e.target.reset();
                document.getElementById('kontaktPoruka').dispatchEvent(new Event('input'));
            }

            dugme.disabled = false;
            dugme.textContent = 'Pošalji upit';
        });
    }

    aktivirajSkrolAnimacije();
});

function prebaciMobilniMeni() {
    document.getElementById('glavniMeni').classList.toggle('otvoren');
}

// --- VALIDACIJE ---
function validirajKupca(ime, email, telefon, adresa) {
    const cistoIme = ime.trim();
    if (!/^[A-Za-zČĆŽŠĐčćžšđ]{2,}\s+[A-Za-zČĆŽŠĐčćžšđ\s]{2,}$/.test(cistoIme)) {
        return 'Unesite ispravno ime i prezime (najmanje dve reči, samo slova).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        return 'Unesite ispravnu email adresu (npr. ime@domen.rs).';
    }
    const cistTelefon = telefon.replace(/[\s\-/]/g, '');
    if (!/^(\+381|0)[1-9][0-9]{6,8}$/.test(cistTelefon)) {
        return 'Unesite ispravan broj telefona u Srbiji (npr. 0641234567 ili +381641234567).';
    }
    if (adresa.trim().length < 8 || !/\d/.test(adresa)) {
        return 'Unesite potpunu adresu za dostavu (ulica, kućni broj i grad).';
    }
    return null;
}

function validirajKontaktFormu(ime, email, telefon, naslov, poruka) {
    const cistoIme = ime.trim();
    if (!/^[A-Za-zČĆŽŠĐčćžšđ]{2,}\s+[A-Za-zČĆŽŠĐčćžšđ\s]{2,}$/.test(cistoIme)) {
        return 'Unesite ispravno ime i prezime (najmanje dve reči).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        return 'Unesite ispravnu email adresu.';
    }
    const cistTelefon = telefon.replace(/[\s\-/]/g, '');
    if (!/^(\+381|0)[1-9][0-9]{6,8}$/.test(cistTelefon)) {
        return 'Unesite ispravan broj telefona (npr. 0641234567).';
    }
    if (naslov.length < 4) {
        return 'Tema poruke mora imati najmanje 4 karaktera.';
    }
    if (poruka.length < 15) {
        return 'Tekst poruke je prekratak (unesite najmanje 15 karaktera).';
    }
    return null;
}

function proveriKarticu(broj, istek, cvv) {
    const cistBroj = broj.replace(/\s+/g, '');
    if (!/^\d{16}$/.test(cistBroj)) {
        return 'Verifikacija neuspešna: Broj kartice mora sadržati tačno 16 cifara.';
    }
    const poklapanjeDatuma = istek.trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    if (!poklapanjeDatuma) {
        return 'Verifikacija neuspešna: Datum isteka mora biti u formatu MM/GG (npr. 09/28).';
    }
    const mesec = parseInt(poklapanjeDatuma[1], 10);
    const godina = 2000 + parseInt(poklapanjeDatuma[2], 10);
    const danas = new Date();
    if (godina < danas.getFullYear() || (godina === danas.getFullYear() && mesec < danas.getMonth() + 1)) {
        return 'Verifikacija neuspešna: Kartica je istekla.';
    }
    if (!/^\d{3}$/.test(cvv.trim())) {
        return 'Verifikacija neuspešna: CVV sigurnosni kod mora imati tačno 3 cifre.';
    }
    return null;
}

function ucitajPopusteNaPocetnoj() {

    const istaknutiId = [1, 12, 31, 51];
    const naPopustu = sviProizvodi.filter(p => istaknutiId.includes(p.id));
    const mreza = document.getElementById('mrezaPopusta');

    mreza.innerHTML = naPopustu.map(p => {
        const staraCena = Math.round(Number(p.cena) * 1.15);
        return `
            <article class="kartica otkrij-pri-skrolu">
                <span class="popust-oznaka">-15%</span>
                <div class="kartica-slika-okvir">
                    <img src="${p.slika || REZERVNA_SLIKA}" onerror="this.src='${REZERVNA_SLIKA}'" alt="${p.naziv}" loading="lazy">
                </div>
                <div class="kartica-telo">
                    <span class="brend-oznaka">${p.proizvodjac_naziv} • ${p.kategorija_naziv}</span>
                    <h4>${p.naziv}</h4>
                    <p class="spec-kratko">${p.specifikacije}</p>
                    <div class="cena-red">
                        <div>
                            <span class="stara-cena">${staraCena.toLocaleString('sr-RS')}</span>
                            <span class="cena">${Number(p.cena).toLocaleString('sr-RS')} RSD</span>
                        </div>
                    </div>
                    <div class="kartica-dugmad">
                        <a href="products.html" class="dugme-sekundarno link-dugme" style="flex:1; padding:8px; font-size:0.85rem;">Pogledaj</a>
                        <button class="dugme-primarno" onclick="dodajUKorpu(${p.id})">U korpu</button>
                    </div>
                </div>
            </article>
        `;
    }).join('');
    aktivirajSkrolAnimacije();
}

function ucitajKategorije() {
    const lista = document.getElementById('listaKategorija');
    const adminSelect = document.getElementById('novaKatSelect');

    lista.innerHTML = `
        <li class="aktivno" onclick="izaberiKategoriju('sve', 'Svi proizvodi', this)">
            <span>Svi proizvodi</span>
            <span class="kat-brojac">${sviProizvodi.length}</span>
        </li>
    `;
    adminSelect.innerHTML = '';

    pocetneKategorije.forEach(kat => {
        const brojUKategoriji = sviProizvodi.filter(p => p.kategorija_oznaka === kat.oznaka).length;
        lista.innerHTML += `
            <li onclick="izaberiKategoriju('${kat.oznaka}', '${kat.naziv}', this)">
                <span>${kat.naziv}</span>
                <span class="kat-brojac">${brojUKategoriji}</span>
            </li>
        `;
        adminSelect.innerHTML += `<option value="${kat.id}">${kat.naziv}</option>`;
    });
}

function ucitajProizvodjace() {
    const filterSelect = document.getElementById('selectProizvodjac');
    const adminSelect = document.getElementById('noviProizSelect');

    pocetniProizvodjaci.forEach(p => {
        filterSelect.innerHTML += `<option value="${p.id}">${p.naziv}</option>`;
        adminSelect.innerHTML += `<option value="${p.id}">${p.naziv}</option>`;
    });
}

function ucitajProizvode() {
    const pojam = document.getElementById('poljePretrage').value.trim().toLowerCase();

    const filtrirani = sviProizvodi.filter(p => {
        const okKat = aktivnaKategorija === 'sve' || p.kategorija_oznaka === aktivnaKategorija;
        const okProiz = aktivanProizvodjac === 'svi' || String(p.proizvodjac_id) === String(aktivanProizvodjac);
        const okPretraga = !pojam || p.naziv.toLowerCase().includes(pojam) || (p.opis && p.opis.toLowerCase().includes(pojam)) || (p.specifikacije && p.specifikacije.toLowerCase().includes(pojam));
        return okKat && okProiz && okPretraga;
    });

    const sortirani = [...filtrirani].sort((a, b) => {
        switch (aktivnoSortiranje) {
            case 'cena-rastuce':
                return Number(a.cena) - Number(b.cena);
            case 'cena-opadajuce':
                return Number(b.cena) - Number(a.cena);
            case 'naziv-az':
                return a.naziv.localeCompare(b.naziv, 'sr');
            case 'naziv-za':
                return b.naziv.localeCompare(a.naziv, 'sr');
            case 'stanje-opadajuce':
                return Number(b.stanje) - Number(a.stanje);
            default:
                return 0;
        }
    });

    const mreza = document.getElementById('mrezaProizvoda');
    document.getElementById('brojRezultata').textContent = `Prikazano: ${sortirani.length} artikala`;

    if (sortirani.length === 0) {
        mreza.innerHTML = '<p class="priguseno">Nema pronađenih proizvoda za izabrani filter.</p>';
        return;
    }

    mreza.innerHTML = sortirani.map(p => `
        <article class="kartica otkrij-pri-skrolu">
            <div class="kartica-slika-okvir">
                <img src="${p.slika || REZERVNA_SLIKA}" onerror="this.src='${REZERVNA_SLIKA}'" alt="${p.naziv}" loading="lazy">
            </div>
            <div class="kartica-telo">
                <span class="brend-oznaka">${p.proizvodjac_naziv || 'Hardver'} • ${p.kategorija_naziv || ''}</span>
                <h4>${p.naziv}</h4>
                <p class="spec-kratko">${p.specifikacije || ''}</p>
                <div class="cena-red">
                    <span class="cena">${Number(p.cena).toLocaleString('sr-RS')} RSD</span>
                    <span class="priguseno">Stanje: ${p.stanje}</span>
                </div>
                <div class="kartica-dugmad">
                    <button class="dugme-sekundarno" onclick="otvoriDetaljeIPorucivanje(${p.id})">Detalji / Poruči</button>
                    <button class="dugme-primarno" onclick="dodajUKorpu(${p.id})">U korpu</button>
                </div>
            </div>
        </article>
    `).join('');

    aktivirajSkrolAnimacije();
}

function izaberiKategoriju(oznaka, naziv, element) {
    aktivnaKategorija = oznaka;
    document.getElementById('naslovKategorije').textContent = naziv;
    document.querySelectorAll('#listaKategorija li').forEach(li => li.classList.remove('aktivno'));
    element.classList.add('aktivno');
    ucitajProizvode();
}

function otvoriDetaljeIPorucivanje(id) {
    const p = sviProizvodi.find(item => item.id === id);
    if (!p) return;

    document.getElementById('sadrzajDetalja').innerHTML = `
        <div class="detalji-raspored">
            <div>
                <img src="${p.slika || REZERVNA_SLIKA}" onerror="this.src='${REZERVNA_SLIKA}'" alt="${p.naziv}">
                <div style="margin-top: 15px;">
                    <span class="brend-oznaka">${p.proizvodjac_naziv} / ${p.kategorija_naziv}</span>
                    <h2 style="margin: 6px 0;">${p.naziv}</h2>
                    <p class="priguseno tekst-opravdan" style="margin-bottom: 12px;">${p.opis}</p>
                    <p><strong>Specifikacije:</strong> ${p.specifikacije}</p>
                    <p style="margin: 8px 0;"><strong>Na stanju:</strong> ${p.stanje} kom.</p>
                    <div class="cena" style="font-size: 1.4rem; margin: 12px 0;">${Number(p.cena).toLocaleString('sr-RS')} RSD</div>
                    <button class="dugme-sekundarno pun-sirina" onclick="dodajUKorpu(${p.id}); zatvoriModal('modalDetalji')">+ Dodaj u korpu i nastavi kupovinu</button>
                </div>
            </div>

            <div style="background: var(--pozadina); padding: 20px; border-radius: 10px; border: 1px solid var(--ivica);">
                <h3 style="margin-bottom: 12px;">Brzo poručivanje ovog artikla</h3>
                <form id="formaBrzaPorudzbina" class="forma-blok" novalidate>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <label>Količina:</label>
                        <input type="number" id="brzaKolicina" value="1" min="1" max="${p.stanje}" class="input-polje" style="width: 90px;">
                    </div>
                    <input type="text" id="brzoIme" placeholder="Ime i prezime" required class="input-polje">
                    <input type="email" id="brzoEmail" placeholder="Email adresa" required class="input-polje">
                    <input type="tel" id="brzoTelefon" placeholder="Telefon (npr. 0641234567)" required class="input-polje">
                    <input type="text" id="brzoAdresa" placeholder="Ulica, broj i grad" required class="input-polje">

                    <div class="placanje-opcije">
                        <label class="radio-kartica">
                            <input type="radio" name="brzoPlacanje" value="Pouzećem" checked onchange="toggleKartica('brzoKarticaPolja', false)">
                            <span>Plaćanje pouzećem</span>
                        </label>
                        <label class="radio-kartica">
                            <input type="radio" name="brzoPlacanje" value="Platna kartica" onchange="toggleKartica('brzoKarticaPolja', true)">
                            <span>Platna kartica (verifikacija)</span>
                        </label>
                    </div>

                    <div id="brzoKarticaPolja" class="kartica-verifikacija" style="display: none;">
                        <input type="text" id="brzaKarticaBroj" maxlength="19" placeholder="Broj kartice (16 cifara)" class="input-polje">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                            <input type="text" id="brzaKarticaIstek" maxlength="5" placeholder="MM/GG" class="input-polje">
                            <input type="password" id="brzaKarticaCvv" maxlength="3" placeholder="CVV" class="input-polje">
                        </div>
                    </div>

                    <button type="submit" class="dugme-primarno pun-sirina">Poruči odmah</button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('modalDetalji').style.display = 'flex';

    document.getElementById('formaBrzaPorudzbina').addEventListener('submit', (e) => {
        e.preventDefault();
        const ime = document.getElementById('brzoIme').value;
        const email = document.getElementById('brzoEmail').value;
        const telefon = document.getElementById('brzoTelefon').value;
        const adresa = document.getElementById('brzoAdresa').value;
        const kolicina = parseInt(document.getElementById('brzaKolicina').value, 10);

        if (isNaN(kolicina) || kolicina < 1 || kolicina > p.stanje) {
            return alert(`Količina mora biti između 1 i ${p.stanje}.`);
        }

        const greskaKupca = validirajKupca(ime, email, telefon, adresa);
        if (greskaKupca) return alert(greskaKupca);

        const nacin = document.querySelector('input[name="brzoPlacanje"]:checked').value;
        if (nacin === 'Platna kartica') {
            const greskaKartice = proveriKarticu(
                document.getElementById('brzaKarticaBroj').value,
                document.getElementById('brzaKarticaIstek').value,
                document.getElementById('brzaKarticaCvv').value
            );
            if (greskaKartice) return alert(greskaKartice);
        }

        evidentirajPorudzbinu({
            ime_prezime: ime.trim(),
            email: email.trim(),
            telefon: telefon.trim(),
            adresa: adresa.trim(),
            stavke: [{ id: p.id, naziv: p.naziv, cena: Number(p.cena), kolicina }],
            ukupno: Number(p.cena) * kolicina,
            nacin_placanja: nacin
        });

        zatvoriModal('modalDetalji');
        ucitajProizvode();
    });
}

function toggleKartica(elementId, prikazi) {
    const el = document.getElementById(elementId);
    if (el) el.style.display = prikazi ? 'flex' : 'none';
}

function dodajUKorpu(id) {
    const proizvod = sviProizvodi.find(p => p.id === id);
    if (!proizvod) return;

    const postojeci = korpa.find(item => item.id === id);
    if (postojeci) {
        postojeci.kolicina += 1;
    } else {
        korpa.push({ id: proizvod.id, naziv: proizvod.naziv, cena: Number(proizvod.cena), kolicina: 1 });
    }

    sacuvajKorpu();
    osveziBrojKorpe();
    iscrtajKorpu();
    otvoriKorpu();
}

function promeniKolicinu(id, delta) {
    const stavka = korpa.find(item => item.id === id);
    if (!stavka) return;

    stavka.kolicina += delta;
    if (stavka.kolicina <= 0) {
        korpa = korpa.filter(item => item.id !== id);
    }
    sacuvajKorpu();
    osveziBrojKorpe();
    iscrtajKorpu();
}

function sacuvajKorpu() {
    localStorage.setItem('kuler_korpa', JSON.stringify(korpa));
}

function osveziBrojKorpe() {
    const ukupno = korpa.reduce((zbir, item) => zbir + item.kolicina, 0);
    document.querySelectorAll('.broj-korpa').forEach(el => el.textContent = ukupno);
}

function otvoriKorpu() {
    iscrtajKorpu();
    document.getElementById('korpaOverlay').style.display = 'block';
    document.getElementById('kliznaKorpa').classList.add('otvorena');
}

function zatvoriKorpu() {
    document.getElementById('korpaOverlay').style.display = 'none';
    const panel = document.getElementById('kliznaKorpa');
    panel.classList.remove('otvorena');
    panel.classList.remove('ceo-ekran');
    korpaCeoEkran = false;
}

function prebaciPrikazKorpe() {
    korpaCeoEkran = !korpaCeoEkran;
    const panel = document.getElementById('kliznaKorpa');
    panel.classList.toggle('ceo-ekran', korpaCeoEkran);
    iscrtajKorpu();
}

function iscrtajKorpu() {
    const panel = document.getElementById('kliznaKorpa');
    if (!panel) return;

    let ukupno = 0;
    const listaHtml = korpa.length === 0
        ? '<p class="priguseno">Vaša korpa je trenutno prazna.</p>'
        : korpa.map(item => {
            const suma = item.cena * item.kolicina;
            ukupno += suma;
            return `
                <div class="stavka-korpe">
                    <div>
                        <strong>${item.naziv}</strong><br>
                        <small class="priguseno">${item.cena.toLocaleString('sr-RS')} RSD / kom</small>
                        <div class="kolicina-dugmad">
                            <button onclick="promeniKolicinu(${item.id}, -1)">-</button>
                            <span>${item.kolicina}</span>
                            <button onclick="promeniKolicinu(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <strong>${suma.toLocaleString('sr-RS')} RSD</strong>
                </div>
            `;
        }).join('');

    const formaZaPorucivanjeHtml = korpa.length === 0 ? '' : `
        <form id="formaKorpaPorudzbina" class="forma-blok" style="margin-top: 15px;" novalidate>
            <h4>Podaci za dostavu i plaćanje</h4>
            <input type="text" id="korpaIme" placeholder="Ime i prezime" required class="input-polje">
            <input type="email" id="korpaEmail" placeholder="Email adresa" required class="input-polje">
            <input type="tel" id="korpaTelefon" placeholder="Telefon (npr. 0641234567)" required class="input-polje">
            <input type="text" id="korpaAdresa" placeholder="Ulica, broj i grad" required class="input-polje">

            <div class="placanje-opcije">
                <label class="radio-kartica">
                    <input type="radio" name="korpaPlacanje" value="Pouzećem" checked onchange="toggleKartica('korpaKarticaPolja', false)">
                    <span>Pouzećem kuriru</span>
                </label>
                <label class="radio-kartica">
                    <input type="radio" name="korpaPlacanje" value="Platna kartica" onchange="toggleKartica('korpaKarticaPolja', true)">
                    <span>Platna kartica (verifikacija)</span>
                </label>
            </div>

            <div id="korpaKarticaPolja" class="kartica-verifikacija" style="display: none;">
                <input type="text" id="korpaKarticaBroj" maxlength="19" placeholder="Broj kartice (16 cifara)" class="input-polje">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                    <input type="text" id="korpaKarticaIstek" maxlength="5" placeholder="MM/GG" class="input-polje">
                    <input type="password" id="korpaKarticaCvv" maxlength="3" placeholder="CVV" class="input-polje">
                </div>
            </div>

            <button type="submit" class="dugme-primarno pun-sirina">Potvrdi porudžbinu (${ukupno.toLocaleString('sr-RS')} RSD)</button>
        </form>
    `;

    panel.innerHTML = `
        <div class="korpa-zaglavlje">
            <h3>Vaša korpa (${korpa.reduce((z, i) => z + i.kolicina, 0)})</h3>
            <div class="korpa-kontrole">
                <button class="dugme-sekundarno" style="padding: 5px 10px; font-size: 0.8rem;" onclick="prebaciPrikazKorpe()">
                    ${korpaCeoEkran ? 'Smanji prikaz' : 'Ceo ekran'}
                </button>
                <span class="zatvori" onclick="zatvoriKorpu()">&times;</span>
            </div>
        </div>
        <div class="korpa-telo">
            <div class="${korpaCeoEkran ? 'korpa-ceo-ekran-grid' : ''}">
                <div>
                    ${listaHtml}
                    <div class="ukupno-red" style="margin-top: 15px;">
                        <span>Ukupno za uplatu:</span>
                        <strong style="color: var(--zelena);">${ukupno.toLocaleString('sr-RS')} RSD</strong>
                    </div>
                </div>
                <div>
                    ${formaZaPorucivanjeHtml}
                </div>
            </div>
        </div>
    `;

    const forma = document.getElementById('formaKorpaPorudzbina');
    if (forma) {
        forma.addEventListener('submit', (e) => {
            e.preventDefault();
            const ime = document.getElementById('korpaIme').value;
            const email = document.getElementById('korpaEmail').value;
            const telefon = document.getElementById('korpaTelefon').value;
            const adresa = document.getElementById('korpaAdresa').value;

            const greskaKupca = validirajKupca(ime, email, telefon, adresa);
            if (greskaKupca) return alert(greskaKupca);

            const nacin = document.querySelector('input[name="korpaPlacanje"]:checked').value;
            if (nacin === 'Platna kartica') {
                const greska = proveriKarticu(
                    document.getElementById('korpaKarticaBroj').value,
                    document.getElementById('korpaKarticaIstek').value,
                    document.getElementById('korpaKarticaCvv').value
                );
                if (greska) return alert(greska);
            }

            evidentirajPorudzbinu({
                ime_prezime: ime.trim(),
                email: email.trim(),
                telefon: telefon.trim(),
                adresa: adresa.trim(),
                stavke: [...korpa],
                ukupno,
                nacin_placanja: nacin
            });

            korpa = [];
            sacuvajKorpu();
            osveziBrojKorpe();
            zatvoriKorpu();
            if (document.getElementById('mrezaProizvoda')) ucitajProizvode();
        });
    }
}

function evidentirajPorudzbinu(novaPorudzbina) {
    novaPorudzbina.id = porudzbine.length + 1;
    porudzbine.unshift(novaPorudzbina);

    novaPorudzbina.stavke.forEach(s => {
        const pr = sviProizvodi.find(p => p.id === s.id);
        if (pr) pr.stanje = Math.max(0, pr.stanje - s.kolicina);
    });

    sacuvajStanjeAplikacije();
    alert(`Porudžbina #${novaPorudzbina.id} je uspešno evidentirana!`);
}

// --- LOKALNI ADMIN CRUD ---
function otvoriAdmin() {
    document.getElementById('modalAdmin').style.display = 'flex';
    osveziAdminPrikaz();
}

function osveziAdminPrikaz() {
    const adminLista = document.getElementById('adminListaProizvoda');

    adminLista.innerHTML = sviProizvodi.map(p => `
        <div class="admin-stavka">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <strong>#${p.id} ${p.naziv}</strong>
                <button class="dugme-opasno" onclick="obrisiProizvod(${p.id})">Obriši</button>
            </div>
            <div class="admin-stavka-red">
                <input type="text" id="editNaziv_${p.id}" value="${p.naziv}" class="input-polje" style="padding: 6px;">
                <input type="number" id="editCena_${p.id}" value="${p.cena}" class="input-polje" style="padding: 6px;">
                <input type="number" id="editStanje_${p.id}" value="${p.stanje}" class="input-polje" style="padding: 6px;" title="Stanje">
            </div>
            <div style="display: flex; gap: 8px; margin-top: 8px;">
                <input type="text" id="editSpec_${p.id}" value="${p.specifikacije || ''}" class="input-polje" style="padding: 6px;">
                <button class="dugme-sekundarno" style="padding: 6px 12px;" onclick="izmeniProizvod(${p.id})">Sačuvaj izmene</button>
            </div>
        </div>
    `).join('');

    const lista = document.getElementById('listaPorudzbina');
    if (porudzbine.length === 0) {
        lista.innerHTML = '<p class="priguseno">Nema evidentiranih porudžbina.</p>';
        return;
    }

    lista.innerHTML = porudzbine.map(p => `
        <div class="porudzbina-kartica">
            <strong>Porudžbina #${p.id}</strong> — <span style="color:var(--zelena)">${Number(p.ukupno).toLocaleString('sr-RS')} RSD</span> (${p.nacin_placanja})<br>
            Kupac: ${p.ime_prezime} | Tel: ${p.telefon}<br>
            Adresa: ${p.adresa}
        </div>
    `).join('');
}

function dodajNoviProizvod(e) {
    e.preventDefault();
    const katId = parseInt(document.getElementById('novaKatSelect').value, 10);
    const proizId = parseInt(document.getElementById('noviProizSelect').value, 10);
    const katObj = pocetneKategorije.find(k => k.id === katId);
    const proizObj = pocetniProizvodjaci.find(pr => pr.id === proizId);

    const noviId = sviProizvodi.length > 0 ? Math.max(...sviProizvodi.map(p => p.id)) + 1 : 1;
    const novi = {
        id: noviId,
        naziv: document.getElementById('noviNaziv').value.trim(),
        cena: Number(document.getElementById('novaCena').value),
        stanje: Number(document.getElementById('novoStanje').value),
        slika: document.getElementById('novaSlika').value.trim() || REZERVNA_SLIKA,
        specifikacije: document.getElementById('noveSpec').value.trim(),
        opis: document.getElementById('noviOpis').value.trim(),
        kategorija_id: katId,
        kategorija_oznaka: katObj ? katObj.oznaka : 'procesori',
        kategorija_naziv: katObj ? katObj.naziv : '',
        proizvodjac_id: proizId,
        proizvodjac_naziv: proizObj ? proizObj.naziv : ''
    };

    sviProizvodi.unshift(novi);
    sacuvajStanjeAplikacije();
    alert('Novi proizvod je dodat!');
    e.target.reset();
    document.getElementById('noviOpis').dispatchEvent(new Event('input'));
    ucitajKategorije();
    ucitajProizvode();
    osveziAdminPrikaz();
}

function izmeniProizvod(id) {
    const p = sviProizvodi.find(item => item.id === id);
    if (!p) return;

    p.naziv = document.getElementById(`editNaziv_${id}`).value.trim();
    p.cena = Number(document.getElementById(`editCena_${id}`).value);
    p.stanje = Number(document.getElementById(`editStanje_${id}`).value);
    p.specifikacije = document.getElementById(`editSpec_${id}`).value.trim();

    sacuvajStanjeAplikacije();
    alert(`Proizvod #${id} je uspešno ažuriran!`);
    ucitajProizvode();
    osveziAdminPrikaz();
}

function obrisiProizvod(id) {
    if (!confirm(`Da li ste sigurni da želite da obrišete proizvod #${id}?`)) return;
    sviProizvodi = sviProizvodi.filter(item => item.id !== id);
    sacuvajStanjeAplikacije();
    ucitajKategorije();
    ucitajProizvode();
    osveziAdminPrikaz();
}

function zatvoriModal(id) {
    document.getElementById(id).style.display = 'none';
}