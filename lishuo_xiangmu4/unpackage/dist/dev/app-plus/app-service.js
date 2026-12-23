if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const rows = [
    [
      "AAA",
      "Anaa",
      "Anaa Airport",
      "PF",
      -17.353,
      -145.51
    ],
    [
      "AAC",
      "El Arish",
      "El Arish International Airport",
      "EG",
      31.055,
      33.828
    ],
    [
      "AAE",
      "Annaba",
      "Annaba Rabah Bitat Airport",
      "DZ",
      36.827,
      7.813
    ],
    [
      "AAL",
      "Aalborg",
      "Aalborg Airport",
      "DK",
      57.095,
      9.85
    ],
    [
      "AAN",
      "Al Ain",
      "Al Ain International Airport",
      "AE",
      24.262,
      55.609
    ],
    [
      "AAP",
      "Samarinda",
      "Aji Pangeran Tumenggung Pranoto International Airport",
      "ID",
      -0.374,
      117.25
    ],
    [
      "AAR",
      "Aarhus",
      "Aarhus Airport",
      "DK",
      56.303,
      10.618
    ],
    [
      "AAT",
      "Altay",
      "Altay Xuedu Airport",
      "CN",
      47.75,
      88.086
    ],
    [
      "AAX",
      "Araxá",
      "Romeu Zema Airport",
      "BR",
      -19.563,
      -46.96
    ],
    [
      "AAY",
      "Al Ghaydah",
      "Al Ghaydah International Airport",
      "YE",
      16.193,
      52.174
    ],
    [
      "ABA",
      "Abakan",
      "Abakan International Airport",
      "RU",
      53.74,
      91.385
    ],
    [
      "ABB",
      "Asaba",
      "Asaba International Airport",
      "NG",
      6.204,
      6.665
    ],
    [
      "ABD",
      "Abadan",
      "Abadan Ayatollah Jami International Airport",
      "IR",
      30.368,
      48.23
    ],
    [
      "ABE",
      "Allentown/Bethlehem",
      "Lehigh Valley International Airport",
      "US",
      40.652,
      -75.443
    ],
    [
      "ABI",
      "Abilene",
      "Abilene Regional Airport",
      "US",
      32.411,
      -99.682
    ],
    [
      "ABJ",
      "Abidjan",
      "Félix-Houphouët-Boigny International Airport",
      "CI",
      5.261,
      -3.926
    ],
    [
      "ABK",
      "Kebri Dahar",
      "Kebri Dahar Airport",
      "ET",
      6.733,
      44.241
    ],
    [
      "ABL",
      "Ambler",
      "Ambler Airport",
      "US",
      67.106,
      -157.855
    ],
    [
      "ABQ",
      "Albuquerque",
      "Albuquerque International Sunport",
      "US",
      35.04,
      -106.609
    ],
    [
      "ABR",
      "Aberdeen",
      "Aberdeen Regional Airport",
      "US",
      45.449,
      -98.422
    ],
    [
      "ABS",
      "Abu Simbel",
      "Abu Simbel Airport",
      "EG",
      22.376,
      31.612
    ],
    [
      "ABT",
      "Al-Baha",
      "King Saud Bin Abdulaziz (Al Baha) Airport",
      "SA",
      20.299,
      41.636
    ],
    [
      "ABV",
      "Abuja",
      "Nnamdi Azikiwe International Airport",
      "NG",
      9.007,
      7.263
    ],
    [
      "ABX",
      "East Albury",
      "Albury Airport",
      "AU",
      -36.067,
      146.959
    ],
    [
      "ABY",
      "Albany",
      "Southwest Georgia Regional Airport",
      "US",
      31.533,
      -84.196
    ],
    [
      "ABZ",
      "Aberdeen",
      "Aberdeen International Airport",
      "GB",
      57.202,
      -2.198
    ],
    [
      "ACA",
      "Acapulco",
      "General Juan N. Álvarez International Airport",
      "MX",
      16.757,
      -99.753
    ],
    [
      "ACC",
      "Accra",
      "Kotoka International Airport",
      "GH",
      5.605,
      -0.167
    ],
    [
      "ACE",
      "San Bartolomé",
      "César Manrique-Lanzarote Airport",
      "ES",
      28.945,
      -13.605
    ],
    [
      "ACH",
      "St. Gallen",
      "Sankt Gallen Altenrhein Airport",
      "CH",
      47.485,
      9.561
    ],
    [
      "ACI",
      "Saint Anne",
      "Alderney Airport",
      "GG",
      49.706,
      -2.215
    ],
    [
      "ACK",
      "Nantucket",
      "Nantucket Memorial Airport",
      "US",
      41.253,
      -70.06
    ],
    [
      "ACT",
      "Waco",
      "Waco Regional Airport",
      "US",
      31.611,
      -97.23
    ],
    [
      "ACV",
      "Arcata/Eureka",
      "California Redwood Coast-Humboldt County Airport",
      "US",
      40.978,
      -124.109
    ],
    [
      "ACX",
      "Xingyi",
      "Xingyi Wanfenglin Airport",
      "CN",
      25.083,
      104.961
    ],
    [
      "ACY",
      "Atlantic City",
      "Atlantic City International Airport",
      "US",
      39.456,
      -74.578
    ],
    [
      "ADB",
      "Gaziemir",
      "Adnan Menderes International Airport",
      "TR",
      38.292,
      27.157
    ],
    [
      "ADD",
      "Addis Ababa",
      "Addis Ababa Bole International Airport",
      "ET",
      8.978,
      38.799
    ],
    [
      "ADE",
      "Aden",
      "Aden International Airport",
      "YE",
      12.83,
      45.03
    ],
    [
      "ADF",
      "Adıyaman",
      "Adıyaman Airport",
      "TR",
      37.731,
      38.469
    ],
    [
      "ADJ",
      "Amman",
      "Marka International (Amman Civil) Airport",
      "JO",
      31.973,
      35.992
    ],
    [
      "ADK",
      "Adak",
      "Adak Airport",
      "US",
      51.884,
      -176.643
    ],
    [
      "ADL",
      "Adelaide",
      "Adelaide International Airport",
      "AU",
      -34.948,
      138.533
    ],
    [
      "ADQ",
      "Kodiak",
      "Kodiak Airport",
      "US",
      57.75,
      -152.494
    ],
    [
      "ADU",
      "Ardabil",
      "Ardabil Airport",
      "IR",
      38.326,
      48.424
    ],
    [
      "ADZ",
      "San Andrés",
      "Gustavo Rojas Pinilla International Airport",
      "CO",
      12.584,
      -81.711
    ],
    [
      "AEB",
      "Baise (Tianyang)",
      "Baise (Bose) Bama Airport",
      "CN",
      23.721,
      106.96
    ],
    [
      "AEP",
      "Buenos Aires",
      "Aeroparque Jorge Newbery",
      "AR",
      -34.559,
      -58.416
    ],
    [
      "AER",
      "Sochi",
      "Sochi International Airport",
      "RU",
      43.45,
      39.957
    ],
    [
      "AES",
      "Ålesund",
      "Ålesund Airport",
      "NO",
      62.56,
      6.111
    ],
    [
      "AEU",
      "Abu Musa",
      "Abu Musa Island Airport",
      "IR",
      25.876,
      55.033
    ],
    [
      "AEX",
      "Alexandria",
      "Alexandria International Airport",
      "US",
      31.326,
      -92.547
    ],
    [
      "AEY",
      "Akureyri",
      "Akureyri International Airport",
      "IS",
      65.657,
      -18.072
    ],
    [
      "AFA",
      "San Rafael",
      "Suboficial Ay Santiago Germano Airport",
      "AR",
      -34.588,
      -68.404
    ],
    [
      "AFL",
      "Alta Floresta",
      "Piloto Osvaldo Marques Dias Airport",
      "BR",
      -9.866,
      -56.106
    ],
    [
      "AFZ",
      "Sabzevar",
      "Sabzevar National Airport",
      "IR",
      36.168,
      57.595
    ],
    [
      "AGA",
      "Agadir (Temsia)",
      "Al Massira Airport",
      "MA",
      30.322,
      -9.412
    ],
    [
      "AGH",
      "Ängelholm",
      "Ängelholm-Helsingborg Airport",
      "SE",
      56.296,
      12.847
    ],
    [
      "AGP",
      "Málaga",
      "Málaga-Costa del Sol Airport",
      "ES",
      36.678,
      -4.5
    ],
    [
      "AGR",
      "Agra",
      "Agra Airport / Agra Air Force Station",
      "IN",
      27.158,
      77.961
    ],
    [
      "AGS",
      "Augusta",
      "Augusta Regional At Bush Field",
      "US",
      33.37,
      -81.965
    ],
    [
      "AGT",
      "Ciudad del Este",
      "Guaraní International Airport",
      "PY",
      -25.456,
      -54.844
    ],
    [
      "AGU",
      "Aguascalientes",
      "Aguascalientes International Airport",
      "MX",
      21.7,
      -102.318
    ],
    [
      "AGX",
      "Agatti",
      "Agatti Airport",
      "IN",
      10.824,
      72.176
    ],
    [
      "AHA",
      "Ambikapur",
      "Maa Mahamaya Airport",
      "IN",
      22.988,
      83.196
    ],
    [
      "AHB",
      "Abha",
      "Abha International Airport",
      "SA",
      18.24,
      42.657
    ],
    [
      "AHE",
      "Ahe Atoll",
      "Ahe Airport",
      "PF",
      -14.428,
      -146.257
    ],
    [
      "AHO",
      "Alghero",
      "Alghero-Fertilia Airport",
      "IT",
      40.632,
      8.291
    ],
    [
      "AHU",
      "Al Hoceima",
      "Cherif Al Idrissi Airport",
      "MA",
      35.177,
      -3.84
    ],
    [
      "AIA",
      "Alliance",
      "Alliance Municipal Airport",
      "US",
      42.053,
      -102.804
    ],
    [
      "AIN",
      "Wainwright",
      "Wainwright Airport",
      "US",
      70.638,
      -159.995
    ],
    [
      "AJA",
      "Ajaccio",
      "Ajaccio Napoléon Bonaparte airport",
      "FR",
      41.924,
      8.803
    ],
    [
      "AJF",
      "Al-Jawf",
      "Al-Jawf International Airport",
      "SA",
      29.783,
      40.101
    ],
    [
      "AJI",
      "Ağrı",
      "Ağrı Airport",
      "TR",
      39.656,
      43.026
    ],
    [
      "AJL",
      "Aizawl (Lengpui)",
      "Lengpui Airport",
      "IN",
      23.841,
      92.62
    ],
    [
      "AJN",
      "Ouani",
      "Ouani Airport",
      "KM",
      -12.131,
      44.43
    ],
    [
      "AJR",
      "Arvidsjaur",
      "Arvidsjaur Airport",
      "SE",
      65.59,
      19.282
    ],
    [
      "AJU",
      "Aracaju",
      "Aracaju - Santa Maria Airport",
      "BR",
      -10.984,
      -37.073
    ],
    [
      "AKF",
      "Kufra",
      "Kufra Airport",
      "LY",
      24.179,
      23.314
    ],
    [
      "AKJ",
      "Higashikagura",
      "Asahikawa Airport",
      "JP",
      43.671,
      142.447
    ],
    [
      "AKL",
      "Auckland",
      "Auckland International Airport",
      "NZ",
      -37.012,
      174.786
    ],
    [
      "AKN",
      "King Salmon",
      "King Salmon Airport",
      "US",
      58.678,
      -156.652
    ],
    [
      "AKP",
      "Anaktuvuk Pass",
      "Anaktuvuk Pass Airport",
      "US",
      68.134,
      -151.743
    ],
    [
      "AKR",
      "Akure",
      "Akure Airport",
      "NG",
      7.247,
      5.301
    ],
    [
      "AKU",
      "Aksu (Onsu)",
      "Aksu Hongqipo Airport",
      "CN",
      41.263,
      80.292
    ],
    [
      "AKX",
      "Aktobe",
      "Aktobe International Airport",
      "KZ",
      50.248,
      57.204
    ],
    [
      "AKY",
      "Sittwe",
      "Sittwe Airport",
      "MM",
      20.133,
      92.871
    ],
    [
      "ALA",
      "Almaty",
      "Almaty International Airport",
      "KZ",
      43.354,
      77.043
    ],
    [
      "ALB",
      "Albany",
      "Albany International Airport",
      "US",
      42.748,
      -73.802
    ],
    [
      "ALC",
      "Alicante",
      "Alicante-Elche Miguel Hernández Airport",
      "ES",
      38.282,
      -0.558
    ],
    [
      "ALF",
      "Alta",
      "Alta Airport",
      "NO",
      69.976,
      23.372
    ],
    [
      "ALG",
      "Algiers",
      "Houari Boumediene Airport",
      "DZ",
      36.694,
      3.215
    ],
    [
      "ALH",
      "Albany",
      "Albany Airport",
      "AU",
      -34.943,
      117.809
    ],
    [
      "ALO",
      "Waterloo",
      "Waterloo Regional Airport",
      "US",
      42.557,
      -92.4
    ],
    [
      "ALP",
      "Aleppo",
      "Aleppo International Airport",
      "SY",
      36.181,
      37.227
    ],
    [
      "ALS",
      "Alamosa",
      "San Luis Valley Regional Airport/Bergman Field",
      "US",
      37.435,
      -105.867
    ],
    [
      "ALW",
      "Walla Walla",
      "Walla Walla Regional Airport",
      "US",
      46.095,
      -118.288
    ],
    [
      "AMA",
      "Amarillo",
      "Rick Husband Amarillo International Airport",
      "US",
      35.218,
      -101.706
    ],
    [
      "AMD",
      "Ahmedabad",
      "Sardar Vallabh Patel International Airport",
      "IN",
      23.077,
      72.635
    ],
    [
      "AMH",
      "Arba Minch",
      "Arba Minch Airport",
      "ET",
      6.039,
      37.59
    ],
    [
      "AMM",
      "Amman",
      "Queen Alia International Airport",
      "JO",
      31.723,
      35.993
    ],
    [
      "AMQ",
      "Ambon",
      "Pattimura International Airport",
      "ID",
      -3.71,
      128.089
    ],
    [
      "AMS",
      "Amsterdam",
      "Amsterdam Airport Schiphol",
      "NL",
      52.309,
      4.764
    ],
    [
      "AMV",
      "Amderma",
      "Amderma Airport",
      "RU",
      69.764,
      61.557
    ],
    [
      "ANC",
      "Anchorage",
      "Ted Stevens Anchorage International Airport",
      "US",
      61.179,
      -149.993
    ],
    [
      "ANF",
      "Antofagasta",
      "Andrés Sabella Gálvez International Airport",
      "CL",
      -23.445,
      -70.445
    ],
    [
      "ANI",
      "Aniak",
      "Aniak Airport",
      "US",
      61.582,
      -159.543
    ],
    [
      "ANR",
      "Antwerp",
      "Antwerp International Airport (Deurne)",
      "BE",
      51.191,
      4.463
    ],
    [
      "ANU",
      "Osbourn",
      "V. C. Bird International Airport",
      "AG",
      17.137,
      -61.793
    ],
    [
      "ANV",
      "Anvik",
      "Anvik Airport",
      "US",
      62.647,
      -160.191
    ],
    [
      "ANX",
      "Andenes",
      "Andøya Airport, Andenes",
      "NO",
      69.295,
      16.139
    ],
    [
      "AOE",
      "Eskişehir",
      "Hasan Polatkan Airport",
      "TR",
      39.812,
      30.519
    ],
    [
      "AOG",
      "Anshan",
      "Anshan Teng'ao Airport / Anshan Air Base",
      "CN",
      41.105,
      122.854
    ],
    [
      "AOI",
      "Falconara Marittima (AN)",
      "Marche Airport",
      "IT",
      43.616,
      13.362
    ],
    [
      "AOJ",
      "Aomori",
      "Aomori Airport",
      "JP",
      40.734,
      140.689
    ],
    [
      "AOK",
      "Karpathos Island",
      "Karpathos Airport",
      "GR",
      35.421,
      27.146
    ],
    [
      "AOO",
      "Altoona",
      "Altoona Blair County Airport",
      "US",
      40.296,
      -78.32
    ],
    [
      "AOR",
      "Alor Satar",
      "Sultan Abdul Halim Airport",
      "MY",
      6.19,
      100.398
    ],
    [
      "APF",
      "Naples",
      "Naples Municipal Airport",
      "US",
      26.153,
      -81.775
    ],
    [
      "APL",
      "Nampula",
      "Nampula Airport",
      "MZ",
      -15.106,
      39.282
    ],
    [
      "APN",
      "Alpena",
      "Alpena County Regional Airport",
      "US",
      45.078,
      -83.56
    ],
    [
      "APO",
      "Carepa",
      "Antonio Roldán Betancur Airport",
      "CO",
      7.812,
      -76.716
    ],
    [
      "APW",
      "Apia",
      "Faleolo International Airport",
      "WS",
      -13.83,
      -172.008
    ],
    [
      "AQA",
      "Araraquara",
      "Araraquara Airport",
      "BR",
      -21.812,
      -48.133
    ],
    [
      "AQG",
      "Anqing",
      "Anqing Tianzhushan Airport / Anqing North Air Base",
      "CN",
      30.582,
      117.05
    ],
    [
      "AQI",
      "Qaisumah",
      "Qaisumah–Hafar Al-Batin International Airport",
      "SA",
      28.336,
      46.127
    ],
    [
      "AQJ",
      "Aqaba",
      "King Hussein International Airport",
      "JO",
      29.612,
      35.018
    ],
    [
      "AQP",
      "Arequipa",
      "Rodríguez Ballón International Airport",
      "PE",
      -16.341,
      -71.569
    ],
    [
      "ARC",
      "Arctic Village",
      "Arctic Village Airport",
      "US",
      68.115,
      -145.579
    ],
    [
      "ARH",
      "Archangelsk",
      "Talagi Airport",
      "RU",
      64.6,
      40.717
    ],
    [
      "ARI",
      "Arica",
      "Chacalluta International Airport",
      "CL",
      -18.348,
      -70.339
    ],
    [
      "ARK",
      "Arusha",
      "Arusha Airport",
      "TZ",
      -3.368,
      36.633
    ],
    [
      "ARM",
      "Armidale",
      "Armidale Airport",
      "AU",
      -30.528,
      151.617
    ],
    [
      "ARN",
      "Stockholm",
      "Stockholm-Arlanda Airport",
      "SE",
      59.648,
      17.929
    ],
    [
      "ART",
      "Watertown",
      "Watertown International Airport",
      "US",
      43.992,
      -76.022
    ],
    [
      "ARU",
      "Araçatuba",
      "Araçatuba Airport",
      "BR",
      -21.141,
      -50.425
    ],
    [
      "ARW",
      "Arad",
      "Arad International Airport",
      "RO",
      46.176,
      21.264
    ],
    [
      "ASB",
      "Ashgabat",
      "Ashgabat International Airport",
      "TM",
      37.987,
      58.361
    ],
    [
      "ASD",
      "Andros Town",
      "Andros Town Airport",
      "BS",
      24.698,
      -77.796
    ],
    [
      "ASE",
      "Aspen",
      "Aspen-Pitkin County Airport (Sardy Field)",
      "US",
      39.223,
      -106.869
    ],
    [
      "ASF",
      "Astrakhan",
      "Astrakhan Narimanovo Boris M. Kustodiev International Airport",
      "RU",
      46.283,
      48.011
    ],
    [
      "ASI",
      "Cat Hill",
      "RAF Ascension Island",
      "SH",
      -7.97,
      -14.393
    ],
    [
      "ASJ",
      "Amami",
      "Amami Airport",
      "JP",
      28.431,
      129.713
    ],
    [
      "ASM",
      "Asmara",
      "Asmara International Airport",
      "ER",
      15.292,
      38.911
    ],
    [
      "ASO",
      "Asosa",
      "Asosa Airport",
      "ET",
      10.019,
      34.586
    ],
    [
      "ASP",
      "Alice Springs",
      "Alice Springs Airport",
      "AU",
      -23.807,
      133.903
    ],
    [
      "ASR",
      "Kayseri",
      "Kayseri Erkilet International Airport",
      "TR",
      38.77,
      35.495
    ],
    [
      "ASU",
      "Asunción",
      "Silvio Pettirossi International Airport",
      "PY",
      -25.24,
      -57.519
    ],
    [
      "ASV",
      "Ol Tukai",
      "Amboseli Airport",
      "KE",
      -2.645,
      37.253
    ],
    [
      "ASW",
      "Aswan",
      "Aswan International Airport",
      "EG",
      23.961,
      32.82
    ],
    [
      "ATC",
      "Arthur's Town",
      "Arthur's Town Airport",
      "BS",
      24.629,
      -75.674
    ],
    [
      "ATH",
      "Spata-Artemida",
      "Athens Eleftherios Venizelos International Airport",
      "GR",
      37.936,
      23.945
    ],
    [
      "ATK",
      "Atqasuk",
      "Atqasuk Edward Burnell Sr Memorial Airport",
      "US",
      70.467,
      -157.436
    ],
    [
      "ATL",
      "Atlanta",
      "Hartsfield Jackson Atlanta International Airport",
      "US",
      33.637,
      -84.428
    ],
    [
      "ATM",
      "Altamira",
      "Altamira Interstate Airport",
      "BR",
      -3.253,
      -52.254
    ],
    [
      "ATQ",
      "Amritsar",
      "Sri Guru Ram Das Ji International Airport",
      "IN",
      31.71,
      74.797
    ],
    [
      "ATW",
      "Appleton",
      "Appleton International Airport",
      "US",
      44.259,
      -88.519
    ],
    [
      "ATY",
      "Watertown",
      "Watertown Regional Airport",
      "US",
      44.914,
      -97.155
    ],
    [
      "ATZ",
      "Asyut",
      "Asyut International Airport",
      "EG",
      27.046,
      31.013
    ],
    [
      "AUA",
      "Oranjestad",
      "Queen Beatrix International Airport",
      "AW",
      12.501,
      -70.014
    ],
    [
      "AUC",
      "Arauca",
      "Santiago Perez Airport",
      "CO",
      7.069,
      -70.737
    ],
    [
      "AUG",
      "Augusta",
      "Augusta State Airport",
      "US",
      44.321,
      -69.797
    ],
    [
      "AUH",
      "Abu Dhabi",
      "Zayed International Airport",
      "AE",
      24.441,
      54.649
    ],
    [
      "AUQ",
      "Hiva Oa Island",
      "Hiva Oa-Atuona Airport",
      "PF",
      -9.766,
      -139.01
    ],
    [
      "AUR",
      "Aurillac",
      "Aurillac airport",
      "FR",
      44.891,
      2.422
    ],
    [
      "AUS",
      "Austin",
      "Austin Bergstrom International Airport",
      "US",
      30.198,
      -97.662
    ],
    [
      "AUX",
      "Araguaína",
      "Araguaína Airport",
      "BR",
      -7.228,
      -48.241
    ],
    [
      "AVA",
      "Anshun (Xixiu)",
      "Anshun Huangguoshu Airport",
      "CN",
      26.261,
      105.873
    ],
    [
      "AVK",
      "Arvaikheer",
      "Arvaikheer Airport",
      "MN",
      46.25,
      102.802
    ],
    [
      "AVL",
      "Asheville",
      "Asheville Regional Airport",
      "US",
      35.435,
      -82.542
    ],
    [
      "AVN",
      "Avignon",
      "Avignon Caumont airport",
      "FR",
      43.907,
      4.902
    ],
    [
      "AVP",
      "Wilkes-Barre/Scranton",
      "Wilkes-Barre/Scranton International Airport",
      "US",
      41.337,
      -75.724
    ],
    [
      "AVR",
      "Amravati",
      "Amravati  Airport",
      "IN",
      20.815,
      77.718
    ],
    [
      "AVV",
      "Geelong/Melbourne",
      "Melbourne Avalon International Airport",
      "AU",
      -38.04,
      144.467
    ],
    [
      "AWA",
      "Hawassa",
      "Hawassa International Airport",
      "ET",
      7.101,
      38.396
    ],
    [
      "AWK",
      "Wake Island",
      "Wake Island Airfield",
      "UM",
      19.282,
      166.637
    ],
    [
      "AWZ",
      "Ahvaz",
      "Qasem Soleimani International Airport",
      "IR",
      31.336,
      48.764
    ],
    [
      "AXA",
      "The Valley",
      "Clayton J. Lloyd International Airport",
      "AI",
      18.205,
      -63.054
    ],
    [
      "AXD",
      "Alexandroupolis",
      "Alexandroupoli Democritus Airport",
      "GR",
      40.856,
      25.956
    ],
    [
      "AXF",
      "Bayanhot",
      "Alxa Left Banner Bayanhot Airport",
      "CN",
      38.748,
      105.584
    ],
    [
      "AXJ",
      "Amakusa",
      "Amakusa Airport",
      "JP",
      32.482,
      130.159
    ],
    [
      "AXM",
      "Armenia",
      "El Eden Airport",
      "CO",
      4.453,
      -75.766
    ],
    [
      "AXP",
      "Spring Point",
      "Spring Point Airport",
      "BS",
      22.442,
      -73.971
    ],
    [
      "AXR",
      "Arutua Airport",
      "Arutua Airport",
      "PF",
      -15.248,
      -146.617
    ],
    [
      "AXT",
      "Akita",
      "Akita Airport",
      "JP",
      39.616,
      140.219
    ],
    [
      "AXU",
      "Axum",
      "Axum Airport",
      "ET",
      14.147,
      38.773
    ],
    [
      "AYJ",
      "Faizabad",
      "Maharshi Valmiki International Airport",
      "IN",
      26.748,
      82.164
    ],
    [
      "AYP",
      "Ayacucho",
      "Air Force Colonel Alfredo Mendivil Duarte Airport",
      "PE",
      -13.155,
      -74.204
    ],
    [
      "AYQ",
      "Yulara",
      "Ayers Rock Connellan Airport",
      "AU",
      -25.186,
      130.977
    ],
    [
      "AYT",
      "Antalya",
      "Antalya International Airport",
      "TR",
      36.899,
      30.801
    ],
    [
      "AZA",
      "Mesa",
      "Mesa Gateway Airport",
      "US",
      33.308,
      -111.655
    ],
    [
      "AZD",
      "Yazd",
      "Shahid Sadooghi Airport",
      "IR",
      31.905,
      54.277
    ],
    [
      "AZN",
      "Andijan",
      "Andijan International Airport",
      "UZ",
      40.728,
      72.294
    ],
    [
      "AZO",
      "Kalamazoo",
      "Kalamazoo/Battle Creek International Airport",
      "US",
      42.232,
      -85.55
    ],
    [
      "AZR",
      "Adrar",
      "Touat-Cheikh Sidi Mohamed Belkebir Airport",
      "DZ",
      27.838,
      -0.186
    ],
    [
      "AZS",
      "Samana",
      "Samaná El Catey International Airport",
      "DO",
      19.269,
      -69.737
    ],
    [
      "BAH",
      "Manama",
      "Bahrain International Airport",
      "BH",
      26.267,
      50.638
    ],
    [
      "BAL",
      "Batman",
      "Batman Airport",
      "TR",
      37.929,
      41.117
    ],
    [
      "BAQ",
      "Barranquilla",
      "Ernesto Cortissoz International Airport",
      "CO",
      10.89,
      -74.781
    ],
    [
      "BAR",
      "Qionghai (Basuo)",
      "Qionghai Bo'ao Airport",
      "CN",
      19.141,
      110.453
    ],
    [
      "BAV",
      "Baotou",
      "Baotou Donghe International Airport",
      "CN",
      40.56,
      109.997
    ],
    [
      "BAX",
      "Barnaul",
      "Barnaul Gherman Titov International Airport",
      "RU",
      53.361,
      83.54
    ],
    [
      "BAY",
      "Tăuții-Măgherăuș",
      "Maramureș International Airport",
      "RO",
      47.658,
      23.464
    ],
    [
      "BBA",
      "Balmaceda",
      "Balmaceda Airport",
      "CL",
      -45.916,
      -71.689
    ],
    [
      "BBI",
      "Bhubaneswar",
      "Biju Patnaik International Airport",
      "IN",
      20.251,
      85.815
    ],
    [
      "BBK",
      "Kasane",
      "Kasane International Airport",
      "BW",
      -17.832,
      25.166
    ],
    [
      "BBM",
      "Battambang",
      "Battambang Airport",
      "KH",
      13.096,
      103.224
    ],
    [
      "BBN",
      "Bario",
      "Bario Airport",
      "MY",
      3.735,
      115.479
    ],
    [
      "BBO",
      "Berbera",
      "Berbera Airport",
      "SO",
      10.385,
      44.937
    ],
    [
      "BBQ",
      "Codrington",
      "Burton-Nibbs International Airport",
      "AG",
      17.621,
      -61.798
    ],
    [
      "BBU",
      "Bucharest",
      "Bucharest Băneasa Aurel Vlaicu International Airport",
      "RO",
      44.503,
      26.103
    ],
    [
      "BCA",
      "Baracoa",
      "Gustavo Rizo Airport",
      "CU",
      20.365,
      -74.506
    ],
    [
      "BCD",
      "Bacolod City",
      "Bacolod-Silay International Airport",
      "PH",
      10.776,
      123.019
    ],
    [
      "BCH",
      "Baucau",
      "Baucau Airport",
      "TL",
      -8.486,
      126.4
    ],
    [
      "BCI",
      "Barcaldine",
      "Barcaldine Airport",
      "AU",
      -23.566,
      145.302
    ],
    [
      "BCM",
      "Bacău",
      "Bacău George Enescu International  Airport",
      "RO",
      46.522,
      26.91
    ],
    [
      "BCN",
      "Barcelona",
      "Josep Tarradellas Barcelona-El Prat Airport",
      "ES",
      41.297,
      2.078
    ],
    [
      "BCO",
      "Jinka",
      "Jinka Airport",
      "ET",
      5.75,
      36.56
    ],
    [
      "BCU",
      "Bauchi",
      "Sir Abubakar Tafawa Balewa Bauchi State International Airport",
      "NG",
      10.483,
      9.744
    ],
    [
      "BDA",
      "Hamilton",
      "L.F. Wade International Airport",
      "BM",
      32.364,
      -64.678
    ],
    [
      "BDB",
      "Bundaberg",
      "Bundaberg Airport",
      "AU",
      -24.905,
      152.323
    ],
    [
      "BDH",
      "Bandar Lengeh",
      "Bandar Lengeh International Airport",
      "IR",
      26.532,
      54.825
    ],
    [
      "BDJ",
      "Banjarbaru",
      "Syamsudin Noor International Airport",
      "ID",
      -3.44,
      114.761
    ],
    [
      "BDL",
      "Hartford",
      "Bradley International Airport",
      "US",
      41.939,
      -72.688
    ],
    [
      "BDO",
      "Bandung",
      "Husein Sastranegara International Airport",
      "ID",
      -6.901,
      107.576
    ],
    [
      "BDQ",
      "Vadodara",
      "Vadodara International Airport",
      "IN",
      22.336,
      73.226
    ],
    [
      "BDS",
      "Brindisi",
      "Brindisi Airport",
      "IT",
      40.658,
      17.947
    ],
    [
      "BDT",
      "Gbadolite",
      "Gbadolite Airport",
      "CD",
      4.253,
      20.975
    ],
    [
      "BDU",
      "Målselv",
      "Bardufoss Airport",
      "NO",
      69.056,
      18.54
    ],
    [
      "BEB",
      "Balivanich, Eilean Siar",
      "Benbecula Airport",
      "GB",
      57.481,
      -7.363
    ],
    [
      "BED",
      "Bedford",
      "Laurence G Hanscom Field",
      "US",
      42.47,
      -71.289
    ],
    [
      "BEF",
      "Bluefields",
      "Bluefields Airport",
      "NI",
      11.991,
      -83.774
    ],
    [
      "BEG",
      "Belgrade",
      "Belgrade Nikola Tesla Airport",
      "RS",
      44.818,
      20.309
    ],
    [
      "BEJ",
      "Tanjung Redeb - Borneo Island",
      "Kalimarau Airport",
      "ID",
      2.148,
      117.431
    ],
    [
      "BEK",
      "Bareilly",
      "Bareilly Air Force Station",
      "IN",
      28.422,
      79.451
    ],
    [
      "BEL",
      "Belém",
      "Val de Cans/Júlio Cezar Ribeiro International Airport",
      "BR",
      -1.379,
      -48.476
    ],
    [
      "BEM",
      "Oulad Yaich",
      "Beni Mellal Airport",
      "MA",
      32.402,
      -6.316
    ],
    [
      "BEN",
      "Benina",
      "Benina International Airport",
      "LY",
      32.097,
      20.27
    ],
    [
      "BER",
      "Berlin",
      "Berlin Brandenburg Airport",
      "DE",
      52.362,
      13.502
    ],
    [
      "BES",
      "Brest",
      "Brest Bretagne airport",
      "FR",
      48.448,
      -4.419
    ],
    [
      "BET",
      "Bethel",
      "Bethel Airport",
      "US",
      60.78,
      -161.838
    ],
    [
      "BEU",
      "Bedourie",
      "Bedourie Airport",
      "AU",
      -24.346,
      139.46
    ],
    [
      "BEW",
      "Beira",
      "Beira International Airport",
      "MZ",
      -19.796,
      34.908
    ],
    [
      "BEY",
      "Beirut",
      "Beirut Rafic Hariri International Airport",
      "LB",
      33.82,
      35.487
    ],
    [
      "BFD",
      "Bradford",
      "Bradford Regional Airport",
      "US",
      41.803,
      -78.64
    ],
    [
      "BFF",
      "Scottsbluff",
      "Western Neb. Rgnl/William B. Heilig Airport",
      "US",
      41.874,
      -103.596
    ],
    [
      "BFI",
      "Seattle",
      "King County International Airport - Boeing Field",
      "US",
      47.527,
      -122.3
    ],
    [
      "BFJ",
      "Bijie",
      "Bijie Feixiong Airport",
      "CN",
      27.267,
      105.472
    ],
    [
      "BFL",
      "Bakersfield",
      "Meadows Field",
      "US",
      35.434,
      -119.057
    ],
    [
      "BFN",
      "Bloemfontein",
      "Bram Fischer International Airport",
      "ZA",
      -29.093,
      26.302
    ],
    [
      "BFS",
      "Belfast",
      "Belfast International Airport",
      "GB",
      54.658,
      -6.216
    ],
    [
      "BFV",
      "Buriram",
      "Buri Ram Airport",
      "TH",
      15.229,
      103.253
    ],
    [
      "BFY",
      "Bengbu",
      "Bengbu Tenghu Airport",
      "CN",
      33.166,
      117.058
    ],
    [
      "BGA",
      "Bucaramanga",
      "Palonegro Airport",
      "CO",
      7.127,
      -73.185
    ],
    [
      "BGC",
      "Bragança",
      "Bragança Airport",
      "PT",
      41.858,
      -6.707
    ],
    [
      "BGF",
      "Bangui",
      "Bangui M'Poko International Airport",
      "CF",
      4.398,
      18.519
    ],
    [
      "BGG",
      "Bingöl",
      "Bingöl Airport",
      "TR",
      38.86,
      40.594
    ],
    [
      "BGI",
      "Bridgetown",
      "Grantley Adams International Airport",
      "BB",
      13.075,
      -59.491
    ],
    [
      "BGM",
      "Binghamton",
      "Greater Binghamton/Edwin A Link field",
      "US",
      42.209,
      -75.98
    ],
    [
      "BGO",
      "Bergen",
      "Bergen Airport, Flesland",
      "NO",
      60.293,
      5.218
    ],
    [
      "BGR",
      "Bangor",
      "Bangor International Airport",
      "US",
      44.806,
      -68.827
    ],
    [
      "BGW",
      "Baghdad",
      "Baghdad International Airport / New Al Muthana Air Base",
      "IQ",
      33.263,
      44.235
    ],
    [
      "BGY",
      "Orio al Serio (BG)",
      "Il Caravaggio International Airport",
      "IT",
      45.669,
      9.709
    ],
    [
      "BHB",
      "Bar Harbor",
      "Hancock County-Bar Harbor Airport",
      "US",
      44.45,
      -68.362
    ],
    [
      "BHD",
      "Belfast",
      "George Best Belfast City Airport",
      "GB",
      54.618,
      -5.872
    ],
    [
      "BHE",
      "Blenheim",
      "Woodbourne Airport",
      "NZ",
      -41.518,
      173.87
    ],
    [
      "BHH",
      "Bisha",
      "Bisha Airport",
      "SA",
      19.984,
      42.621
    ],
    [
      "BHI",
      "Bahía Blanca",
      "Comandante Espora Airport",
      "AR",
      -38.725,
      -62.169
    ],
    [
      "BHJ",
      "Bhuj",
      "Bhuj Airport",
      "IN",
      23.288,
      69.67
    ],
    [
      "BHK",
      "Bukhara",
      "Bukhara International Airport",
      "UZ",
      39.775,
      64.482
    ],
    [
      "BHM",
      "Birmingham",
      "Birmingham-Shuttlesworth International Airport",
      "US",
      33.563,
      -86.751
    ],
    [
      "BHO",
      "Bhopal",
      "Raja Bhoj International Airport",
      "IN",
      23.288,
      77.337
    ],
    [
      "BHQ",
      "Broken Hill",
      "Broken Hill Airport",
      "AU",
      -32.001,
      141.472
    ],
    [
      "BHS",
      "Bathurst",
      "Bathurst Airport",
      "AU",
      -33.407,
      149.651
    ],
    [
      "BHU",
      "Bhavnagar",
      "Bhavnagar Airport",
      "IN",
      21.752,
      72.185
    ],
    [
      "BHV",
      "Bahawalpur",
      "Bahawalpur Airport",
      "PK",
      29.348,
      71.718
    ],
    [
      "BHX",
      "Birmingham, West Midlands",
      "Birmingham Airport",
      "GB",
      52.454,
      -1.748
    ],
    [
      "BHY",
      "Beihai",
      "Beihai Fucheng Airport",
      "CN",
      21.539,
      109.294
    ],
    [
      "BIA",
      "Bastia",
      "Bastia-Poretta International airport",
      "FR",
      42.553,
      9.484
    ],
    [
      "BIH",
      "Bishop",
      "Eastern Sierra Regional Airport",
      "US",
      37.373,
      -118.364
    ],
    [
      "BIK",
      "Biak",
      "Frans Kaisiepo Airport",
      "ID",
      -1.19,
      136.108
    ],
    [
      "BIL",
      "Billings",
      "Billings Logan International Airport",
      "US",
      45.809,
      -108.541
    ],
    [
      "BIM",
      "South Bimini",
      "South Bimini Airport",
      "BS",
      25.7,
      -79.265
    ],
    [
      "BIO",
      "Bilbao",
      "Bilbao Airport",
      "ES",
      43.301,
      -2.911
    ],
    [
      "BIQ",
      "Biarritz",
      "Biarritz Pays Basque airport",
      "FR",
      43.468,
      -1.523
    ],
    [
      "BIR",
      "Biratnagar",
      "Biratnagar Airport",
      "NP",
      26.482,
      87.264
    ],
    [
      "BIS",
      "Bismarck",
      "Bismarck Municipal Airport",
      "US",
      46.773,
      -100.747
    ],
    [
      "BJA",
      "Béjaïa",
      "Soummam–Abane Ramdane Airport",
      "DZ",
      36.713,
      5.07
    ],
    [
      "BJB",
      "Bojnord",
      "Bojnord Airport",
      "IR",
      37.493,
      57.308
    ],
    [
      "BJF",
      "Båtsfjord",
      "Båtsfjord Airport",
      "NO",
      70.6,
      29.693
    ],
    [
      "BJL",
      "Banjul (Yundum)",
      "Banjul International Airport",
      "GM",
      13.338,
      -16.652
    ],
    [
      "BJM",
      "Bujumbura",
      "Bujumbura Melchior Ndadaye International Airport",
      "BI",
      -3.324,
      29.319
    ],
    [
      "BJR",
      "Bahir Dar",
      "Bahir Dar Airport",
      "ET",
      11.608,
      37.322
    ],
    [
      "BJV",
      "Bodrum",
      "Milas Bodrum International Airport",
      "TR",
      37.249,
      27.664
    ],
    [
      "BJX",
      "Silao",
      "Guanajuato International Airport",
      "MX",
      20.993,
      -101.48
    ],
    [
      "BJZ",
      "Badajoz",
      "Badajoz Airport",
      "ES",
      38.891,
      -6.821
    ],
    [
      "BKG",
      "Branson",
      "Branson Airport",
      "US",
      36.532,
      -93.201
    ],
    [
      "BKI",
      "Kota Kinabalu",
      "Kota Kinabalu International Airport",
      "MY",
      5.933,
      116.049
    ],
    [
      "BKK",
      "Bangkok",
      "Suvarnabhumi Airport",
      "TH",
      13.681,
      100.747
    ],
    [
      "BKN",
      "Balkanabat",
      "Balkanabat International Airport",
      "TM",
      39.681,
      54.206
    ],
    [
      "BKO",
      "Bamako",
      "Modibo Keita International Airport",
      "ML",
      12.534,
      -7.95
    ],
    [
      "BKQ",
      "Blackall",
      "Blackall Airport",
      "AU",
      -24.432,
      145.43
    ],
    [
      "BKS",
      "Bengkulu",
      "Fatmawati Soekarno Airport",
      "ID",
      -3.864,
      102.339
    ],
    [
      "BKW",
      "Beaver",
      "Raleigh County Memorial Airport",
      "US",
      37.787,
      -81.124
    ],
    [
      "BLA",
      "Barcelona",
      "General José Antonio Anzoategui International Airport",
      "VE",
      10.111,
      -64.692
    ],
    [
      "BLB",
      "Panamá City",
      "Panamá Pacífico International Airport",
      "PA",
      8.915,
      -79.6
    ],
    [
      "BLD",
      "Boulder City",
      "Boulder City Municipal Airport",
      "US",
      35.947,
      -114.859
    ],
    [
      "BLE",
      "Borlange",
      "Dala Airport",
      "SE",
      60.422,
      15.515
    ],
    [
      "BLI",
      "Bellingham",
      "Bellingham International Airport",
      "US",
      48.793,
      -122.538
    ],
    [
      "BLJ",
      "Batna",
      "Batna Mostefa Ben Boulaid Airport",
      "DZ",
      35.752,
      6.309
    ],
    [
      "BLL",
      "Billund",
      "Billund Airport",
      "DK",
      55.74,
      9.157
    ],
    [
      "BLQ",
      "Bologna",
      "Bologna Guglielmo Marconi Airport",
      "IT",
      44.535,
      11.289
    ],
    [
      "BLR",
      "Bengaluru",
      "Kempegowda International Airport Bengaluru",
      "IN",
      13.198,
      77.706
    ],
    [
      "BLV",
      "Belleville",
      "Scott AFB/Midamerica Airport",
      "US",
      38.545,
      -89.835
    ],
    [
      "BLZ",
      "Blantyre",
      "Chileka International Airport",
      "MW",
      -15.677,
      34.972
    ],
    [
      "BMA",
      "Stockholm",
      "Stockholm-Bromma Airport",
      "SE",
      59.354,
      17.942
    ],
    [
      "BME",
      "Broome",
      "Broome International Airport",
      "AU",
      -17.949,
      122.228
    ],
    [
      "BMI",
      "Bloomington/Normal",
      "Central Illinois Regional Airport at Bloomington-Normal",
      "US",
      40.477,
      -88.916
    ],
    [
      "BMU",
      "Bima",
      "Sultan Muhammad Salahuddin Airport",
      "ID",
      -8.537,
      118.685
    ],
    [
      "BMV",
      "Buon Ma Thuot",
      "Buon Ma Thuot Airport",
      "VN",
      12.668,
      108.12
    ],
    [
      "BMW",
      "Bordj Badji Mokhtar",
      "Bordj Badji Mokhtar Airport",
      "DZ",
      21.378,
      0.927
    ],
    [
      "BNA",
      "Nashville",
      "Nashville International Airport",
      "US",
      36.124,
      -86.678
    ],
    [
      "BND",
      "Bandar Abbas",
      "Bandar Abbas International Airport",
      "IR",
      27.218,
      56.378
    ],
    [
      "BNE",
      "Brisbane",
      "Brisbane International Airport",
      "AU",
      -27.384,
      153.117
    ],
    [
      "BNI",
      "Benin",
      "Benin Airport",
      "NG",
      6.317,
      5.6
    ],
    [
      "BNK",
      "Ballina",
      "Ballina Byron Gateway Airport",
      "AU",
      -28.833,
      153.561
    ],
    [
      "BNN",
      "Brønnøy",
      "Brønnøysund Airport, Brønnøy",
      "NO",
      65.461,
      12.217
    ],
    [
      "BNS",
      "Barinas",
      "Barinas Airport",
      "VE",
      8.615,
      -70.214
    ],
    [
      "BNX",
      "Mahovljani",
      "Banja Luka International Airport",
      "BA",
      44.941,
      17.298
    ],
    [
      "BOB",
      "Motu Mute",
      "Bora Bora Airport",
      "PF",
      -16.444,
      -151.751
    ],
    [
      "BOC",
      "Isla Colón",
      'Bocas del Toro "Isla Colón" International Airport',
      "PA",
      9.341,
      -82.251
    ],
    [
      "BOD",
      "Bordeaux",
      "Bordeaux–Mérignac Airport",
      "FR",
      44.829,
      -0.715
    ],
    [
      "BOG",
      "Bogota",
      "El Dorado International Airport",
      "CO",
      4.702,
      -74.147
    ],
    [
      "BOH",
      "Bournemouth",
      "Bournemouth Airport",
      "GB",
      50.78,
      -1.84
    ],
    [
      "BOI",
      "Boise",
      "Boise Air Terminal/Gowen Field",
      "US",
      43.564,
      -116.223
    ],
    [
      "BOJ",
      "Burgas",
      "Burgas Airport",
      "BG",
      42.57,
      27.515
    ],
    [
      "BOM",
      "Mumbai",
      "Chhatrapati Shivaji Maharaj International Airport",
      "IN",
      19.089,
      72.868
    ],
    [
      "BON",
      "Kralendijk",
      "Flamingo International Airport",
      "BQ",
      12.131,
      -68.269
    ],
    [
      "BOO",
      "Bodø",
      "Bodø Airport",
      "NO",
      67.269,
      14.365
    ],
    [
      "BOR",
      "Ton Phueng",
      "Bokeo International Airport",
      "LA",
      20.324,
      100.165
    ],
    [
      "BOS",
      "Boston",
      "Boston Logan International Airport",
      "US",
      42.362,
      -71.008
    ],
    [
      "BOY",
      "Bobo Dioulasso",
      "Bobo Dioulasso Airport",
      "BF",
      11.16,
      -4.331
    ],
    [
      "BPE",
      "Qinhuangdao (Changli)",
      "Qinhuangdao Beidaihe Airport",
      "CN",
      39.666,
      119.061
    ],
    [
      "BPL",
      "Bole",
      "Bole Alashankou Airport",
      "CN",
      44.895,
      82.3
    ],
    [
      "BPN",
      "Balikpapan",
      "Sultan Aji Muhammad Sulaiman Sepinggan International Airport",
      "ID",
      -1.268,
      116.895
    ],
    [
      "BPS",
      "Porto Seguro",
      "Porto Seguro International Airport",
      "BR",
      -16.438,
      -39.081
    ],
    [
      "BPT",
      "Beaumont/Port Arthur",
      "Jack Brooks Regional Airport",
      "US",
      29.951,
      -94.021
    ],
    [
      "BPX",
      "Bangda",
      "Qamdo Bangda Airport",
      "CN",
      30.554,
      97.108
    ],
    [
      "BPY",
      "Besalampy",
      "Besalampy Airport",
      "MG",
      -16.745,
      44.482
    ],
    [
      "BQK",
      "Brunswick",
      "Brunswick Golden Isles Airport",
      "US",
      31.259,
      -81.466
    ],
    [
      "BQL",
      "Boulia Airport",
      "Boulia Airport",
      "AU",
      -22.913,
      139.9
    ],
    [
      "BQN",
      "Aguadilla",
      "Rafael Hernández International Airport",
      "PR",
      18.495,
      -67.129
    ],
    [
      "BQS",
      "Blagoveschensk",
      "Ignatyevo Airport",
      "RU",
      50.427,
      127.416
    ],
    [
      "BQT",
      "Brest",
      "Brest International Airport",
      "BY",
      52.108,
      23.897
    ],
    [
      "BQU",
      "Bequia",
      "J F Mitchell Airport",
      "VC",
      12.988,
      -61.262
    ],
    [
      "BRC",
      "San Carlos de Bariloche",
      "Teniente Luis Candelaria International Airport",
      "AR",
      -41.151,
      -71.158
    ],
    [
      "BRD",
      "Brainerd",
      "Brainerd Lakes Regional Airport",
      "US",
      46.403,
      -94.13
    ],
    [
      "BRE",
      "Bremen",
      "Bremen Airport",
      "DE",
      53.047,
      8.789
    ],
    [
      "BRI",
      "Bari",
      "Bari Karol Wojtyła International Airport",
      "IT",
      41.139,
      16.761
    ],
    [
      "BRK",
      "Bourke Airport",
      "Bourke Airport",
      "AU",
      -30.039,
      145.952
    ],
    [
      "BRL",
      "Burlington",
      "Southeast Iowa Regional Airport",
      "US",
      40.783,
      -91.126
    ],
    [
      "BRM",
      "Barquisimeto",
      "Jacinto Lara International Airport",
      "VE",
      10.043,
      -69.359
    ],
    [
      "BRN",
      "Bern",
      "Bern Airport",
      "CH",
      46.913,
      7.499
    ],
    [
      "BRO",
      "Brownsville",
      "Brownsville South Padre Island International Airport",
      "US",
      25.907,
      -97.425
    ],
    [
      "BRQ",
      "Brno",
      "Brno-Tuřany Airport",
      "CZ",
      49.151,
      16.694
    ],
    [
      "BRR",
      "Eoligarry, Eilean Siar",
      "Barra Airport",
      "GB",
      57.023,
      -7.443
    ],
    [
      "BRS",
      "Bristol",
      "Bristol Airport",
      "GB",
      51.382,
      -2.716
    ],
    [
      "BRU",
      "Zaventem",
      "Brussels Airport",
      "BE",
      50.901,
      4.484
    ],
    [
      "BRW",
      "Utqiaġvik",
      "Wiley Post Will Rogers Memorial Airport",
      "US",
      71.285,
      -156.766
    ],
    [
      "BRX",
      "Barahona",
      "Maria Montez International Airport",
      "DO",
      18.251,
      -71.12
    ],
    [
      "BSA",
      "Bosaso",
      "Bender Qassim International Airport",
      "SO",
      11.275,
      49.139
    ],
    [
      "BSB",
      "Brasília",
      "Presidente Juscelino Kubitschek International Airport",
      "BR",
      -15.869,
      -47.921
    ],
    [
      "BSC",
      "Bahía Solano",
      "José Celestino Mutis Airport",
      "CO",
      6.203,
      -77.395
    ],
    [
      "BSD",
      "Baoshan (Longyang)",
      "Baoshan Yunrui Airport",
      "CN",
      25.053,
      99.168
    ],
    [
      "BSG",
      "Bata",
      "Bata International Airport",
      "GQ",
      1.905,
      9.806
    ],
    [
      "BSK",
      "Biskra",
      "Biskra - Mohamed Khider Airport",
      "DZ",
      34.793,
      5.739
    ],
    [
      "BSL",
      "Bâle / Mulhouse",
      "EuroAirport Basel–Mulhouse–Freiburg",
      "FR",
      47.601,
      7.521
    ],
    [
      "BSO",
      "Basco",
      "Basco Airport",
      "PH",
      20.451,
      121.98
    ],
    [
      "BSR",
      "Basra",
      "Basra International Airport",
      "IQ",
      30.549,
      47.662
    ],
    [
      "BSZ",
      "Bishkek",
      "Manas International Airport",
      "KG",
      43.061,
      74.478
    ],
    [
      "BTC",
      "Batticaloa",
      "Batticaloa International Airport",
      "LK",
      7.705,
      81.677
    ],
    [
      "BTH",
      "Batam",
      "Hang Nadim International Airport",
      "ID",
      1.121,
      104.119
    ],
    [
      "BTI",
      "Barter Island",
      "Barter Island Long Range Radar Station Airport",
      "US",
      70.134,
      -143.582
    ],
    [
      "BTJ",
      "Banda Aceh",
      "Sultan Iskandar Muda International Airport",
      "ID",
      5.525,
      95.42
    ],
    [
      "BTK",
      "Bratsk",
      "Bratsk Airport",
      "RU",
      56.37,
      101.702
    ],
    [
      "BTM",
      "Butte",
      "Bert Mooney Airport",
      "US",
      45.955,
      -112.497
    ],
    [
      "BTR",
      "Baton Rouge",
      "Baton Rouge Metropolitan Airport",
      "US",
      30.533,
      -91.15
    ],
    [
      "BTS",
      "Bratislava",
      "M. R. Štefánik Airport",
      "SK",
      48.17,
      17.213
    ],
    [
      "BTU",
      "Bintulu",
      "Bintulu Airport",
      "MY",
      3.124,
      113.02
    ],
    [
      "BTV",
      "Burlington",
      "Patrick Leahy Burlington International Airport",
      "US",
      44.472,
      -73.153
    ],
    [
      "BUA",
      "Buka Island",
      "Buka Airport",
      "PG",
      -5.422,
      154.673
    ],
    [
      "BUD",
      "Budapest",
      "Budapest Liszt Ferenc International Airport",
      "HU",
      47.43,
      19.262
    ],
    [
      "BUF",
      "Buffalo",
      "Buffalo Niagara International Airport",
      "US",
      42.94,
      -78.732
    ],
    [
      "BUN",
      "Buenaventura",
      "Gerardo Tobar López Airport",
      "CO",
      3.82,
      -76.99
    ],
    [
      "BUQ",
      "Bulawayo",
      "Joshua Mqabuko Nkomo International Airport",
      "ZW",
      -20.016,
      28.623
    ],
    [
      "BUR",
      "Burbank",
      "Hollywood Burbank/Bob Hope Airport",
      "US",
      34.203,
      -118.358
    ],
    [
      "BUS",
      "Batumi",
      "Alexander Kartveli Batumi International Airport",
      "GE",
      41.609,
      41.6
    ],
    [
      "BUX",
      "Bunia",
      "Bunia Airport",
      "CD",
      1.566,
      30.221
    ],
    [
      "BUZ",
      "Bushehr",
      "Bushehr Airport",
      "IR",
      28.945,
      50.835
    ],
    [
      "BVA",
      "Beauvais",
      "Beauvais-Tillé airport",
      "FR",
      49.454,
      2.113
    ],
    [
      "BVB",
      "Boa Vista",
      "Atlas Brasil Cantanhede International Airport",
      "BR",
      2.846,
      -60.691
    ],
    [
      "BVC",
      "Rabil",
      "Aristides Pereira International Airport",
      "CV",
      16.136,
      -22.889
    ],
    [
      "BVE",
      "Brive",
      "Brive Souillac airport",
      "FR",
      45.04,
      1.486
    ],
    [
      "BVG",
      "Berlevåg",
      "Berlevåg Airport",
      "NO",
      70.872,
      29.034
    ],
    [
      "BVH",
      "Vilhena",
      "Brigadeiro Camarão Airport",
      "BR",
      -12.694,
      -60.098
    ],
    [
      "BVI",
      "Birdsville Airport",
      "Birdsville Airport",
      "AU",
      -25.897,
      139.348
    ],
    [
      "BVJ",
      "Bovanenkovo",
      "Bovanenkovo Airport",
      "RU",
      70.315,
      68.334
    ],
    [
      "BWA",
      "Siddharthanagar (Bhairahawa)",
      "Gautam Buddha International Airport",
      "NP",
      27.505,
      83.41
    ],
    [
      "BWI",
      "Baltimore",
      "Baltimore/Washington International Thurgood Marshall Airport",
      "US",
      39.175,
      -76.668
    ],
    [
      "BWK",
      "Gornji Humac",
      "Brač Airport",
      "HR",
      43.284,
      16.678
    ],
    [
      "BWN",
      "Bandar Seri Begawan",
      "Brunei International Airport",
      "BN",
      4.944,
      114.928
    ],
    [
      "BWO",
      "Balakovo",
      "Balakovo Airport",
      "RU",
      51.858,
      47.746
    ],
    [
      "BWT",
      "Burnie",
      "Wynyard Airport",
      "AU",
      -40.997,
      145.726
    ],
    [
      "BXH",
      "Balkhash",
      "Balkhash Airport",
      "KZ",
      46.894,
      75.005
    ],
    [
      "BXR",
      "Bam",
      "Bam Airport",
      "IR",
      29.084,
      58.45
    ],
    [
      "BXU",
      "Butuan",
      "Bancasi Airport",
      "PH",
      8.951,
      125.479
    ],
    [
      "BXY",
      "Baikonur",
      "Baikonur Krayniy International Airport",
      "KZ",
      45.622,
      63.211
    ],
    [
      "BYK",
      "Bouaké",
      "Bouaké Airport",
      "CI",
      7.739,
      -5.074
    ],
    [
      "BYM",
      "Bayamo",
      "Carlos Manuel de Cespedes Airport",
      "CU",
      20.396,
      -76.621
    ],
    [
      "BYN",
      "Bayankhongor",
      "Bayankhongor Airport",
      "MN",
      46.163,
      100.704
    ],
    [
      "BZE",
      "Belize City",
      "Philip S. W. Goldson International Airport",
      "BZ",
      17.54,
      -88.304
    ],
    [
      "BZG",
      "Bydgoszcz",
      "Ignacy Jan Paderewski Bydgoszcz Airport",
      "PL",
      53.097,
      17.978
    ],
    [
      "BZI",
      "Balıkesir",
      "Balıkesir Airport",
      "TR",
      39.619,
      27.926
    ],
    [
      "BZL",
      "Barisal",
      "Barisal Airport",
      "BD",
      22.801,
      90.301
    ],
    [
      "BZN",
      "Bozeman",
      "Bozeman Yellowstone International Airport",
      "US",
      45.779,
      -111.154
    ],
    [
      "BZO",
      "Bolzano (BZ)",
      "Bolzano Airport",
      "IT",
      46.459,
      11.326
    ],
    [
      "BZR",
      "Béziers",
      "Béziers Vias airport",
      "FR",
      43.324,
      3.354
    ],
    [
      "BZV",
      "Brazzaville",
      "Maya-Maya International Airport",
      "CG",
      -4.252,
      15.253
    ],
    [
      "BZX",
      "Bazhong",
      "Bazhong Enyang Airport",
      "CN",
      31.738,
      106.645
    ],
    [
      "CAB",
      "Cabinda",
      "Cabinda Airport",
      "AO",
      -5.598,
      12.188
    ],
    [
      "CAC",
      "Cascavel",
      "Coronel Adalberto Mendes da Silva Airport",
      "BR",
      -25,
      -53.501
    ],
    [
      "CAE",
      "Columbia",
      "Columbia Metropolitan Airport",
      "US",
      33.938,
      -81.123
    ],
    [
      "CAG",
      "Cagliari",
      "Cagliari Elmas Airport",
      "IT",
      39.251,
      9.054
    ],
    [
      "CAH",
      "Ca Mau City",
      "Cà Mau Airport",
      "VN",
      9.178,
      105.178
    ],
    [
      "CAI",
      "Cairo",
      "Cairo International Airport",
      "EG",
      30.112,
      31.397
    ],
    [
      "CAJ",
      "Canaima",
      "Canaima Airport",
      "VE",
      6.232,
      -62.855
    ],
    [
      "CAK",
      "Akron",
      "Akron Canton Regional Airport",
      "US",
      40.916,
      -81.442
    ],
    [
      "CAL",
      "Campbeltown",
      "Campbeltown Airport",
      "GB",
      55.437,
      -5.686
    ],
    [
      "CAN",
      "Guangzhou (Huadu)",
      "Guangzhou Baiyun International Airport",
      "CN",
      23.392,
      113.299
    ],
    [
      "CAP",
      "Cap Haitien",
      "Cap Haitien International Airport",
      "HT",
      19.726,
      -72.201
    ],
    [
      "CAT",
      "Cascais",
      "Cascais Airport",
      "PT",
      38.725,
      -9.355
    ],
    [
      "CAW",
      "Campos dos Goytacazes",
      "Bartolomeu Lisandro Airport",
      "BR",
      -21.698,
      -41.302
    ],
    [
      "CAY",
      "Matoury",
      "Cayenne – Félix Eboué Airport",
      "GF",
      4.82,
      -52.361
    ],
    [
      "CAZ",
      "Cobar Airport",
      "Cobar Airport",
      "AU",
      -31.538,
      145.794
    ],
    [
      "CBB",
      "Cochabamba",
      "Jorge Wilsterman International Airport",
      "BO",
      -17.421,
      -66.177
    ],
    [
      "CBH",
      "Béchar",
      "Béchar Boudghene Ben Ali Lotfi Airport",
      "DZ",
      31.646,
      -2.27
    ],
    [
      "CBO",
      "Datu Odin Sinsuat",
      "Cotabato (Awang) Airport",
      "PH",
      7.165,
      124.21
    ],
    [
      "CBQ",
      "Calabar",
      "Margaret Ekpo International Airport",
      "NG",
      4.976,
      8.347
    ],
    [
      "CBR",
      "Canberra",
      "Canberra Airport",
      "AU",
      -35.307,
      149.195
    ],
    [
      "CBT",
      "Catumbela",
      "Catumbela Airport",
      "AO",
      -12.479,
      13.487
    ],
    [
      "CCC",
      "Cayo Coco",
      "Jardines Del Rey Airport",
      "CU",
      22.461,
      -78.328
    ],
    [
      "CCE",
      "New Cairo",
      "Capital International Airport",
      "EG",
      30.065,
      31.84
    ],
    [
      "CCF",
      "Carcassonne",
      "Carcassonne Salvaza Airport",
      "FR",
      43.216,
      2.306
    ],
    [
      "CCJ",
      "Calicut",
      "Calicut International Airport",
      "IN",
      11.136,
      75.955
    ],
    [
      "CCK",
      "West Island",
      "Cocos (Keeling) Islands Airport",
      "CC",
      -12.192,
      96.834
    ],
    [
      "CCP",
      "Concepcion",
      "Carriel Sur International Airport",
      "CL",
      -36.772,
      -73.063
    ],
    [
      "CCR",
      "Concord",
      "Buchanan Field",
      "US",
      37.99,
      -122.057
    ],
    [
      "CCS",
      "Maiquetía",
      "Maiquetía Simón Bolívar International Airport",
      "VE",
      10.602,
      -66.991
    ],
    [
      "CCU",
      "Kolkata",
      "Netaji Subhash Chandra Bose International Airport",
      "IN",
      22.654,
      88.448
    ],
    [
      "CCZ",
      "Chub Cay",
      "Chub Cay Airport",
      "BS",
      25.417,
      -77.881
    ],
    [
      "CDB",
      "Cold Bay",
      "Cold Bay Airport",
      "US",
      55.208,
      -162.725
    ],
    [
      "CDC",
      "Cedar City",
      "Cedar City Regional Airport",
      "US",
      37.701,
      -113.099
    ],
    [
      "CDE",
      "Chengde",
      "Chengde Puning Airport",
      "CN",
      41.123,
      118.074
    ],
    [
      "CDG",
      "Paris (Roissy-en-France, Val-d'Oise)",
      "Charles de Gaulle International Airport",
      "FR",
      49.009,
      2.554
    ],
    [
      "CDP",
      "Kadapa",
      "Kadapa Airport",
      "IN",
      14.513,
      78.769
    ],
    [
      "CDR",
      "Chadron",
      "Chadron Municipal Airport",
      "US",
      42.838,
      -103.095
    ],
    [
      "CDT",
      "Castellón de la Plana",
      "Castellón-Costa Azahar Airport",
      "ES",
      40.214,
      0.073
    ],
    [
      "CDV",
      "Cordova",
      "Merle K (Mudhole) Smith Airport",
      "US",
      60.492,
      -145.478
    ],
    [
      "CEB",
      "Cebu City/Lapu-Lapu City",
      "Mactan Cebu International Airport",
      "PH",
      10.309,
      123.98
    ],
    [
      "CEC",
      "Crescent City",
      "Jack Mc Namara Field Airport",
      "US",
      41.779,
      -124.236
    ],
    [
      "CED",
      "Ceduna Airport",
      "Ceduna Airport",
      "AU",
      -32.131,
      133.71
    ],
    [
      "CEE",
      "Cherepovets",
      "Cherepovets Airport",
      "RU",
      59.274,
      38.016
    ],
    [
      "CEI",
      "Chiang Rai",
      "Mae Fah Luang - Chiang Rai International Airport",
      "TH",
      19.952,
      99.883
    ],
    [
      "CEK",
      "Chelyabinsk",
      "Kurchatov Chelyabinsk International Airport",
      "RU",
      55.303,
      61.505
    ],
    [
      "CEN",
      "Ciudad Obregón",
      "Ciudad Obregón International Airport",
      "MX",
      27.393,
      -109.833
    ],
    [
      "CEZ",
      "Cortez",
      "Cortez Municipal Airport",
      "US",
      37.303,
      -108.628
    ],
    [
      "CFE",
      "Clermont-Ferrand",
      "Clermont-Ferrand Auvergne airport",
      "FR",
      45.787,
      3.169
    ],
    [
      "CFG",
      "Cienfuegos",
      "Jaime Gonzalez Airport",
      "CU",
      22.15,
      -80.414
    ],
    [
      "CFK",
      "Chlef",
      "Chlef Aboubakr Belkaid International Airport",
      "DZ",
      36.217,
      1.341
    ],
    [
      "CFN",
      "Donegal",
      "Donegal Airport",
      "IE",
      55.044,
      -8.341
    ],
    [
      "CFR",
      "Caen",
      "Caen Carpiquet airport",
      "FR",
      49.177,
      -0.455
    ],
    [
      "CFS",
      "Coffs Harbour",
      "Coffs Harbour Airport",
      "AU",
      -30.321,
      153.116
    ],
    [
      "CFU",
      "Kerkyra (Corfu)",
      "Corfu Ioannis Kapodistrias International Airport",
      "GR",
      39.601,
      19.912
    ],
    [
      "CGB",
      "Cuiabá",
      "Várzea Grande–Marechal Rondon International Airport",
      "BR",
      -15.653,
      -56.117
    ],
    [
      "CGD",
      "Changde (Dingcheng)",
      "Changde Taohuayuan Airport",
      "CN",
      28.919,
      111.64
    ],
    [
      "CGH",
      "São Paulo",
      "Congonhas–Deputado Freitas Nobre Airport",
      "BR",
      -23.628,
      -46.655
    ],
    [
      "CGI",
      "Cape Girardeau",
      "Cape Girardeau Regional Airport",
      "US",
      37.225,
      -89.571
    ],
    [
      "CGK",
      "Jakarta",
      "Soekarno-Hatta International Airport",
      "ID",
      -6.126,
      106.656
    ],
    [
      "CGM",
      "Mambajao",
      "Camiguin Airport",
      "PH",
      9.254,
      124.709
    ],
    [
      "CGN",
      "Köln (Cologne)",
      "Cologne Bonn Airport",
      "DE",
      50.866,
      7.143
    ],
    [
      "CGO",
      "Zhengzhou",
      "Zhengzhou Xinzheng International Airport",
      "CN",
      34.526,
      113.849
    ],
    [
      "CGP",
      "Chattogram (Chittagong)",
      "Shah Amanat International Airport",
      "BD",
      22.25,
      91.813
    ],
    [
      "CGQ",
      "Changchun",
      "Changchun Longjia International Airport",
      "CN",
      43.996,
      125.685
    ],
    [
      "CGR",
      "Campo Grande",
      "Campo Grande Airport",
      "BR",
      -20.47,
      -54.674
    ],
    [
      "CGY",
      "Laguindingan",
      "Laguindingan International Airport",
      "PH",
      8.612,
      124.456
    ],
    [
      "CHA",
      "Chattanooga",
      "Chattanooga Metropolitan Airport (Lovell Field)",
      "US",
      35.035,
      -85.204
    ],
    [
      "CHC",
      "Christchurch",
      "Christchurch International Airport",
      "NZ",
      -43.489,
      172.532
    ],
    [
      "CHG",
      "Shuangta, Chaoyang",
      "Chaoyang Airport",
      "CN",
      41.538,
      120.435
    ],
    [
      "CHH",
      "Chachapoyas",
      "Chachapoyas Airport",
      "PE",
      -6.202,
      -77.856
    ],
    [
      "CHM",
      "Chimbote",
      "FAP Lieutenant Jaime Andres de Montreuil Morales Airport",
      "PE",
      -9.15,
      -78.524
    ],
    [
      "CHO",
      "Charlottesville",
      "Charlottesville Albemarle Airport",
      "US",
      38.139,
      -78.453
    ],
    [
      "CHQ",
      "Souda",
      "Chania International Airport",
      "GR",
      35.531,
      24.151
    ],
    [
      "CHS",
      "Charleston",
      "Charleston International Airport",
      "US",
      32.896,
      -80.038
    ],
    [
      "CHT",
      "Te One",
      "Inia William Tuuta Memorial Airport",
      "NZ",
      -43.812,
      -176.465
    ],
    [
      "CHX",
      "Changuinola",
      "Changuinola Captain Manuel Niño International Airport",
      "PA",
      9.459,
      -82.515
    ],
    [
      "CIA",
      "Rome",
      "Ciampino–G. B. Pastine International Airport",
      "IT",
      41.799,
      12.595
    ],
    [
      "CID",
      "Cedar Rapids",
      "The Eastern Iowa Airport",
      "US",
      41.885,
      -91.711
    ],
    [
      "CIF",
      "Chifeng",
      "Chifeng Yulong Airport",
      "CN",
      42.16,
      118.841
    ],
    [
      "CIJ",
      "Cobija",
      "Capitán Aníbal Arab Airport",
      "BO",
      -11.039,
      -68.783
    ],
    [
      "CIT",
      "Shymkent",
      "Shymkent International Airport",
      "KZ",
      42.365,
      69.476
    ],
    [
      "CIU",
      "Kincheloe",
      "Chippewa County International Airport",
      "US",
      46.242,
      -84.462
    ],
    [
      "CIW",
      "Canouan",
      "Canouan Airport",
      "VC",
      12.699,
      -61.342
    ],
    [
      "CIX",
      "Chiclayo",
      "Capitán FAP José A. Quiñones González International Airport",
      "PE",
      -6.789,
      -79.828
    ],
    [
      "CIY",
      "Comiso",
      "Comiso Airport",
      "IT",
      36.996,
      14.609
    ],
    [
      "CJA",
      "Cajamarca",
      "Mayor General FAP Armando Revoredo Iglesias Airport",
      "PE",
      -7.139,
      -78.489
    ],
    [
      "CJB",
      "Coimbatore",
      "Coimbatore International Airport",
      "IN",
      11.03,
      77.043
    ],
    [
      "CJC",
      "Calama",
      "El Loa Airport",
      "CL",
      -22.498,
      -68.904
    ],
    [
      "CJJ",
      "Cheongju",
      "Cheongju International Airport",
      "KR",
      36.716,
      127.5
    ],
    [
      "CJL",
      "Chitral",
      "Chitral Airport",
      "PK",
      35.886,
      71.8
    ],
    [
      "CJM",
      "Chumphon",
      "Chumphon Airport",
      "TH",
      10.711,
      99.362
    ],
    [
      "CJS",
      "Ciudad Juárez",
      "Abraham González International Airport",
      "MX",
      31.637,
      -106.429
    ],
    [
      "CJU",
      "Jeju City",
      "Jeju International Airport",
      "KR",
      33.512,
      126.493
    ],
    [
      "CKB",
      "Bridgeport",
      "North Central West Virginia Airport",
      "US",
      39.297,
      -80.228
    ],
    [
      "CKG",
      "Chongqing",
      "Chongqing Jiangbei International Airport",
      "CN",
      29.712,
      106.652
    ],
    [
      "CKH",
      "Chokurdah",
      "Chokurdakh Airport",
      "RU",
      70.623,
      147.902
    ],
    [
      "CKS",
      "Parauapebas",
      "Carajás Airport",
      "BR",
      -6.118,
      -50.003
    ],
    [
      "CKY",
      "Conakry",
      "Ahmed Sékou Touré International Airport",
      "GN",
      9.577,
      -13.612
    ],
    [
      "CKZ",
      "Çanakkale",
      "Çanakkale Airport",
      "TR",
      40.138,
      26.427
    ],
    [
      "CLD",
      "Carlsbad",
      "McClellan-Palomar Airport",
      "US",
      33.128,
      -117.28
    ],
    [
      "CLE",
      "Cleveland",
      "Cleveland Hopkins International Airport",
      "US",
      41.412,
      -81.85
    ],
    [
      "CLJ",
      "Cluj-Napoca",
      "Avram Iancu Cluj International Airport",
      "RO",
      46.786,
      23.686
    ],
    [
      "CLL",
      "College Station",
      "Easterwood Field",
      "US",
      30.589,
      -96.364
    ],
    [
      "CLO",
      "Cali",
      "Alfonso Bonilla Aragon International Airport",
      "CO",
      3.543,
      -76.382
    ],
    [
      "CLQ",
      "Colima",
      "Licenciado Miguel de la Madrid International Airport",
      "MX",
      19.277,
      -103.577
    ],
    [
      "CLT",
      "Charlotte",
      "Charlotte Douglas International Airport",
      "US",
      35.214,
      -80.943
    ],
    [
      "CLY",
      "Calvi",
      "Calvi Sainte Catherine Airport",
      "FR",
      42.53,
      8.793
    ],
    [
      "CMA",
      "Cunnamulla Airport",
      "Cunnamulla Airport",
      "AU",
      -28.03,
      145.622
    ],
    [
      "CMB",
      "Colombo",
      "Bandaranaike International Colombo Airport",
      "LK",
      7.181,
      79.884
    ],
    [
      "CME",
      "Ciudad del Carmen",
      "Ciudad del Carmen International Airport",
      "MX",
      18.652,
      -91.799
    ],
    [
      "CMF",
      "Chambéry",
      "Chambéry Aix les Bains airport",
      "FR",
      45.638,
      5.88
    ],
    [
      "CMG",
      "Corumbá",
      "Corumbá International Airport",
      "BR",
      -19.012,
      -57.673
    ],
    [
      "CMH",
      "Columbus",
      "John Glenn Columbus International Airport",
      "US",
      39.998,
      -82.892
    ],
    [
      "CMI",
      "Savoy",
      "University of Illinois Willard Airport",
      "US",
      40.04,
      -88.276
    ],
    [
      "CMN",
      "Casablanca",
      "Mohammed V International Airport",
      "MA",
      33.367,
      -7.59
    ],
    [
      "CMU",
      "Kundiawa",
      "Chimbu Airport",
      "PG",
      -6.024,
      144.971
    ],
    [
      "CMW",
      "Camaguey",
      "Ignacio Agramonte International Airport",
      "CU",
      21.42,
      -77.848
    ],
    [
      "CMX",
      "Hancock",
      "Houghton County Memorial Airport",
      "US",
      47.168,
      -88.489
    ],
    [
      "CNB",
      "Coonamble Airport",
      "Coonamble Airport",
      "AU",
      -30.981,
      148.378
    ],
    [
      "CND",
      "Constanța",
      "Mihail Kogălniceanu International Airport",
      "RO",
      44.362,
      28.488
    ],
    [
      "CNF",
      "Belo Horizonte",
      "Tancredo Neves International Airport",
      "BR",
      -19.636,
      -43.967
    ],
    [
      "CNJ",
      "Cloncurry",
      "Cloncurry Airport",
      "AU",
      -20.669,
      140.504
    ],
    [
      "CNM",
      "Carlsbad",
      "Cavern City Air Terminal",
      "US",
      32.338,
      -104.263
    ],
    [
      "CNN",
      "Kannur",
      "Kannur International Airport",
      "IN",
      11.916,
      75.545
    ],
    [
      "CNP",
      "Neerlerit Inaat",
      "Neerlerit Inaat Airport",
      "GL",
      70.743,
      -22.65
    ],
    [
      "CNQ",
      "Corrientes",
      "Corrientes Airport",
      "AR",
      -27.445,
      -58.762
    ],
    [
      "CNS",
      "Cairns",
      "Cairns International Airport",
      "AU",
      -16.879,
      145.749
    ],
    [
      "CNX",
      "Chiang Mai",
      "Chiang Mai International Airport",
      "TH",
      18.767,
      98.963
    ],
    [
      "CNY",
      "Moab",
      "Canyonlands Regional Airport",
      "US",
      38.755,
      -109.755
    ],
    [
      "COD",
      "Cody",
      "Yellowstone Regional Airport",
      "US",
      44.52,
      -109.024
    ],
    [
      "COK",
      "Kochi",
      "Cochin International Airport",
      "IN",
      10.151,
      76.401
    ],
    [
      "COO",
      "Cotonou",
      "Cotonou Cadjehoun International Airport",
      "BJ",
      6.357,
      2.384
    ],
    [
      "COQ",
      "Choibalsan Airport",
      "Choibalsan Airport",
      "MN",
      48.135,
      114.647
    ],
    [
      "COR",
      "Cordoba",
      "Ingeniero Aeronáutico Ambrosio L.V. Taravella International Airport",
      "AR",
      -31.312,
      -64.208
    ],
    [
      "COS",
      "Colorado Springs",
      "Colorado Springs Airport",
      "US",
      38.806,
      -104.701
    ],
    [
      "COU",
      "Columbia",
      "Columbia Regional Airport",
      "US",
      38.818,
      -92.22
    ],
    [
      "COV",
      "Tarsus",
      "Çukurova International Airport",
      "TR",
      36.891,
      35.071
    ],
    [
      "CPC",
      "Chapelco/San Martin de los Andes",
      "Aviador C. Campos Airport",
      "AR",
      -40.075,
      -71.137
    ],
    [
      "CPD",
      "Coober Pedy",
      "Coober Pedy Airport",
      "AU",
      -29.038,
      134.722
    ],
    [
      "CPE",
      "Campeche",
      "Ingeniero Alberto Acuña Ongay International Airport",
      "MX",
      19.816,
      -90.5
    ],
    [
      "CPH",
      "Copenhagen",
      "Copenhagen Kastrup Airport",
      "DK",
      55.618,
      12.656
    ],
    [
      "CPO",
      "Copiapo",
      "Desierto de Atacama Airport",
      "CL",
      -27.261,
      -70.779
    ],
    [
      "CPR",
      "Casper",
      "Casper-Natrona County International Airport",
      "US",
      42.907,
      -106.462
    ],
    [
      "CPT",
      "Cape Town",
      "Cape Town International Airport",
      "ZA",
      -33.974,
      18.604
    ],
    [
      "CPV",
      "Campina Grande",
      "Presidente João Suassuna Airport",
      "BR",
      -7.27,
      -35.896
    ],
    [
      "CPX",
      "Culebra",
      "Benjamin Rivera Noriega Airport",
      "PR",
      18.313,
      -65.304
    ],
    [
      "CQW",
      "Wulong",
      "Chongqing Xiannüshan Airport",
      "CN",
      29.466,
      107.694
    ],
    [
      "CRA",
      "Craiova",
      "Craiova International Airport",
      "RO",
      44.318,
      23.889
    ],
    [
      "CRD",
      "Comodoro Rivadavia",
      "General Enrique Mosconi International Airport",
      "AR",
      -45.787,
      -67.463
    ],
    [
      "CRI",
      "Colonel Hill",
      "Colonel Hill Airport",
      "BS",
      22.746,
      -74.182
    ],
    [
      "CRK",
      "Mabalacat",
      "Clark International Airport / Clark Air Base",
      "PH",
      15.186,
      120.56
    ],
    [
      "CRL",
      "Charleroi",
      "Brussels South Charleroi Airport",
      "BE",
      50.462,
      4.46
    ],
    [
      "CRM",
      "Catarman",
      "Catarman National Airport",
      "PH",
      12.502,
      124.635
    ],
    [
      "CRP",
      "Corpus Christi",
      "Corpus Christi International Airport",
      "US",
      27.77,
      -97.501
    ],
    [
      "CRV",
      "Isola di Capo Rizzuto (KR)",
      "Crotone Sant'Anna Pythagoras Airport",
      "IT",
      38.997,
      17.08
    ],
    [
      "CRW",
      "Charleston",
      "Yeager Airport",
      "US",
      38.373,
      -81.593
    ],
    [
      "CRZ",
      "Türkmenabat",
      "Türkmenabat International Airport",
      "TM",
      38.931,
      63.564
    ],
    [
      "CSG",
      "Columbus",
      "Columbus Airport",
      "US",
      32.516,
      -84.94
    ],
    [
      "CSK",
      "Cap Skirring",
      "Cap Skirring Airport",
      "SN",
      12.395,
      -16.748
    ],
    [
      "CSW",
      "Cabo San Lucas",
      "Cabo San Lucas International Airport",
      "MX",
      22.949,
      -109.939
    ],
    [
      "CSX",
      "Changsha (Changsha)",
      "Changsha Huanghua International Airport",
      "CN",
      28.189,
      113.22
    ],
    [
      "CSY",
      "Cheboksary",
      "Cheboksary Airport",
      "RU",
      56.09,
      47.347
    ],
    [
      "CTA",
      "Catania",
      "Catania-Fontanarossa Airport",
      "IT",
      37.467,
      15.066
    ],
    [
      "CTC",
      "Catamarca",
      "Coronel Felipe Varela International Airport",
      "AR",
      -28.593,
      -65.751
    ],
    [
      "CTD",
      "Chitré",
      "Alonso Valderrama Airport",
      "PA",
      7.988,
      -80.41
    ],
    [
      "CTG",
      "Cartagena",
      "Rafael Nuñez International Airport",
      "CO",
      10.442,
      -75.513
    ],
    [
      "CTL",
      "Charleville",
      "Charleville Airport",
      "AU",
      -26.413,
      146.262
    ],
    [
      "CTM",
      "Chetumal",
      "Chetumal International Airport",
      "MX",
      18.505,
      -88.328
    ],
    [
      "CTN",
      "Cooktown Airport",
      "Cooktown Airport",
      "AU",
      -15.444,
      145.183
    ],
    [
      "CTS",
      "Sapporo",
      "New Chitose Airport",
      "JP",
      42.775,
      141.69
    ],
    [
      "CTU",
      "Chengdu (Shuangliu)",
      "Chengdu Shuangliu International Airport",
      "CN",
      30.558,
      103.946
    ],
    [
      "CUC",
      "Cúcuta",
      "Camilo Daza International Airport",
      "CO",
      7.928,
      -72.511
    ],
    [
      "CUE",
      "Cuenca",
      "Mariscal Lamar Airport",
      "EC",
      -2.889,
      -78.984
    ],
    [
      "CUF",
      "Levaldigi (CN)",
      "Cuneo International Airport",
      "IT",
      44.547,
      7.623
    ],
    [
      "CUK",
      "Caye Caulker",
      "Caye Caulker Airport",
      "BZ",
      17.735,
      -88.033
    ],
    [
      "CUL",
      "Culiacán",
      "Bachigualato Federal International Airport",
      "MX",
      24.765,
      -107.475
    ],
    [
      "CUM",
      "Cumaná",
      "Antonio José de Sucre Airport",
      "VE",
      10.45,
      -64.13
    ],
    [
      "CUN",
      "Cancún",
      "Cancún International Airport",
      "MX",
      21.041,
      -86.873
    ],
    [
      "CUP",
      "Carúpano",
      "General Francisco Bermúdez Airport",
      "VE",
      10.66,
      -63.262
    ],
    [
      "CUQ",
      "Coen",
      "Coen Airport",
      "AU",
      -13.761,
      143.113
    ],
    [
      "CUR",
      "Willemstad",
      "Hato International Airport",
      "CW",
      12.189,
      -68.96
    ],
    [
      "CUU",
      "Chihuahua",
      "General Roberto Fierro Villalobos International Airport",
      "MX",
      28.703,
      -105.964
    ],
    [
      "CUZ",
      "Cusco",
      "Alejandro Velasco Astete International Airport",
      "PE",
      -13.536,
      -71.939
    ],
    [
      "CVG",
      "Cincinnati / Covington",
      "Cincinnati Northern Kentucky International Airport",
      "US",
      39.049,
      -84.668
    ],
    [
      "CVM",
      "Ciudad Victoria",
      "General Pedro Jose Mendez International Airport",
      "MX",
      23.703,
      -98.956
    ],
    [
      "CVN",
      "Clovis",
      "Clovis Municipal Airport",
      "US",
      34.427,
      -103.079
    ],
    [
      "CVQ",
      "Carnarvon",
      "Carnarvon Airport",
      "AU",
      -24.884,
      113.666
    ],
    [
      "CWA",
      "Mosinee",
      "Central Wisconsin Airport",
      "US",
      44.777,
      -89.67
    ],
    [
      "CWB",
      "Curitiba",
      "Curitiba-Afonso Pena International Airport",
      "BR",
      -25.529,
      -49.176
    ],
    [
      "CWJ",
      "Lincang (Cangyuan)",
      "Cangyuan Washan Airport",
      "CN",
      23.276,
      99.373
    ],
    [
      "CWL",
      "Cardiff",
      "Cardiff International Airport",
      "GB",
      51.397,
      -3.343
    ],
    [
      "CXB",
      "Cox's Bazar",
      "Cox's Bazar Airport",
      "BD",
      21.458,
      91.963
    ],
    [
      "CXI",
      "Kiritimati",
      "Cassidy International Airport",
      "KI",
      1.986,
      -157.35
    ],
    [
      "CXJ",
      "Caxias do Sul",
      "Hugo Cantergiani Regional Airport",
      "BR",
      -29.197,
      -51.188
    ],
    [
      "CXP",
      "Cilacap",
      "Tunggul Wulung Airport",
      "ID",
      -7.645,
      109.034
    ],
    [
      "CXR",
      "Nha Trang/nha Trang aiurportCam Ranh",
      "Cam Ranh International Airport / Cam Ranh Air Base",
      "VN",
      11.998,
      109.219
    ],
    [
      "CYA",
      "Les Cayes",
      "Antoine-Simon International Airport",
      "HT",
      18.271,
      -73.788
    ],
    [
      "CYB",
      "West End",
      "Charles Kirkconnell International Airport",
      "KY",
      19.687,
      -79.883
    ],
    [
      "CYC",
      "Caye Chapel",
      "Caye Chapel Airport",
      "BZ",
      17.684,
      -88.045
    ],
    [
      "CYI",
      "Shuishang",
      "Chiayi Airport",
      "TW",
      23.463,
      120.391
    ],
    [
      "CYO",
      "Cayo Largo del Sur",
      "Vilo Acuña International Airport",
      "CU",
      21.617,
      -81.546
    ],
    [
      "CYP",
      "Calbayog City",
      "Calbayog Airport",
      "PH",
      12.073,
      124.545
    ],
    [
      "CYS",
      "Cheyenne",
      "Cheyenne Regional Jerry Olson Field",
      "US",
      41.156,
      -104.812
    ],
    [
      "CYX",
      "Cherskiy",
      "Cherskiy Airport",
      "RU",
      68.741,
      161.338
    ],
    [
      "CYZ",
      "Cauayan City",
      "Cauayan Airport",
      "PH",
      16.93,
      121.753
    ],
    [
      "CZE",
      "Coro",
      "José Leonardo Chirinos Airport",
      "VE",
      11.415,
      -69.681
    ],
    [
      "CZH",
      "Corozal",
      "Corozal Airport",
      "BZ",
      18.382,
      -88.412
    ],
    [
      "CZL",
      "Constantine",
      "Mohamed Boudiaf International Airport",
      "DZ",
      36.276,
      6.62
    ],
    [
      "CZM",
      "Cozumel",
      "Cozumel International Airport",
      "MX",
      20.515,
      -86.929
    ],
    [
      "CZS",
      "Cruzeiro Do Sul",
      "Cruzeiro do Sul Airport",
      "BR",
      -7.6,
      -72.77
    ],
    [
      "CZU",
      "Corozal",
      "Las Brujas Airport",
      "CO",
      9.333,
      -75.286
    ],
    [
      "CZX",
      "Changzhou",
      "Changzhou Benniu International Airport",
      "CN",
      31.92,
      119.775
    ],
    [
      "DAB",
      "Daytona Beach",
      "Daytona Beach International Airport",
      "US",
      29.183,
      -81.059
    ],
    [
      "DAC",
      "Dhaka",
      "Hazrat Shahjalal International Airport",
      "BD",
      23.843,
      90.398
    ],
    [
      "DAD",
      "Da Nang",
      "Da Nang International Airport",
      "VN",
      16.044,
      108.199
    ],
    [
      "DAL",
      "Dallas",
      "Dallas Love Field",
      "US",
      32.845,
      -96.848
    ],
    [
      "DAM",
      "Damascus",
      "Damascus International Airport",
      "SY",
      33.411,
      36.516
    ],
    [
      "DAR",
      "Dar es Salaam",
      "Julius Nyerere International Airport",
      "TZ",
      -6.873,
      39.207
    ],
    [
      "DAT",
      "Datong",
      "Datong Yungang International Airport",
      "CN",
      40.061,
      113.481
    ],
    [
      "DAU",
      "Daru",
      "Daru Airport",
      "PG",
      -9.087,
      143.208
    ],
    [
      "DAV",
      "David",
      "Enrique Malek International Airport",
      "PA",
      8.389,
      -82.436
    ],
    [
      "DAY",
      "Dayton",
      "James M. Cox Dayton International Airport",
      "US",
      39.902,
      -84.219
    ],
    [
      "DBB",
      "El Alamein",
      "El Alamein International Airport",
      "EG",
      30.924,
      28.462
    ],
    [
      "DBC",
      "Baicheng",
      "Baicheng Chang'an Airport",
      "CN",
      45.505,
      123.02
    ],
    [
      "DBO",
      "Dubbo",
      "Dubbo City Regional Airport",
      "AU",
      -32.217,
      148.575
    ],
    [
      "DBQ",
      "Dubuque",
      "Dubuque Regional Airport",
      "US",
      42.402,
      -90.71
    ],
    [
      "DBR",
      "Darbhanga",
      "Darbhanga Airport",
      "IN",
      26.193,
      85.917
    ],
    [
      "DBV",
      "Dubrovnik",
      "Dubrovnik Ruđer Bošković Airport",
      "HR",
      42.562,
      18.266
    ],
    [
      "DCA",
      "Washington",
      "Ronald Reagan Washington National Airport",
      "US",
      38.852,
      -77.038
    ],
    [
      "DCF",
      "Canefield",
      "Canefield Airport",
      "DM",
      15.337,
      -61.392
    ],
    [
      "DCM",
      "Castres",
      "Castres Mazamet Airport",
      "FR",
      43.556,
      2.289
    ],
    [
      "DCY",
      "Garzê (Daocheng)",
      "Daocheng Yading Airport",
      "CN",
      29.316,
      100.06
    ],
    [
      "DDC",
      "Dodge City",
      "Dodge City Regional Airport",
      "US",
      37.763,
      -99.966
    ],
    [
      "DDG",
      "Dandong (Zhenxing)",
      "Dandong Langtou International Airport",
      "CN",
      40.025,
      124.287
    ],
    [
      "DDR",
      "Xigazê (Dingri)",
      "Shigatse Tingri Airport",
      "CN",
      28.605,
      86.798
    ],
    [
      "DEA",
      "Dera Ghazi Khan",
      "Dera Ghazi Khan Airport",
      "PK",
      29.961,
      70.486
    ],
    [
      "DEB",
      "Debrecen",
      "Debrecen International Airport",
      "HU",
      47.489,
      21.616
    ],
    [
      "DEC",
      "Decatur",
      "Decatur Airport",
      "US",
      39.835,
      -88.866
    ],
    [
      "DED",
      "Dehradun (Jauligrant)",
      "Dehradun Jolly Grant Airport",
      "IN",
      30.189,
      78.177
    ],
    [
      "DEF",
      "Dezful",
      "Dezful Airport",
      "IR",
      32.434,
      48.398
    ],
    [
      "DEL",
      "New Delhi",
      "Indira Gandhi International Airport",
      "IN",
      28.556,
      77.095
    ],
    [
      "DEN",
      "Denver",
      "Denver International Airport",
      "US",
      39.86,
      -104.674
    ],
    [
      "DFW",
      "Dallas-Fort Worth",
      "Dallas Fort Worth International Airport",
      "US",
      32.897,
      -97.038
    ],
    [
      "DGA",
      "Dangriga",
      "Dangriga Airport",
      "BZ",
      16.983,
      -88.231
    ],
    [
      "DGO",
      "Durango",
      "General Guadalupe Victoria International Airport",
      "MX",
      24.125,
      -104.528
    ],
    [
      "DGT",
      "Dumaguete City",
      "Sibulan Airport",
      "PH",
      9.334,
      123.302
    ],
    [
      "DHM",
      "Kangra",
      "Kangra Airport",
      "IN",
      32.165,
      76.263
    ],
    [
      "DHN",
      "Dothan",
      "Dothan Regional Airport",
      "US",
      31.321,
      -85.45
    ],
    [
      "DHX",
      "Kediri",
      "Dhoho International Airport",
      "ID",
      -7.75,
      111.947
    ],
    [
      "DIB",
      "Dibrugarh",
      "Dibrugarh Airport",
      "IN",
      27.484,
      95.017
    ],
    [
      "DIE",
      "Antisiranana",
      "Arrachart Airport",
      "MG",
      -12.349,
      49.292
    ],
    [
      "DIG",
      "Diqing (Shangri-La)",
      "Diqing Shangri-La Airport",
      "CN",
      27.794,
      99.677
    ],
    [
      "DIK",
      "Dickinson",
      "Dickinson Theodore Roosevelt Regional Airport",
      "US",
      46.798,
      -102.802
    ],
    [
      "DIL",
      "Dili",
      "Presidente Nicolau Lobato International Airport",
      "TL",
      -8.547,
      125.525
    ],
    [
      "DIN",
      "Dien Bien Phu",
      "Dien Bien Phu Airport",
      "VN",
      21.397,
      103.008
    ],
    [
      "DIR",
      "Dire Dawa",
      "Aba Tenna Dejazmach Yilma International Airport",
      "ET",
      9.624,
      41.855
    ],
    [
      "DIY",
      "Diyarbakır",
      "Diyarbakır Airport",
      "TR",
      37.894,
      40.201
    ],
    [
      "DJE",
      "Mellita",
      "Djerba Zarzis International Airport",
      "TN",
      33.875,
      10.777
    ],
    [
      "DJG",
      "Djanet",
      "Tiska Djanet Airport",
      "DZ",
      24.285,
      9.464
    ],
    [
      "DJJ",
      "Sentani",
      "Dortheys Hiyo Eluay International Airport",
      "ID",
      -2.58,
      140.52
    ],
    [
      "DJT",
      "West Palm Beach",
      "President Donald J. Trump International Airport",
      "US",
      26.683,
      -80.096
    ],
    [
      "DKA",
      "Katsina",
      "Umaru Musa Yar'adua Airport",
      "NG",
      13.008,
      7.66
    ],
    [
      "DLA",
      "Douala",
      "Douala International Airport",
      "CM",
      4.006,
      9.719
    ],
    [
      "DLC",
      "Dalian (Ganjingzi)",
      "Dalian Zhoushuizi International Airport",
      "CN",
      38.966,
      121.538
    ],
    [
      "DLE",
      "Dole",
      "Dole Tavaux Airport",
      "FR",
      47.039,
      5.428
    ],
    [
      "DLG",
      "Dillingham",
      "Dillingham Airport",
      "US",
      59.045,
      -158.505
    ],
    [
      "DLH",
      "Duluth",
      "Duluth International Airport",
      "US",
      46.842,
      -92.199
    ],
    [
      "DLI",
      "Da Lat",
      "Lien Khuong Airport",
      "VN",
      11.751,
      108.367
    ],
    [
      "DLM",
      "Dalaman",
      "Dalaman International Airport",
      "TR",
      36.713,
      28.793
    ],
    [
      "DLU",
      "Dali (Xiaguan)",
      "Dali Fengyi Airport",
      "CN",
      25.649,
      100.319
    ],
    [
      "DLZ",
      "Dalanzadgad",
      "Dalanzadgad Airport",
      "MN",
      43.609,
      104.368
    ],
    [
      "DMB",
      "Taraz",
      "Taraz International Airport",
      "KZ",
      42.854,
      71.304
    ],
    [
      "DME",
      "Moscow",
      "Domodedovo International Airport",
      "RU",
      55.409,
      37.906
    ],
    [
      "DMK",
      "Bangkok",
      "Don Mueang International Airport",
      "TH",
      13.913,
      100.607
    ],
    [
      "DMM",
      "Ad Dammam",
      "King Fahd International Airport",
      "SA",
      26.469,
      49.798
    ],
    [
      "DMU",
      "Dimapur",
      "Dimapur Airport",
      "IN",
      25.884,
      93.771
    ],
    [
      "DND",
      "Dundee",
      "Dundee Airport",
      "GB",
      56.452,
      -3.026
    ],
    [
      "DNH",
      "Dunhuang",
      "Dunhuang Mogao International Airport",
      "CN",
      40.162,
      94.813
    ],
    [
      "DNZ",
      "Denizli",
      "Çardak Airport",
      "TR",
      37.786,
      29.701
    ],
    [
      "DOD",
      "Dodoma",
      "Dodoma Airport",
      "TZ",
      -6.171,
      35.756
    ],
    [
      "DOG",
      "Dongola",
      "Dongola Airport",
      "SD",
      19.154,
      30.43
    ],
    [
      "DOH",
      "Doha",
      "Hamad International Airport",
      "QA",
      25.273,
      51.608
    ],
    [
      "DOL",
      "Deauville",
      "Deauville Normandie airport",
      "FR",
      49.365,
      0.154
    ],
    [
      "DOM",
      "Marigot",
      "Douglas-Charles Airport",
      "DM",
      15.547,
      -61.301
    ],
    [
      "DOV",
      "Dover",
      "Dover Civil Air Terminal/Dover Air Force Base",
      "US",
      39.13,
      -75.466
    ],
    [
      "DOY",
      "Dongying (Kenli)",
      "Dongying Shengli Airport",
      "CN",
      37.501,
      118.79
    ],
    [
      "DPL",
      "Dipolog",
      "Dipolog Airport",
      "PH",
      8.602,
      123.342
    ],
    [
      "DPO",
      "Devonport",
      "Devonport Airport",
      "AU",
      -41.17,
      146.43
    ],
    [
      "DPS",
      "Kuta, Badung",
      "Denpasar I Gusti Ngurah Rai International Airport",
      "ID",
      -8.748,
      115.167
    ],
    [
      "DQM",
      "Duqm",
      "Duqm International Airport",
      "OM",
      19.502,
      57.634
    ],
    [
      "DRG",
      "Deering",
      "Deering Airport",
      "US",
      66.069,
      -162.767
    ],
    [
      "DRO",
      "Durango",
      "Durango La Plata County Airport",
      "US",
      37.152,
      -107.754
    ],
    [
      "DRP",
      "Legazpi",
      "Bicol International Airport",
      "PH",
      13.112,
      123.677
    ],
    [
      "DRS",
      "Dresden",
      "Dresden Airport",
      "DE",
      51.134,
      13.768
    ],
    [
      "DRW",
      "Darwin",
      "Darwin International Airport / RAAF Darwin",
      "AU",
      -12.415,
      130.882
    ],
    [
      "DSI",
      "Destin",
      "Destin Executive Airport",
      "US",
      30.4,
      -86.471
    ],
    [
      "DSM",
      "Des Moines",
      "Des Moines International Airport",
      "US",
      41.534,
      -93.657
    ],
    [
      "DSN",
      "Ordos",
      "Ordos Ejin Horo International Airport",
      "CN",
      39.494,
      109.86
    ],
    [
      "DSO",
      "Sŏndŏng-ni",
      "Sondok Airport",
      "KP",
      39.745,
      127.474
    ],
    [
      "DSS",
      "Dakar",
      "Blaise Diagne International Airport",
      "SN",
      14.671,
      -17.073
    ],
    [
      "DSY",
      "Ta Noun",
      "Dara Sakor International Airport",
      "KH",
      10.914,
      103.227
    ],
    [
      "DTM",
      "Dortmund",
      "Dortmund Airport",
      "DE",
      51.518,
      7.612
    ],
    [
      "DTU",
      "Heihe",
      "Wudalianchi Dedu Airport",
      "CN",
      48.441,
      126.128
    ],
    [
      "DTW",
      "Detroit",
      "Detroit Metropolitan Wayne County Airport",
      "US",
      42.214,
      -83.354
    ],
    [
      "DUB",
      "Dublin",
      "Dublin Airport",
      "IE",
      53.429,
      -6.262
    ],
    [
      "DUD",
      "Dunedin",
      "Dunedin International Airport",
      "NZ",
      -45.929,
      170.198
    ],
    [
      "DUE",
      "Chitato",
      "Dundo Airport",
      "AO",
      -7.401,
      20.819
    ],
    [
      "DUJ",
      "Dubois",
      "DuBois Regional Airport",
      "US",
      41.178,
      -78.899
    ],
    [
      "DUM",
      "Dumai",
      "Pinang Kampai Airport",
      "ID",
      1.609,
      101.433
    ],
    [
      "DUR",
      "Durban",
      "King Shaka International Airport",
      "ZA",
      -29.613,
      31.118
    ],
    [
      "DUS",
      "Düsseldorf",
      "Düsseldorf Airport",
      "DE",
      51.29,
      6.767
    ],
    [
      "DUT",
      "Unalaska",
      "Tom Madsen (Dutch Harbor) Airport",
      "US",
      53.899,
      -166.545
    ],
    [
      "DVL",
      "Devils Lake",
      "Devils Lake Regional Airport",
      "US",
      48.115,
      -98.909
    ],
    [
      "DVO",
      "Davao",
      "Francisco Bangoy International Airport",
      "PH",
      7.126,
      125.646
    ],
    [
      "DWC",
      "Dubai(Jebel Ali)",
      "Al Maktoum International Airport",
      "AE",
      24.896,
      55.162
    ],
    [
      "DWD",
      "Dawadmi",
      "Dawadmi Domestic Airport",
      "SA",
      24.45,
      44.121
    ],
    [
      "DXB",
      "Dubai",
      "Dubai International Airport",
      "AE",
      25.25,
      55.371
    ],
    [
      "DXN",
      "Gautam Buddha Nagar",
      "Noida International Airport",
      "IN",
      28.18,
      77.612
    ],
    [
      "DYG",
      "Zhangjiajie (Yongding)",
      "Zhangjiajie Hehua International Airport",
      "CN",
      29.105,
      110.443
    ],
    [
      "DYR",
      "Anadyr",
      "Ugolny Yuri Ryktheu Airport",
      "RU",
      64.735,
      177.741
    ],
    [
      "DYU",
      "Dushanbe",
      "Dushanbe International Airport",
      "TJ",
      38.544,
      68.823
    ],
    [
      "DZA",
      "Dzaoudzi",
      "Dzaoudzi Pamandzi International Airport",
      "YT",
      -12.809,
      45.282
    ],
    [
      "DZH",
      "Dazhou (Dachuan)",
      "Dazhou Jinya Airport",
      "CN",
      31.049,
      107.436
    ],
    [
      "DZN",
      "Zhezkazgan",
      "Zhezkazgan National Airport",
      "KZ",
      47.709,
      67.738
    ],
    [
      "EAM",
      "Najran",
      "Najran Domestic Airport",
      "SA",
      17.611,
      44.419
    ],
    [
      "EAR",
      "Kearney",
      "Kearney Regional Airport",
      "US",
      40.727,
      -99.007
    ],
    [
      "EAS",
      "Hondarribia",
      "San Sebastián Airport",
      "ES",
      43.356,
      -1.791
    ],
    [
      "EAT",
      "Wenatchee",
      "Pangborn Memorial Airport",
      "US",
      47.399,
      -120.207
    ],
    [
      "EAU",
      "Eau Claire",
      "Chippewa Valley Regional Airport",
      "US",
      44.866,
      -91.484
    ],
    [
      "EAX",
      "Kwatta",
      "Eduard Alexander Gummels Airport",
      "SR",
      5.864,
      -55.19
    ],
    [
      "EBA",
      "Campo nell'Elba (LI)",
      "Marina di Campo Airport",
      "IT",
      42.761,
      10.24
    ],
    [
      "EBB",
      "Entebbe",
      "Entebbe International Airport",
      "UG",
      0.042,
      32.444
    ],
    [
      "EBD",
      "El-Obeid",
      "El-Obeid Airport",
      "SD",
      13.153,
      30.233
    ],
    [
      "EBJ",
      "Esbjerg",
      "Esbjerg Airport",
      "DK",
      55.526,
      8.553
    ],
    [
      "EBL",
      "Arbil",
      "Erbil International Airport",
      "IQ",
      36.236,
      43.947
    ],
    [
      "ECN",
      "Tymbou (Kirklar)",
      "Ercan International Airport",
      "CY",
      35.153,
      33.507
    ],
    [
      "ECP",
      "Panama City Beach",
      "Northwest Florida Beaches International Airport",
      "US",
      30.357,
      -85.795
    ],
    [
      "EDI",
      "Ingliston, Edinburgh",
      "Edinburgh Airport",
      "GB",
      55.95,
      -3.372
    ],
    [
      "EDL",
      "Eldoret",
      "Eldoret International Airport",
      "KE",
      0.404,
      35.239
    ],
    [
      "EDO",
      "Edremit",
      "Balıkesir Koca Seyit Airport",
      "TR",
      39.553,
      27.01
    ],
    [
      "EFL",
      "Kefallinia Island",
      'Kefalonia International Airport "Anna Pollatou"',
      "GR",
      38.12,
      20.5
    ],
    [
      "EGC",
      "Bergerac",
      "Bergerac Dordogne-Périgord airport",
      "FR",
      44.825,
      0.519
    ],
    [
      "EGE",
      "Eagle",
      "Eagle County Regional Airport",
      "US",
      39.643,
      -106.918
    ],
    [
      "EGS",
      "Egilsstaðir",
      "Egilsstaðir Airport",
      "IS",
      65.283,
      -14.401
    ],
    [
      "EGX",
      "Egegik",
      "Egegik Airport",
      "US",
      58.184,
      -157.375
    ],
    [
      "EHU",
      "Ezhou",
      "Ezhou Huahu International Airport",
      "CN",
      30.341,
      115.039
    ],
    [
      "EIE",
      "Yeniseysk",
      "Yeniseysk Airport",
      "RU",
      58.474,
      92.113
    ],
    [
      "EIN",
      "Eindhoven",
      "Eindhoven Airport",
      "NL",
      51.45,
      5.375
    ],
    [
      "EIS",
      "Beef Island",
      "Terrance B. Lettsome International Airport",
      "VG",
      18.445,
      -64.542
    ],
    [
      "EJA",
      "Barrancabermeja",
      "Yariguíes Airport",
      "CO",
      7.024,
      -73.807
    ],
    [
      "EJH",
      "Al Wajh",
      "Al Wajh Domestic Airport",
      "SA",
      26.199,
      36.476
    ],
    [
      "EKO",
      "Elko",
      "Elko Regional Airport",
      "US",
      40.825,
      -115.792
    ],
    [
      "ELC",
      "Elcho Island",
      "Elcho Island Airport",
      "AU",
      -12.019,
      135.571
    ],
    [
      "ELD",
      "El Dorado",
      "South Arkansas Regional Airport at Goodwin Field",
      "US",
      33.221,
      -92.813
    ],
    [
      "ELF",
      "El Fasher",
      "El Fasher Airport",
      "SD",
      13.615,
      25.325
    ],
    [
      "ELG",
      "El Menia",
      "El Golea Airport",
      "DZ",
      30.581,
      2.862
    ],
    [
      "ELH",
      "North Eleuthera",
      "North Eleuthera Airport",
      "BS",
      25.476,
      -76.681
    ],
    [
      "ELM",
      "Elmira/Corning",
      "Elmira Corning Regional Airport",
      "US",
      42.16,
      -76.892
    ],
    [
      "ELP",
      "El Paso",
      "El Paso International Airport",
      "US",
      31.81,
      -106.376
    ],
    [
      "ELQ",
      "Qassim",
      "Prince Naif bin Abdulaziz International Airport",
      "SA",
      26.303,
      43.774
    ],
    [
      "ELS",
      "East London",
      "King Phalo Airport",
      "ZA",
      -33.036,
      27.826
    ],
    [
      "ELU",
      "Guemar",
      "Guemar Airport - مطار قمار بالوادي",
      "DZ",
      33.511,
      6.777
    ],
    [
      "EMA",
      "Nottingham, Leicestershire",
      "East Midlands Airport",
      "GB",
      52.831,
      -1.328
    ],
    [
      "EMD",
      "Emerald",
      "Emerald Airport",
      "AU",
      -23.567,
      148.179
    ],
    [
      "EMK",
      "Emmonak",
      "Emmonak Airport",
      "US",
      62.786,
      -164.491
    ],
    [
      "ENA",
      "Kenai",
      "Kenai Municipal Airport",
      "US",
      60.571,
      -151.245
    ],
    [
      "ENF",
      "Enontekio",
      "Enontekio Airport",
      "FI",
      68.363,
      23.424
    ],
    [
      "ENH",
      "Enshi (Enshi)",
      "Enshi Xujiaping Airport",
      "CN",
      30.32,
      109.485
    ],
    [
      "ENO",
      "Encarnación",
      "Teniente Ramon A. Ayub Gonzalez International Airport",
      "PY",
      -27.228,
      -55.838
    ],
    [
      "ENU",
      "Enegu",
      "Akanu Ibiam International Airport",
      "NG",
      6.474,
      7.56
    ],
    [
      "ENY",
      "Yan'an (Baota)",
      "Yan'an Nanniwan Airport",
      "CN",
      36.479,
      109.464
    ],
    [
      "EOH",
      "Medellín",
      "Enrique Olaya Herrera Airport",
      "CO",
      6.22,
      -75.591
    ],
    [
      "EOI",
      "Eday",
      "Eday Airport",
      "GB",
      59.191,
      -2.772
    ],
    [
      "EPR",
      "Esperance",
      "Esperance Airport",
      "AU",
      -33.684,
      121.823
    ],
    [
      "EPU",
      "Pärnu",
      "Pärnu Airport",
      "EE",
      58.419,
      24.473
    ],
    [
      "EQS",
      "Esquel",
      "Esquel Brigadier Antonio Parodi International Airport",
      "AR",
      -42.908,
      -71.14
    ],
    [
      "ERC",
      "Erzincan",
      "Erzincan Airport",
      "TR",
      39.71,
      39.527
    ],
    [
      "ERF",
      "Erfurt",
      "Erfurt-Weimar Airport",
      "DE",
      50.978,
      10.961
    ],
    [
      "ERH",
      "Errachidia",
      "Moulay Ali Cherif Airport",
      "MA",
      31.948,
      -4.398
    ],
    [
      "ERI",
      "Erie",
      "Erie International Tom Ridge Field",
      "US",
      42.083,
      -80.174
    ],
    [
      "ERL",
      "Erenhot",
      "Erenhot Saiwusu International Airport",
      "CN",
      43.424,
      112.091
    ],
    [
      "ERS",
      "Windhoek",
      "Eros Airport",
      "NA",
      -22.605,
      17.079
    ],
    [
      "ERZ",
      "Erzurum",
      "Erzurum International Airport",
      "TR",
      39.957,
      41.17
    ],
    [
      "ESB",
      "Ankara",
      "Esenboğa International Airport",
      "TR",
      40.128,
      32.995
    ],
    [
      "ESC",
      "Escanaba",
      "Delta County Airport",
      "US",
      45.723,
      -87.089
    ],
    [
      "ESD",
      "Eastsound",
      "Orcas Island Airport",
      "US",
      48.708,
      -122.91
    ],
    [
      "ESL",
      "Elista",
      "Elista Airport",
      "RU",
      46.374,
      44.331
    ],
    [
      "ESM",
      "Tachina",
      "Carlos Concha Torres International Airport",
      "EC",
      0.979,
      -79.627
    ],
    [
      "ESR",
      "El Salvador",
      "Ricardo García Posada Airport",
      "CL",
      -26.311,
      -69.765
    ],
    [
      "ESU",
      "Essaouira",
      "Essaouira-Mogador Airport",
      "MA",
      31.397,
      -9.682
    ],
    [
      "ETM",
      "Eilat",
      "Ramon International Airport",
      "IL",
      29.727,
      35.014
    ],
    [
      "ETR",
      "Santa Rosa",
      "Santa Rosa - Artillery Colonel Victor Larrea International Airport",
      "EC",
      -3.442,
      -79.997
    ],
    [
      "ETZ",
      "Goin",
      "Metz-Nancy-Lorraine Airport",
      "FR",
      48.982,
      6.251
    ],
    [
      "EUG",
      "Eugene",
      "Eugene Airport",
      "US",
      44.125,
      -123.212
    ],
    [
      "EUN",
      "El Aaiún",
      "Laayoune Hassan I International Airport",
      "EH",
      27.142,
      -13.225
    ],
    [
      "EUX",
      "Oranjestad",
      "F. D. Roosevelt Airport",
      "BQ",
      17.497,
      -62.979
    ],
    [
      "EVE",
      "Evenes",
      "Harstad/Narvik Airport",
      "NO",
      68.491,
      16.678
    ],
    [
      "EVN",
      "Yerevan",
      "Zvartnots International Airport",
      "AM",
      40.149,
      44.398
    ],
    [
      "EVV",
      "Evansville",
      "Evansville Regional Airport",
      "US",
      38.037,
      -87.532
    ],
    [
      "EWB",
      "New Bedford",
      "New Bedford Regional Airport",
      "US",
      41.676,
      -70.957
    ],
    [
      "EWN",
      "New Bern",
      "Coastal Carolina Regional Airport",
      "US",
      35.073,
      -77.043
    ],
    [
      "EWR",
      "Newark",
      "Newark Liberty International Airport",
      "US",
      40.689,
      -74.171
    ],
    [
      "EXT",
      "Exeter, Devon",
      "Exeter International Airport",
      "GB",
      50.734,
      -3.414
    ],
    [
      "EYK",
      "Beloyarskiy Airport",
      "Beloyarskiy Airport",
      "RU",
      63.687,
      66.699
    ],
    [
      "EYP",
      "Yopal",
      "El Alcaravan - Yopal Airport",
      "CO",
      5.319,
      -72.384
    ],
    [
      "EYW",
      "Key West",
      "Key West International Airport",
      "US",
      24.556,
      -81.76
    ],
    [
      "EZE",
      "Buenos Aires (Ezeiza)",
      "Ezeiza International Airport - Ministro Pistarini",
      "AR",
      -34.822,
      -58.536
    ],
    [
      "EZS",
      "Elazığ",
      "Elazığ Airport",
      "TR",
      38.598,
      39.283
    ],
    [
      "FAE",
      "Vágar",
      "Vágar Airport",
      "FO",
      62.063,
      -7.276
    ],
    [
      "FAI",
      "Fairbanks",
      "Fairbanks International Airport",
      "US",
      64.815,
      -147.856
    ],
    [
      "FAO",
      "Faro",
      "Faro - Gago Coutinho International Airport",
      "PT",
      37.016,
      -7.971
    ],
    [
      "FAR",
      "Fargo",
      "Hector International Airport",
      "US",
      46.921,
      -96.816
    ],
    [
      "FAT",
      "Fresno",
      "Fresno Yosemite International Airport",
      "US",
      36.776,
      -119.718
    ],
    [
      "FAV",
      "Fakarava Airport",
      "Fakarava Airport",
      "PF",
      -16.055,
      -145.658
    ],
    [
      "FAY",
      "Fayetteville",
      "Fayetteville Regional Airport - Grannis Field",
      "US",
      34.991,
      -78.88
    ],
    [
      "FBM",
      "Lubumbashi",
      "Lubumbashi International Airport",
      "CD",
      -11.591,
      27.531
    ],
    [
      "FCA",
      "Kalispell",
      "Glacier Park International Airport",
      "US",
      48.311,
      -114.256
    ],
    [
      "FCN",
      "Wurster Nordseeküste",
      "Sea-Airport Cuxhaven/Nordholz / Nordholz Naval Airbase",
      "DE",
      53.768,
      8.659
    ],
    [
      "FCO",
      "Rome",
      "Rome–Fiumicino Leonardo da Vinci International Airport",
      "IT",
      41.805,
      12.252
    ],
    [
      "FDF",
      "Fort-de-France",
      "Martinique Aimé Césaire International Airport",
      "MQ",
      14.591,
      -61.003
    ],
    [
      "FDH",
      "Friedrichshafen",
      "Bodensee Airport Friedrichshafen",
      "DE",
      47.671,
      9.511
    ],
    [
      "FDU",
      "Bandundu",
      "Bandundu Airport",
      "CD",
      -3.311,
      17.382
    ],
    [
      "FEG",
      "Fergana",
      "Fergana International Airport",
      "UZ",
      40.359,
      71.745
    ],
    [
      "FEN",
      "Fernando de Noronha",
      "Fernando de Noronha Airport",
      "BR",
      -3.855,
      -32.423
    ],
    [
      "FEZ",
      "Saïss",
      "Fes Saïss International Airport",
      "MA",
      33.927,
      -4.978
    ],
    [
      "FGU",
      "Fangatau",
      "Fangatau Airport",
      "PF",
      -15.82,
      -140.888
    ],
    [
      "FIH",
      "Kinshasa",
      "Ndjili International Airport",
      "CD",
      -4.386,
      15.445
    ],
    [
      "FIZ",
      "Fitzroy Crossing Airport",
      "Fitzroy Crossing Airport",
      "AU",
      -18.184,
      125.56
    ],
    [
      "FJR",
      "Fujairah",
      "Fujairah International Airport",
      "AE",
      25.108,
      56.328
    ],
    [
      "FKB",
      "Rheinmünster",
      "Karlsruhe Baden-Baden Airport",
      "DE",
      48.779,
      8.081
    ],
    [
      "FKI",
      "Kisangani",
      "Bangoka International Airport",
      "CD",
      0.482,
      25.338
    ],
    [
      "FKQ",
      "Fakfak",
      "Fakfak Airport",
      "ID",
      -2.921,
      132.267
    ],
    [
      "FKS",
      "Sukagawa",
      "Fukushima Airport",
      "JP",
      37.227,
      140.431
    ],
    [
      "FLA",
      "Florencia",
      "Gustavo Artunduaga Paredes Airport",
      "CO",
      1.589,
      -75.564
    ],
    [
      "FLG",
      "Flagstaff",
      "Flagstaff Pulliam Airport",
      "US",
      35.14,
      -111.67
    ],
    [
      "FLL",
      "Fort Lauderdale",
      "Fort Lauderdale Hollywood International Airport",
      "US",
      26.073,
      -80.153
    ],
    [
      "FLN",
      "Florianópolis",
      "Hercílio Luz International Airport",
      "BR",
      -27.67,
      -48.553
    ],
    [
      "FLO",
      "Florence",
      "Florence Regional Airport",
      "US",
      34.185,
      -79.724
    ],
    [
      "FLR",
      "Firenze (FI)",
      "Florence Airport, Peretola",
      "IT",
      43.809,
      11.203
    ],
    [
      "FLW",
      "Santa Cruz das Flores",
      "Flores Airport",
      "PT",
      39.455,
      -31.131
    ],
    [
      "FLZ",
      "Sibolga (Pinangsori)",
      "Dr. Ferdinand Lumban Tobing Airport",
      "ID",
      1.557,
      98.887
    ],
    [
      "FMA",
      "Formosa",
      "Formosa National Airport",
      "AR",
      -26.213,
      -58.228
    ],
    [
      "FMI",
      "Kalemie",
      "Kalemie Airport",
      "CD",
      -5.876,
      29.25
    ],
    [
      "FMM",
      "Memmingen",
      "Memmingen Allgau Airport",
      "DE",
      47.988,
      10.238
    ],
    [
      "FMO",
      "Greven",
      "Münster Osnabrück Airport",
      "DE",
      52.134,
      7.688
    ],
    [
      "FNA",
      "Freetown (Lungi-Town)",
      "Lungi International Airport",
      "SL",
      8.616,
      -13.195
    ],
    [
      "FNC",
      "Funchal",
      "Cristiano Ronaldo International Airport",
      "PT",
      32.698,
      -16.775
    ],
    [
      "FNI",
      "Nîmes/Garons",
      "Nîmes-Arles-Camargue Airport",
      "FR",
      43.757,
      4.416
    ],
    [
      "FNJ",
      "Pyongyang",
      "Pyongyang Sunan International Airport",
      "KP",
      39.224,
      125.67
    ],
    [
      "FNT",
      "Flint",
      "Bishop International Airport",
      "US",
      42.969,
      -83.743
    ],
    [
      "FOC",
      "Fuzhou (Changle)",
      "Fuzhou Changle International Airport",
      "CN",
      25.929,
      119.673
    ],
    [
      "FOD",
      "Fort Dodge",
      "Fort Dodge Regional Airport",
      "US",
      42.553,
      -94.191
    ],
    [
      "FOG",
      "Foggia (FG)",
      "Foggia Gino Lisa Airport",
      "IT",
      41.434,
      15.535
    ],
    [
      "FON",
      "La Fortuna",
      "La Fortuna Arenal Airport",
      "CR",
      10.469,
      -84.579
    ],
    [
      "FOR",
      "Fortaleza",
      "Pinto Martins International Airport",
      "BR",
      -3.776,
      -38.533
    ],
    [
      "FPO",
      "Freeport",
      "Grand Bahama International Airport",
      "BS",
      26.558,
      -78.696
    ],
    [
      "FRA",
      "Frankfurt am Main",
      "Frankfurt Main Airport",
      "DE",
      50.027,
      8.558
    ],
    [
      "FRD",
      "Friday Harbor",
      "Friday Harbor Airport",
      "US",
      48.524,
      -123.025
    ],
    [
      "FRL",
      "Forlì (FC)",
      "Forlì-Luigi Ridolfi International Airport",
      "IT",
      44.195,
      12.07
    ],
    [
      "FRO",
      "Florø",
      "Florø Airport",
      "NO",
      61.584,
      5.025
    ],
    [
      "FRS",
      "San Benito",
      "Mundo Maya International Airport",
      "GT",
      16.914,
      -89.866
    ],
    [
      "FRW",
      "Francistown",
      "Phillip Gaonwe Matante International Airport",
      "BW",
      -21.159,
      27.469
    ],
    [
      "FSC",
      "Figari",
      "Figari Sud-Corse Airport",
      "FR",
      41.502,
      9.097
    ],
    [
      "FSD",
      "Sioux Falls",
      "Sioux Falls Regional Airport",
      "US",
      43.585,
      -96.741
    ],
    [
      "FSM",
      "Fort Smith",
      "Fort Smith Regional Airport",
      "US",
      35.337,
      -94.367
    ],
    [
      "FSP",
      "Saint-Pierre",
      "Saint-Pierre Pointe-Blanche Airport",
      "PM",
      46.763,
      -56.175
    ],
    [
      "FSZ",
      "Makinohara / Shimada",
      "Mount Fuji Shizuoka Airport",
      "JP",
      34.795,
      138.191
    ],
    [
      "FTE",
      "El Calafate",
      "El Calafate - Commander Armando Tola International Airport",
      "AR",
      -50.28,
      -72.053
    ],
    [
      "FTU",
      "Tôlanaro",
      "Tôlanaro Airport",
      "MG",
      -25.038,
      46.956
    ],
    [
      "FTW",
      "Fort Worth",
      "Fort Worth Meacham International Airport",
      "US",
      32.82,
      -97.361
    ],
    [
      "FUE",
      "El Matorral",
      "Fuerteventura Airport",
      "ES",
      28.453,
      -13.864
    ],
    [
      "FUG",
      "Yingzhou, Fuyang",
      "Fuyang Xiguan Airport",
      "CN",
      32.882,
      115.734
    ],
    [
      "FUJ",
      "Goto",
      "Fukue Airport",
      "JP",
      32.666,
      128.833
    ],
    [
      "FUK",
      "Fukuoka",
      "Fukuoka Airport",
      "JP",
      33.586,
      130.451
    ],
    [
      "FUN",
      "Funafuti",
      "Funafuti International Airport",
      "TV",
      -8.524,
      179.197
    ],
    [
      "FUO",
      "Foshan (Nanhai)",
      "Foshan Shadi Airport",
      "CN",
      23.082,
      113.071
    ],
    [
      "FWA",
      "Fort Wayne",
      "Fort Wayne International Airport",
      "US",
      40.979,
      -85.194
    ],
    [
      "FYJ",
      "Fuyuan",
      "Fuyuan Dongji Airport",
      "CN",
      48.197,
      134.363
    ],
    [
      "FYN",
      "Fuyun",
      "Fuyun Koktokay Airport",
      "CN",
      46.804,
      89.512
    ],
    [
      "FYU",
      "Fort Yukon",
      "Fort Yukon Airport",
      "US",
      66.572,
      -145.25
    ],
    [
      "GAJ",
      "Higashine",
      "Yamagata Airport",
      "JP",
      38.412,
      140.371
    ],
    [
      "GAL",
      "Galena",
      "Edward G. Pitka Sr Airport",
      "US",
      64.736,
      -156.937
    ],
    [
      "GAM",
      "Gambell",
      "Gambell Airport",
      "US",
      63.768,
      -171.733
    ],
    [
      "GAN",
      "Gan",
      "Gan International Airport",
      "MV",
      -0.693,
      73.153
    ],
    [
      "GAQ",
      "Gao",
      "Gao International Airport",
      "ML",
      16.248,
      -5e-3
    ],
    [
      "GAU",
      "Guwahati",
      "Lokpriya Gopinath Bordoloi International Airport",
      "IN",
      26.107,
      91.585
    ],
    [
      "GAY",
      "Gaya",
      "Gaya Airport",
      "IN",
      24.744,
      84.951
    ],
    [
      "GBB",
      "Gabala",
      "Gabala International Airport",
      "AZ",
      40.809,
      47.725
    ],
    [
      "GBE",
      "Gaborone",
      "Sir Seretse Khama International Airport",
      "BW",
      -24.555,
      25.918
    ],
    [
      "GBJ",
      "Grand-Bourg",
      "Marie-Galante Airport",
      "GP",
      15.869,
      -61.27
    ],
    [
      "GCC",
      "Gillette",
      "Northeast Wyoming Regional Airport",
      "US",
      44.349,
      -105.539
    ],
    [
      "GCH",
      "Gachsaran",
      "Gachsaran Airport",
      "IR",
      30.334,
      50.834
    ],
    [
      "GCI",
      "Saint Peter Port",
      "Guernsey Airport",
      "GG",
      49.435,
      -2.602
    ],
    [
      "GCK",
      "Garden City",
      "Garden City Regional Airport",
      "US",
      37.928,
      -100.724
    ],
    [
      "GCM",
      "George Town",
      "Owen Roberts International Airport",
      "KY",
      19.293,
      -81.358
    ],
    [
      "GCN",
      "Grand Canyon - Tusayan",
      "Grand Canyon National Park Airport",
      "US",
      35.952,
      -112.147
    ],
    [
      "GDB",
      "Gondia",
      "Gondia Airport",
      "IN",
      21.527,
      80.29
    ],
    [
      "GDE",
      "Gode",
      "Gode Airport",
      "ET",
      5.935,
      43.579
    ],
    [
      "GDL",
      "Guadalajara",
      "Guadalajara International Airport",
      "MX",
      20.523,
      -103.31
    ],
    [
      "GDN",
      "Gdańsk",
      "Gdańsk Lech Wałęsa Airport",
      "PL",
      54.378,
      18.466
    ],
    [
      "GDQ",
      "Azezo",
      "Gondar Airport",
      "ET",
      12.52,
      37.434
    ],
    [
      "GDT",
      "Cockburn Town",
      "JAGS McCartney International Airport",
      "TC",
      21.445,
      -71.142
    ],
    [
      "GDV",
      "Glendive",
      "Dawson Community Airport",
      "US",
      47.138,
      -104.807
    ],
    [
      "GDX",
      "Magadan",
      "Sokol Airport",
      "RU",
      59.911,
      150.72
    ],
    [
      "GDZ",
      "Gelendzhik",
      "Gelendzhik Airport",
      "RU",
      44.582,
      38.012
    ],
    [
      "GEA",
      "Nouméa",
      "Nouméa Magenta Airport",
      "NC",
      -22.258,
      166.473
    ],
    [
      "GEG",
      "Spokane",
      "Spokane International Airport",
      "US",
      47.62,
      -117.534
    ],
    [
      "GEL",
      "Santo Ângelo",
      "Santo Ângelo Airport",
      "BR",
      -28.283,
      -54.17
    ],
    [
      "GEM",
      "Mengomeyén",
      "President Obiang Nguema International Airport",
      "GQ",
      1.676,
      11.025
    ],
    [
      "GEO",
      "Georgetown",
      "Cheddi Jagan International Airport",
      "GY",
      6.499,
      -58.254
    ],
    [
      "GER",
      "Nueva Gerona",
      "Rafael Cabrera Airport",
      "CU",
      21.835,
      -82.784
    ],
    [
      "GES",
      "General Santos",
      "General Santos International Airport",
      "PH",
      6.057,
      125.096
    ],
    [
      "GET",
      "Moonyoonooka",
      "Geraldton Airport",
      "AU",
      -28.796,
      114.707
    ],
    [
      "GEV",
      "Gällivare",
      "Gällivare Airport",
      "SE",
      67.132,
      20.815
    ],
    [
      "GFF",
      "Griffith",
      "Griffith Airport",
      "AU",
      -34.251,
      146.067
    ],
    [
      "GFK",
      "Grand Forks",
      "Grand Forks International Airport",
      "US",
      47.949,
      -97.176
    ],
    [
      "GGG",
      "Longview",
      "East Texas Regional Airport",
      "US",
      32.384,
      -94.712
    ],
    [
      "GGT",
      "Moss Town",
      "Exuma International Airport",
      "BS",
      23.563,
      -75.878
    ],
    [
      "GGW",
      "Glasgow",
      "Glasgow Valley County Airport Wokal Field",
      "US",
      48.213,
      -106.615
    ],
    [
      "GHA",
      "El Atteuf",
      "Noumérat - Moufdi Zakaria Airport",
      "DZ",
      32.384,
      3.794
    ],
    [
      "GHB",
      "Governor's Harbour",
      "Governor's Harbour Airport",
      "BS",
      25.285,
      -76.331
    ],
    [
      "GHV",
      "Brașov (Ghimbav)",
      "Brașov-Ghimbav International Airport",
      "RO",
      45.706,
      25.523
    ],
    [
      "GIB",
      "Gibraltar",
      "Gibraltar Airport",
      "GI",
      36.152,
      -5.35
    ],
    [
      "GID",
      "Gitega",
      "Gitega Airport",
      "BI",
      -3.417,
      29.911
    ],
    [
      "GIG",
      "Rio De Janeiro",
      "Rio de Janeiro Galeão – Tom Jobim International Airport",
      "BR",
      -22.81,
      -43.251
    ],
    [
      "GIL",
      "Gilgit",
      "Gilgit Airport",
      "PK",
      35.919,
      74.334
    ],
    [
      "GIS",
      "Gisborne",
      "Gisborne Airport",
      "NZ",
      -38.663,
      177.978
    ],
    [
      "GIZ",
      "Jizan",
      "Jizan Regional Airport / King Abdullah bin Abdulaziz Airport",
      "SA",
      16.901,
      42.586
    ],
    [
      "GJA",
      "Guanaja",
      "La Laguna Airport",
      "HN",
      16.445,
      -85.907
    ],
    [
      "GJL",
      "Tahir",
      "Jijel Ferhat Abbas Airport",
      "DZ",
      36.794,
      5.874
    ],
    [
      "GJT",
      "Grand Junction",
      "Grand Junction Regional Airport",
      "US",
      39.127,
      -108.529
    ],
    [
      "GKA",
      "Goronka",
      "Goroka Airport",
      "PG",
      -6.082,
      145.392
    ],
    [
      "GKN",
      "Gulkana",
      "Gulkana Airport",
      "US",
      62.156,
      -145.455
    ],
    [
      "GLA",
      "Glasgow",
      "Glasgow Airport",
      "GB",
      55.872,
      -4.433
    ],
    [
      "GLF",
      "Golfito",
      "Golfito Airport",
      "CR",
      8.654,
      -83.182
    ],
    [
      "GLH",
      "Greenville",
      "Mid Delta Regional Airport",
      "US",
      33.483,
      -90.986
    ],
    [
      "GLT",
      "Gladstone",
      "Gladstone Airport",
      "AU",
      -23.87,
      151.225
    ],
    [
      "GMA",
      "Gemena",
      "Gemena Airport",
      "CD",
      3.235,
      19.771
    ],
    [
      "GMB",
      "Gambela",
      "Gambela Airport",
      "ET",
      8.129,
      34.563
    ],
    [
      "GME",
      "Gomel",
      "Gomel Airport",
      "BY",
      52.527,
      31.017
    ],
    [
      "GMO",
      "Gombe",
      "Gombe Lawanti International Airport",
      "NG",
      10.299,
      10.9
    ],
    [
      "GMP",
      "Seoul",
      "Seoul Gimpo International Airport",
      "KR",
      37.558,
      126.791
    ],
    [
      "GMQ",
      "Golog (Maqên)",
      "Golog Maqên Airport",
      "CN",
      34.418,
      100.301
    ],
    [
      "GMR",
      "Totegegie Airport",
      "Totegegie Airport",
      "PF",
      -23.08,
      -134.89
    ],
    [
      "GNB",
      "Grenoble",
      "Grenoble Alpes Isère Airport",
      "FR",
      45.363,
      5.329
    ],
    [
      "GND",
      "Saint George's",
      "Maurice Bishop International Airport",
      "GD",
      12.004,
      -61.785
    ],
    [
      "GNJ",
      "Ganja",
      "Ganja International Airport",
      "AZ",
      40.739,
      46.32
    ],
    [
      "GNS",
      "Gunungsitoli",
      "Binaka Airport",
      "ID",
      1.166,
      97.705
    ],
    [
      "GNV",
      "Gainesville",
      "Gainesville Regional Airport",
      "US",
      29.69,
      -82.272
    ],
    [
      "GNY",
      "Şanlıurfa",
      "Şanlıurfa GAP Airport",
      "TR",
      37.446,
      38.896
    ],
    [
      "GOA",
      "Genova (GE)",
      "Genoa Cristoforo Colombo Airport",
      "IT",
      44.412,
      8.841
    ],
    [
      "GOH",
      "Nuuk",
      "Nuuk International Airport",
      "GL",
      64.191,
      -51.679
    ],
    [
      "GOI",
      "Vasco da Gama",
      "Goa Dabolim International Airport",
      "IN",
      15.38,
      73.833
    ],
    [
      "GOJ",
      "Nizhny Novgorod",
      "Nizhny Novgorod / Strigino International Airport",
      "RU",
      56.227,
      43.785
    ],
    [
      "GOM",
      "Goma",
      "Goma International Airport",
      "CD",
      -1.667,
      29.238
    ],
    [
      "GOP",
      "Gorakhpur",
      "Gorakhpur Airport",
      "IN",
      26.74,
      83.45
    ],
    [
      "GOQ",
      "Golmud",
      "Golmud Airport",
      "CN",
      36.401,
      94.786
    ],
    [
      "GOT",
      "Göteborg",
      "Göteborg Landvetter Airport",
      "SE",
      57.663,
      12.28
    ],
    [
      "GOU",
      "Garoua",
      "Garoua International Airport",
      "CM",
      9.335,
      13.372
    ],
    [
      "GOV",
      "Nhulunbuy",
      "Gove Airport",
      "AU",
      -12.269,
      136.818
    ],
    [
      "GOX",
      "Mopa",
      "Manohar International Airport",
      "IN",
      15.744,
      73.861
    ],
    [
      "GPA",
      "Patras",
      "Patras Araxos Agamemnon Airport",
      "GR",
      38.151,
      21.426
    ],
    [
      "GPI",
      "Guapi",
      "Guapi Airport",
      "CO",
      2.57,
      -77.898
    ],
    [
      "GPS",
      "Isla Baltra",
      "Seymour Galapagos Ecological Airport",
      "EC",
      -0.454,
      -90.266
    ],
    [
      "GPT",
      "Gulfport",
      "Gulfport Biloxi International Airport",
      "US",
      30.406,
      -89.07
    ],
    [
      "GRB",
      "Green Bay",
      "Austin Straubel International Airport",
      "US",
      44.483,
      -88.131
    ],
    [
      "GRI",
      "Grand Island",
      "Central Nebraska Regional Airport",
      "US",
      40.967,
      -98.31
    ],
    [
      "GRJ",
      "George",
      "George Airport",
      "ZA",
      -34.006,
      22.379
    ],
    [
      "GRK",
      "Fort Cavazos",
      "Killeen Regional Airport / Robert Gray Army Airfield",
      "US",
      31.067,
      -97.829
    ],
    [
      "GRO",
      "Girona",
      "Girona-Costa Brava Airport",
      "ES",
      41.905,
      2.762
    ],
    [
      "GRQ",
      "Groningen",
      "Groningen Airport Eelde",
      "NL",
      53.119,
      6.578
    ],
    [
      "GRR",
      "Grand Rapids",
      "Gerald R. Ford International Airport",
      "US",
      42.881,
      -85.523
    ],
    [
      "GRU",
      "São Paulo",
      "São Paulo/Guarulhos–Governor André Franco Montoro International Airport",
      "BR",
      -23.431,
      -46.47
    ],
    [
      "GRV",
      "Grozny",
      "Akhmat Kadyrov Grozny International Airport",
      "RU",
      43.388,
      45.7
    ],
    [
      "GRW",
      "Santa Cruz da Graciosa",
      "Graciosa Airport",
      "PT",
      39.092,
      -28.03
    ],
    [
      "GRX",
      "Granada",
      "F.G.L. Airport Granada-Jaén Airport",
      "ES",
      37.189,
      -3.777
    ],
    [
      "GRY",
      "Grímsey/Sandvík",
      "Grímsey Airport",
      "IS",
      66.546,
      -18.017
    ],
    [
      "GRZ",
      "Feldkirchen bei Graz",
      "Graz Airport",
      "AT",
      46.991,
      15.44
    ],
    [
      "GSM",
      "Qeshm(Dayrestan)",
      "Qeshm International Airport",
      "IR",
      26.755,
      55.902
    ],
    [
      "GSO",
      "Greensboro",
      "Piedmont Triad International Airport",
      "US",
      36.099,
      -79.937
    ],
    [
      "GSP",
      "Greenville/Greer/Spartanburg",
      "Greenville-Spartanburg International Airport",
      "US",
      34.896,
      -82.219
    ],
    [
      "GST",
      "Gustavus",
      "Gustavus Airport",
      "US",
      58.425,
      -135.707
    ],
    [
      "GSV",
      "Saratov",
      "Gagarin International Airport",
      "RU",
      51.713,
      46.171
    ],
    [
      "GTE",
      "Groote Eylandt",
      "Groote Eylandt Airport",
      "AU",
      -13.972,
      136.459
    ],
    [
      "GTF",
      "Great Falls",
      "Great Falls International Airport",
      "US",
      47.482,
      -111.371
    ],
    [
      "GTR",
      "Columbus/W Point/Starkville",
      "Golden Triangle Regional Airport",
      "US",
      33.45,
      -88.591
    ],
    [
      "GUA",
      "Guatemala City",
      "La Aurora International Airport",
      "GT",
      14.583,
      -90.528
    ],
    [
      "GUC",
      "Gunnison",
      "Gunnison Crested Butte Regional Airport",
      "US",
      38.535,
      -106.935
    ],
    [
      "GUM",
      "Hagåtña",
      "Antonio B. Won Pat International Airport",
      "GU",
      13.485,
      144.797
    ],
    [
      "GUP",
      "Gallup",
      "Gallup Municipal Airport",
      "US",
      35.512,
      -108.788
    ],
    [
      "GUR",
      "Gurney",
      "Gurney Airport",
      "PG",
      -10.311,
      150.334
    ],
    [
      "GUW",
      "Atyrau",
      "Atyrau International Airport",
      "KZ",
      47.121,
      51.82
    ],
    [
      "GVA",
      "Geneva",
      "Geneva International Airport",
      "CH",
      46.238,
      6.109
    ],
    [
      "GVR",
      "Governador Valadares",
      "Coronel Altino Machado Airport",
      "BR",
      -18.896,
      -41.983
    ],
    [
      "GWD",
      "Gurandani",
      "New Gwadar International Airport",
      "PK",
      25.297,
      62.499
    ],
    [
      "GWL",
      "Gwalior",
      "Gwalior Airport",
      "IN",
      26.293,
      78.228
    ],
    [
      "GWT",
      "Sylt",
      "Westerland Sylt Airport",
      "DE",
      54.913,
      8.34
    ],
    [
      "GXF",
      "Seiyun",
      "Seiyun Hadhramaut International Airport",
      "YE",
      15.966,
      48.788
    ],
    [
      "GXG",
      "Negage",
      "Negage Airport",
      "AO",
      -7.755,
      15.288
    ],
    [
      "GXH",
      "Gannan (Xiahe)",
      "Gannan Xiahe Airport",
      "CN",
      34.819,
      102.622
    ],
    [
      "GYA",
      "Guayaramerín",
      "Guayaramerín Airport",
      "BO",
      -10.889,
      -65.381
    ],
    [
      "GYD",
      "Baku",
      "Heydar Aliyev International Airport",
      "AZ",
      40.473,
      50.051
    ],
    [
      "GYE",
      "Guayaquil",
      "José Joaquín de Olmedo International Airport",
      "EC",
      -2.157,
      -79.884
    ],
    [
      "GYM",
      "Guaymas",
      "General José María Yáñez International Airport",
      "MX",
      27.969,
      -110.925
    ],
    [
      "GYN",
      "Goiânia",
      "Santa Genoveva International Airport",
      "BR",
      -16.632,
      -49.221
    ],
    [
      "GYS",
      "Guangyuan (Lizhou)",
      "Guangyuan Panlong Airport",
      "CN",
      32.39,
      105.695
    ],
    [
      "GYU",
      "Guyuan (Yuanzhou)",
      "Guyuan Liupanshan Airport",
      "CN",
      36.079,
      106.217
    ],
    [
      "GYY",
      "Gary",
      "Gary/Chicago International Airport",
      "US",
      41.617,
      -87.413
    ],
    [
      "GZP",
      "Gazipaşa",
      "Gazipaşa-Alanya Airport",
      "TR",
      36.299,
      32.297
    ],
    [
      "GZT",
      "Gaziantep",
      "Gaziantep Oğuzeli International Airport",
      "TR",
      36.947,
      37.479
    ],
    [
      "HAC",
      "Hachijojima",
      "Hachijojima Airport",
      "JP",
      33.115,
      139.786
    ],
    [
      "HAD",
      "Halmstad",
      "Halmstad Airport",
      "SE",
      56.691,
      12.82
    ],
    [
      "HAH",
      "Moroni",
      "Prince Said Ibrahim International Airport",
      "KM",
      -11.534,
      43.272
    ],
    [
      "HAJ",
      "Hannover",
      "Hannover Airport",
      "DE",
      52.461,
      9.685
    ],
    [
      "HAK",
      "Haikou (Meilan)",
      "Haikou Meilan International Airport",
      "CN",
      19.935,
      110.459
    ],
    [
      "HAM",
      "Hamburg",
      "Hamburg Helmut Schmidt Airport",
      "DE",
      53.63,
      9.988
    ],
    [
      "HAN",
      "Hanoi (Soc Son)",
      "Noi Bai International Airport",
      "VN",
      21.221,
      105.807
    ],
    [
      "HAQ",
      "Haa Dhaalu Atoll",
      "Hanimaadhoo International Airport",
      "MV",
      6.743,
      73.167
    ],
    [
      "HAS",
      "Hail",
      "Hail International Airport",
      "SA",
      27.438,
      41.686
    ],
    [
      "HAU",
      "Karmøy",
      "Haugesund Airport, Karmøy",
      "NO",
      59.345,
      5.208
    ],
    [
      "HAV",
      "Havana",
      "José Martí International Airport",
      "CU",
      22.989,
      -82.409
    ],
    [
      "HBA",
      "Hobart (Cambridge)",
      "Hobart International Airport",
      "AU",
      -42.837,
      147.513
    ],
    [
      "HBE",
      "Alexandria",
      "Alexandria International Airport",
      "EG",
      30.932,
      29.696
    ],
    [
      "HBX",
      "Hubballi",
      "Hubballi Airport",
      "IN",
      15.361,
      75.082
    ],
    [
      "HCJ",
      "Hechi (Jinchengjiang)",
      "Hechi Jinchengjiang Airport",
      "CN",
      24.804,
      107.711
    ],
    [
      "HCR",
      "Holy Cross",
      "Holy Cross Airport",
      "US",
      62.188,
      -159.775
    ],
    [
      "HCZ",
      "Chenzhou",
      "Chenzhou Beihu Airport",
      "CN",
      25.753,
      112.845
    ],
    [
      "HDF",
      "Zirchow",
      "Heringsdorf Airport",
      "DE",
      53.879,
      14.152
    ],
    [
      "HDG",
      "Handan",
      "Handan Airport",
      "CN",
      36.525,
      114.424
    ],
    [
      "HDM",
      "Hamadan",
      "Hamadan Airport",
      "IR",
      34.866,
      48.561
    ],
    [
      "HDN",
      "Hayden",
      "Yampa Valley Airport",
      "US",
      40.481,
      -107.218
    ],
    [
      "HDS",
      "Hoedspruit",
      "Eastgate Airport / Air Force Base Hoedspruit",
      "ZA",
      -24.362,
      31.053
    ],
    [
      "HDY",
      "Hat Yai",
      "Hat Yai International Airport",
      "TH",
      6.933,
      100.393
    ],
    [
      "HEA",
      "Guzara",
      "Herat - Khwaja Abdullah Ansari International Airport",
      "AF",
      34.21,
      62.228
    ],
    [
      "HEH",
      "Heho",
      "Heho Airport",
      "MM",
      20.747,
      96.792
    ],
    [
      "HEK",
      "Heihe",
      "Heihe Aihui Airport",
      "CN",
      50.172,
      127.309
    ],
    [
      "HEL",
      "Helsinki (Vantaa)",
      "Helsinki Vantaa Airport",
      "FI",
      60.318,
      24.963
    ],
    [
      "HER",
      "Heraklion",
      "Heraklion International Nikos Kazantzakis Airport",
      "GR",
      35.34,
      25.18
    ],
    [
      "HET",
      "Hohhot",
      "Hohhot Shengle International Airport",
      "CN",
      40.48,
      111.573
    ],
    [
      "HFA",
      "Haifa",
      "Uri Michaeli Haifa International Airport",
      "IL",
      32.81,
      35.044
    ],
    [
      "HFE",
      "Hefei",
      "Hefei Xinqiao International Airport",
      "CN",
      31.988,
      116.977
    ],
    [
      "HFN",
      "Höfn",
      "Hornafjörður Airport",
      "IS",
      64.296,
      -15.227
    ],
    [
      "HFT",
      "Hammerfest",
      "Hammerfest Airport",
      "NO",
      70.68,
      23.669
    ],
    [
      "HGA",
      "Hargeisa",
      "Egal International Airport",
      "SO",
      9.514,
      44.083
    ],
    [
      "HGH",
      "Hangzhou",
      "Hangzhou Xiaoshan International Airport",
      "CN",
      30.236,
      120.429
    ],
    [
      "HGI",
      "Hollongi",
      "Itanagar Donyi Polo Hollongi Airport",
      "IN",
      26.967,
      93.639
    ],
    [
      "HGN",
      "Mae Hong Son",
      "Mae Hong Son Airport",
      "TH",
      19.301,
      97.976
    ],
    [
      "HGO",
      "Korhogo",
      "Korhogo Airport",
      "CI",
      9.387,
      -5.557
    ],
    [
      "HGR",
      "Hagerstown",
      "Hagerstown Regional Richard A Henson Field",
      "US",
      39.709,
      -77.728
    ],
    [
      "HGU",
      "Mount Hagen",
      "Mount Hagen Kagamuga Airport",
      "PG",
      -5.828,
      144.299
    ],
    [
      "HHH",
      "Hilton Head Island",
      "Hilton Head Airport",
      "US",
      32.224,
      -80.698
    ],
    [
      "HHN",
      "Frankfurt am Main (Lautzenhausen)",
      "Frankfurt-Hahn Airport",
      "DE",
      49.946,
      7.262
    ],
    [
      "HHQ",
      "Hua Hin",
      "Hua Hin Airport",
      "TH",
      12.636,
      99.951
    ],
    [
      "HHR",
      "Hawthorne",
      "Jack Northrop Field Hawthorne Municipal Airport",
      "US",
      33.923,
      -118.335
    ],
    [
      "HIA",
      "Huai'an",
      "Huai'an Lianshui Airport",
      "CN",
      33.793,
      119.127
    ],
    [
      "HIB",
      "Hibbing",
      "Range Regional Airport",
      "US",
      47.385,
      -92.837
    ],
    [
      "HID",
      "Horn",
      "Horn Island Airport",
      "AU",
      -10.586,
      142.293
    ],
    [
      "HII",
      "Lake Havasu City",
      "Lake Havasu City Airport",
      "US",
      34.571,
      -114.358
    ],
    [
      "HIJ",
      "Hiroshima",
      "Hiroshima Airport",
      "JP",
      34.436,
      132.919
    ],
    [
      "HIN",
      "Sacheon",
      "Sacheon Airport / Sacheon Air Base",
      "KR",
      35.089,
      128.072
    ],
    [
      "HIR",
      "Honiara",
      "Honiara International Airport",
      "SB",
      -9.428,
      160.055
    ],
    [
      "HJJ",
      "Huaihua",
      "Huaihua Zhijiang Airport",
      "CN",
      27.443,
      109.705
    ],
    [
      "HJR",
      "Khajuraho",
      "Khajuraho Airport",
      "IN",
      24.817,
      79.919
    ],
    [
      "HKD",
      "Hakodate",
      "Hakodate Airport",
      "JP",
      41.77,
      140.822
    ],
    [
      "HKG",
      "Hong Kong",
      "Hong Kong International Airport",
      "HK",
      22.312,
      113.915
    ],
    [
      "HKK",
      "Hokitika Airfield",
      "Hokitika Airfield",
      "NZ",
      -42.714,
      170.985
    ],
    [
      "HKN",
      "Kimbe",
      "Hoskins Airport",
      "PG",
      -5.464,
      150.407
    ],
    [
      "HKT",
      "Phuket",
      "Phuket International Airport",
      "TH",
      8.113,
      98.317
    ],
    [
      "HLA",
      "Johannesburg",
      "Lanseria International Airport",
      "ZA",
      -25.939,
      27.927
    ],
    [
      "HLD",
      "Hailar",
      "Hulunbuir Hailar Airport",
      "CN",
      49.209,
      119.822
    ],
    [
      "HLE",
      "Jamestown",
      "Saint Helena International Airport",
      "SH",
      -15.959,
      -5.646
    ],
    [
      "HLN",
      "Helena",
      "Helena Regional Airport",
      "US",
      46.607,
      -111.983
    ],
    [
      "HLP",
      "Jakarta",
      "Halim Perdanakusuma International Airport",
      "ID",
      -6.267,
      106.89
    ],
    [
      "HLZ",
      "Hamilton",
      "Hamilton International Airport",
      "NZ",
      -37.867,
      175.332
    ],
    [
      "HMA",
      "Khanty-Mansiysk",
      "Khanty Mansiysk Airport",
      "RU",
      61.029,
      69.086
    ],
    [
      "HMB",
      "Suhaj",
      "Suhaj International Airport",
      "EG",
      26.343,
      31.743
    ],
    [
      "HME",
      "Hassi Messaoud",
      "Hassi Messaoud-Oued Irara Krim Belkacem Airport",
      "DZ",
      31.673,
      6.14
    ],
    [
      "HMI",
      "Hami",
      "Hami Airport",
      "CN",
      42.841,
      93.669
    ],
    [
      "HMO",
      "Hermosillo",
      "General Ignacio L. Pesqueira International Airport",
      "MX",
      29.093,
      -111.053
    ],
    [
      "HNA",
      "Hanamaki",
      "Iwate Hanamaki Airport",
      "JP",
      39.429,
      141.135
    ],
    [
      "HND",
      "Tokyo",
      "Tokyo Haneda International Airport",
      "JP",
      35.55,
      139.787
    ],
    [
      "HNL",
      "Honolulu, Oahu",
      "Daniel K. Inouye International Airport",
      "US",
      21.318,
      -157.926
    ],
    [
      "HNM",
      "Hana",
      "Hana Airport",
      "US",
      20.796,
      -156.014
    ],
    [
      "HNS",
      "Haines",
      "Haines Airport",
      "US",
      59.244,
      -135.524
    ],
    [
      "HNY",
      "Hengyang",
      "Hengyang Nanyue Airport",
      "CN",
      26.722,
      112.618
    ],
    [
      "HOB",
      "Hobbs",
      "Lea County Regional Airport",
      "US",
      32.688,
      -103.217
    ],
    [
      "HOF",
      "Hofuf",
      "Al-Ahsa International Airport",
      "SA",
      25.285,
      49.485
    ],
    [
      "HOG",
      "Holguin",
      "Frank Pais International Airport",
      "CU",
      20.785,
      -76.316
    ],
    [
      "HOI",
      "Otepa",
      "Hao Airport",
      "PF",
      -18.075,
      -140.946
    ],
    [
      "HOM",
      "Homer",
      "Homer Airport",
      "US",
      59.644,
      -151.479
    ],
    [
      "HOR",
      "Horta",
      "Horta Airport",
      "PT",
      38.52,
      -28.716
    ],
    [
      "HOT",
      "Hot Springs",
      "Memorial Field Airport",
      "US",
      34.479,
      -93.096
    ],
    [
      "HOU",
      "Houston",
      "William P. Hobby Airport",
      "US",
      29.645,
      -95.277
    ],
    [
      "HOV",
      "Ørsta",
      "Ørsta-Volda Airport, Hovden",
      "NO",
      62.18,
      6.074
    ],
    [
      "HPA",
      "Lifuka",
      "Lifuka Island Airport",
      "TO",
      -19.777,
      -174.341
    ],
    [
      "HPG",
      "Shennongjia (Hongping)",
      "Shennongjia Hongping Airport",
      "CN",
      31.626,
      110.34
    ],
    [
      "HPH",
      "Haiphong (Hai An)",
      "Cat Bi International Airport",
      "VN",
      20.817,
      106.724
    ],
    [
      "HPN",
      "White Plains",
      "Westchester County Airport",
      "US",
      41.067,
      -73.708
    ],
    [
      "HQL",
      "Tashikuergan",
      "Tashikuergan Hongqilafu Airport",
      "CN",
      37.661,
      75.289
    ],
    [
      "HRB",
      "Harbin",
      "Harbin Taiping International Airport",
      "CN",
      45.623,
      126.25
    ],
    [
      "HRE",
      "Harare",
      "Robert Gabriel Mugabe International Airport",
      "ZW",
      -17.932,
      31.093
    ],
    [
      "HRG",
      "Hurghada",
      "Hurghada International Airport",
      "EG",
      27.177,
      33.797
    ],
    [
      "HRI",
      "Mattala",
      "Mattala Rajapaksa International Airport",
      "LK",
      6.284,
      81.124
    ],
    [
      "HRL",
      "Harlingen",
      "Valley International Airport",
      "US",
      26.229,
      -97.654
    ],
    [
      "HRO",
      "Harrison",
      "Boone County Airport",
      "US",
      36.262,
      -93.155
    ],
    [
      "HSA",
      "Turkıstan",
      "Hazrat Sultan International Airport",
      "KZ",
      43.311,
      68.55
    ],
    [
      "HSC",
      "Shaoguan",
      "Shaoguan Danxia Airport",
      "CN",
      24.979,
      113.421
    ],
    [
      "HSG",
      "Saga",
      "Kyushu Saga International Airport",
      "JP",
      33.15,
      130.302
    ],
    [
      "HSL",
      "Huslia",
      "Huslia Airport",
      "US",
      65.698,
      -156.351
    ],
    [
      "HSN",
      "Zhoushan",
      "Zhoushan Putuoshan International Airport",
      "CN",
      29.934,
      122.362
    ],
    [
      "HSR",
      "Rajkot",
      "Rajkot International Airport",
      "IN",
      22.379,
      71.039
    ],
    [
      "HSS",
      "Hisar",
      "Maharaja Agrasen International Airport",
      "IN",
      29.186,
      75.741
    ],
    [
      "HSV",
      "Huntsville",
      "Huntsville International Airport",
      "US",
      34.636,
      -86.774
    ],
    [
      "HTA",
      "Chita",
      "Chita-Kadala International Airport",
      "RU",
      52.026,
      113.305
    ],
    [
      "HTG",
      "Khatanga",
      "Khatanga Airport",
      "RU",
      71.978,
      102.491
    ],
    [
      "HTI",
      "Hamilton Island",
      "Hamilton Island Airport",
      "AU",
      -20.358,
      148.952
    ],
    [
      "HTN",
      "Hotan",
      "Hotan Airport",
      "CN",
      37.039,
      79.865
    ],
    [
      "HTS",
      "Huntington",
      "Tri-State Airport / Milton J. Ferguson Field",
      "US",
      38.367,
      -82.558
    ],
    [
      "HTT",
      "Mengnai",
      "Huatugou Airport",
      "CN",
      38.202,
      90.838
    ],
    [
      "HTY",
      "Antakya",
      "Hatay Airport",
      "TR",
      36.361,
      36.286
    ],
    [
      "HUH",
      "Fare",
      "Huahine-Fare Airport",
      "PF",
      -16.687,
      -151.022
    ],
    [
      "HUI",
      "Huế",
      "Phu Bai International Airport",
      "VN",
      16.401,
      107.704
    ],
    [
      "HUN",
      "Hualien City",
      "Hualien Chiashan Airport",
      "TW",
      24.023,
      121.618
    ],
    [
      "HUO",
      "Holingol",
      "Holingol Huolinhe Airport",
      "CN",
      45.487,
      119.407
    ],
    [
      "HUU",
      "Huánuco",
      "Alferez Fap David Figueroa Fernandini Airport",
      "PE",
      -9.879,
      -76.205
    ],
    [
      "HUX",
      "Huatulco",
      "Bahías de Huatulco International Airport",
      "MX",
      15.775,
      -96.26
    ],
    [
      "HUY",
      "Grimsby, Lincolnshire",
      "Humberside Airport",
      "GB",
      53.576,
      -0.35
    ],
    [
      "HUZ",
      "Huizhou (Pingtan)",
      "Huizhou Pingtan Airport",
      "CN",
      23.05,
      114.6
    ],
    [
      "HVB",
      "Hervey Bay",
      "Hervey Bay Airport",
      "AU",
      -25.32,
      152.881
    ],
    [
      "HVD",
      "Khovd",
      "Khovd Airport",
      "MN",
      47.954,
      91.628
    ],
    [
      "HVG",
      "Honningsvåg",
      "Honningsvåg Airport, Valan",
      "NO",
      71.01,
      25.984
    ],
    [
      "HVN",
      "New Haven",
      "Tweed New Haven Airport",
      "US",
      41.263,
      -72.888
    ],
    [
      "HVR",
      "Havre",
      "Havre City County Airport",
      "US",
      48.541,
      -109.763
    ],
    [
      "HWR",
      "Halwara",
      "Halwara International Airport",
      "IN",
      30.749,
      75.63
    ],
    [
      "HXD",
      "Delingha",
      "Haixi Delingha Airport",
      "CN",
      37.125,
      97.269
    ],
    [
      "HYA",
      "Hyannis",
      "Cape Cod Gateway Airport",
      "US",
      41.669,
      -70.28
    ],
    [
      "HYD",
      "Hyderabad",
      "Rajiv Gandhi International Airport",
      "IN",
      17.231,
      78.43
    ],
    [
      "HYN",
      "Taizhou (Luqiao)",
      "Taizhou Luqiao Airport",
      "CN",
      28.562,
      121.429
    ],
    [
      "HYS",
      "Hays",
      "Hays Regional Airport",
      "US",
      38.845,
      -99.273
    ],
    [
      "HZA",
      "Heze (Dingtao)",
      "Heze Mudan Airport",
      "CN",
      35.213,
      115.737
    ],
    [
      "HZG",
      "Hanzhong (Chenggu)",
      "Hanzhong Chenggu Airport",
      "CN",
      33.134,
      107.204
    ],
    [
      "HZH",
      "Liping",
      "Liping Airport",
      "CN",
      26.322,
      109.15
    ],
    [
      "IAA",
      "Igarka",
      "Igarka Airport",
      "RU",
      67.437,
      86.622
    ],
    [
      "IAD",
      "Dulles",
      "Washington Dulles International Airport",
      "US",
      38.944,
      -77.456
    ],
    [
      "IAG",
      "Niagara Falls",
      "Niagara Falls International Airport",
      "US",
      43.107,
      -78.946
    ],
    [
      "IAH",
      "Houston",
      "George Bush Intercontinental Airport",
      "US",
      29.984,
      -95.341
    ],
    [
      "IAM",
      "In Aménas",
      "Zarzaitine - In Aménas Airport",
      "DZ",
      28.052,
      9.643
    ],
    [
      "IAN",
      "Kiana",
      "Bob Baker Memorial Airport",
      "US",
      66.976,
      -160.439
    ],
    [
      "IAR",
      "Tunoshna",
      "Golden Ring Yaroslavl International Airport",
      "RU",
      57.561,
      40.157
    ],
    [
      "IAS",
      "Iaşi",
      "Iaşi International Airport",
      "RO",
      47.18,
      27.621
    ],
    [
      "IBA",
      "Ibadan",
      "Ibadan Airport",
      "NG",
      7.362,
      3.978
    ],
    [
      "IBE",
      "Ibagué",
      "Perales Airport",
      "CO",
      4.422,
      -75.133
    ],
    [
      "IBR",
      "Omitama",
      "Ibaraki Airport",
      "JP",
      36.181,
      140.414
    ],
    [
      "IBZ",
      "Ibiza (Eivissa)",
      "Ibiza Airport",
      "ES",
      38.873,
      1.373
    ],
    [
      "ICN",
      "Seoul",
      "Incheon International Airport",
      "KR",
      37.469,
      126.451
    ],
    [
      "ICT",
      "Wichita",
      "Wichita Dwight D. Eisenhower National Airport",
      "US",
      37.65,
      -97.429
    ],
    [
      "IDA",
      "Idaho Falls",
      "Idaho Falls Regional Airport",
      "US",
      43.515,
      -112.071
    ],
    [
      "IDR",
      "Indore",
      "Devi Ahilya Bai Holkar International Airport",
      "IN",
      22.721,
      75.801
    ],
    [
      "IEG",
      "Nowe Kramsko",
      "Zielona Góra-Babimost Airport",
      "PL",
      52.139,
      15.799
    ],
    [
      "IFJ",
      "Ísafjörður",
      "Ísafjörður Airport",
      "IS",
      66.058,
      -23.135
    ],
    [
      "IFN",
      "Isfahan",
      "Isfahan Shahid Beheshti International Airport",
      "IR",
      32.755,
      51.884
    ],
    [
      "IGA",
      "Matthew Town",
      "Inagua Airport",
      "BS",
      20.975,
      -73.667
    ],
    [
      "IGD",
      "Iğdır",
      "Iğdır Airport",
      "TR",
      39.977,
      43.877
    ],
    [
      "IGR",
      "Puerto Iguazu",
      "Cataratas Del Iguazú International Airport",
      "AR",
      -25.737,
      -54.473
    ],
    [
      "IGT",
      "Sunzha",
      "Magas Airport",
      "RU",
      43.323,
      45.013
    ],
    [
      "IGU",
      "Foz do Iguaçu",
      "Cataratas International Airport",
      "BR",
      -25.594,
      -54.489
    ],
    [
      "IJK",
      "Izhevsk",
      "Izhevsk Airport",
      "RU",
      56.835,
      53.462
    ],
    [
      "IKA",
      "Tehran",
      "Imam Khomeini International Airport",
      "IR",
      35.416,
      51.152
    ],
    [
      "IKG",
      "Karakol",
      "Karakol International Airport",
      "KG",
      42.508,
      78.408
    ],
    [
      "IKI",
      "Iki",
      "Iki Airport",
      "JP",
      33.749,
      129.785
    ],
    [
      "IKS",
      "Tiksi",
      "Tiksi Airport",
      "RU",
      71.698,
      128.903
    ],
    [
      "IKT",
      "Irkutsk",
      "Irkutsk International Airport",
      "RU",
      52.267,
      104.396
    ],
    [
      "IKU",
      "Tamchy",
      "Issyk-Kul International Airport",
      "KG",
      42.586,
      76.701
    ],
    [
      "ILD",
      "Lleida",
      "Lleida-Alguaire Airport",
      "ES",
      41.728,
      0.535
    ],
    [
      "ILG",
      "Wilmington",
      "Wilmington Airport",
      "US",
      39.679,
      -75.606
    ],
    [
      "ILI",
      "Iliamna",
      "Iliamna Airport",
      "US",
      59.754,
      -154.911
    ],
    [
      "ILM",
      "Wilmington",
      "Wilmington International Airport",
      "US",
      34.272,
      -77.905
    ],
    [
      "ILO",
      "Cabatuan",
      "Iloilo International Airport",
      "PH",
      10.833,
      122.493
    ],
    [
      "ILP",
      "Île des Pins",
      "Île des Pins Airport",
      "NC",
      -22.589,
      167.456
    ],
    [
      "ILQ",
      "Ilo",
      "General Jorge Fernandez Maldon Airport",
      "PE",
      -17.695,
      -71.344
    ],
    [
      "ILR",
      "Ilorin/Ogbomosho",
      "General Tunde Idiagbon International Airport",
      "NG",
      8.44,
      4.494
    ],
    [
      "ILS",
      "San Salvador",
      "Ilopango International Airport",
      "SV",
      13.7,
      -89.12
    ],
    [
      "ILY",
      "Isle of Islay, Argyll and Bute",
      "Islay Airport",
      "GB",
      55.683,
      -6.258
    ],
    [
      "IMF",
      "Imphal",
      "Bir Tikendrajit International Airport",
      "IN",
      24.76,
      93.897
    ],
    [
      "IMP",
      "Imperatriz",
      "Prefeito Renato Moreira Airport",
      "BR",
      -5.531,
      -47.46
    ],
    [
      "IMT",
      "Kingsford",
      "Ford Airport",
      "US",
      45.819,
      -88.115
    ],
    [
      "INC",
      "Yinchuan",
      "Yinchuan Hedong International Airport",
      "CN",
      38.323,
      106.393
    ],
    [
      "IND",
      "Indianapolis",
      "Indianapolis International Airport",
      "US",
      39.717,
      -86.294
    ],
    [
      "INH",
      "Inhambane",
      "Inhambane Airport",
      "MZ",
      -23.876,
      35.409
    ],
    [
      "INI",
      "Niš",
      "Niš Constantine the Great Airport",
      "RS",
      43.337,
      21.856
    ],
    [
      "INL",
      "International Falls",
      "Falls International Airport",
      "US",
      48.566,
      -93.403
    ],
    [
      "INN",
      "Innsbruck",
      "Innsbruck Airport",
      "AT",
      47.26,
      11.344
    ],
    [
      "INU",
      "Yaren",
      "Nauru International Airport",
      "NR",
      -0.548,
      166.92
    ],
    [
      "INV",
      "Inverness, Highland",
      "Inverness Airport",
      "GB",
      57.542,
      -4.048
    ],
    [
      "INZ",
      "In Salah",
      "In Salah Airport",
      "DZ",
      27.251,
      2.512
    ],
    [
      "IOA",
      "Ioannina",
      "Ioannina King Pyrrhus National Airport",
      "GR",
      39.696,
      20.823
    ],
    [
      "IOM",
      "Castletown, Rushen",
      "Isle of Man Airport",
      "IM",
      54.083,
      -4.624
    ],
    [
      "IOS",
      "Ilhéus",
      "Bahia - Jorge Amado Airport",
      "BR",
      -14.816,
      -39.033
    ],
    [
      "IPC",
      "Isla De Pascua",
      "Mataveri International Airport",
      "CL",
      -27.165,
      -109.421
    ],
    [
      "IPH",
      "Ipoh",
      "Sultan Azlan Shah Airport",
      "MY",
      4.567,
      101.092
    ],
    [
      "IPI",
      "Ipiales",
      "San Luis Airport",
      "CO",
      0.862,
      -77.672
    ],
    [
      "IPL",
      "Imperial",
      "Imperial County Airport",
      "US",
      32.835,
      -115.574
    ],
    [
      "IPN",
      "Ipatinga",
      "Usiminas Airport",
      "BR",
      -19.471,
      -42.488
    ],
    [
      "IPT",
      "Williamsport",
      "Williamsport Regional Airport",
      "US",
      41.242,
      -76.922
    ],
    [
      "IQM",
      "Qiemo",
      "Qiemo Yudu Airport",
      "CN",
      38.235,
      85.465
    ],
    [
      "IQN",
      "Qingyang (Xifeng)",
      "Qingyang Xifeng Airport",
      "CN",
      35.803,
      107.599
    ],
    [
      "IQQ",
      "Iquique",
      "Diego Aracena International Airport",
      "CL",
      -20.536,
      -70.181
    ],
    [
      "IQT",
      "Iquitos",
      "Coronel FAP Francisco Secada Vignetta International Airport",
      "PE",
      -3.785,
      -73.309
    ],
    [
      "IRG",
      "Lockhart River",
      "Lockhart River Airport",
      "AU",
      -12.787,
      143.305
    ],
    [
      "IRJ",
      "La Rioja",
      "Capitan V A Almonacid Airport",
      "AR",
      -29.382,
      -66.796
    ],
    [
      "IRK",
      "Kirksville",
      "Kirksville Regional Airport",
      "US",
      40.093,
      -92.545
    ],
    [
      "IRP",
      "Isiro",
      "Matari Airport",
      "CD",
      2.828,
      27.588
    ],
    [
      "ISA",
      "Mount Isa",
      "Mount Isa Airport",
      "AU",
      -20.666,
      139.488
    ],
    [
      "ISB",
      "Attock",
      "Islamabad International Airport",
      "PK",
      33.549,
      72.826
    ],
    [
      "ISE",
      "Isparta",
      "Süleyman Demirel International Airport",
      "TR",
      37.855,
      30.368
    ],
    [
      "ISG",
      "Ishigaki",
      "New Ishigaki Airport",
      "JP",
      24.396,
      124.245
    ],
    [
      "ISK",
      "Nashik",
      "Nashik International Airport",
      "IN",
      20.119,
      73.913
    ],
    [
      "ISP",
      "Islip",
      "Long Island MacArthur Airport",
      "US",
      40.796,
      -73.102
    ],
    [
      "IST",
      "Istanbul",
      "İstanbul Airport",
      "TR",
      41.275,
      28.732
    ],
    [
      "ISU",
      "Sulaymaniyah",
      "Jalal Talabani International Airport",
      "IQ",
      35.56,
      45.315
    ],
    [
      "ITB",
      "Itaituba",
      "Itaituba Airport",
      "BR",
      -4.242,
      -56.001
    ],
    [
      "ITH",
      "Ithaca",
      "Ithaca Tompkins Regional Airport",
      "US",
      42.491,
      -76.458
    ],
    [
      "ITM",
      "Osaka",
      "Osaka Itami International Airport",
      "JP",
      34.781,
      135.441
    ],
    [
      "ITO",
      "Hilo",
      "Hilo International Airport",
      "US",
      19.721,
      -155.045
    ],
    [
      "IUE",
      "Alofi",
      "Niue International Airport",
      "NU",
      -19.08,
      -169.923
    ],
    [
      "IVC",
      "Invercargill",
      "Invercargill Airport",
      "NZ",
      -46.412,
      168.313
    ],
    [
      "IVL",
      "Ivalo",
      "Ivalo Airport",
      "FI",
      68.607,
      27.405
    ],
    [
      "IWA",
      "Ivanovo",
      "Ivanovo South Airport",
      "RU",
      56.939,
      40.941
    ],
    [
      "IWJ",
      "Masuda",
      "Iwami Airport",
      "JP",
      34.676,
      131.79
    ],
    [
      "IWK",
      "Iwakuni",
      "Iwakuni Kintaikyo Airport",
      "JP",
      34.146,
      132.247
    ],
    [
      "IXA",
      "Agartala",
      "Agartala - Maharaja Bir Bikram Airport",
      "IN",
      23.887,
      91.24
    ],
    [
      "IXB",
      "Siliguri",
      "Bagdogra Airport",
      "IN",
      26.681,
      88.329
    ],
    [
      "IXC",
      "Chandigarh",
      "Shaheed Bhagat Singh International Airport",
      "IN",
      30.674,
      76.788
    ],
    [
      "IXD",
      "Allahabad",
      "Prayagraj Airport",
      "IN",
      25.44,
      81.734
    ],
    [
      "IXE",
      "Mangaluru",
      "Mangaluru International Airport",
      "IN",
      12.955,
      74.887
    ],
    [
      "IXG",
      "Belgaum",
      "Belagavi Airport",
      "IN",
      15.859,
      74.618
    ],
    [
      "IXI",
      "Lilabari",
      "Lilabari North Lakhimpur Airport",
      "IN",
      27.296,
      94.097
    ],
    [
      "IXJ",
      "Jammu",
      "Jammu Airport",
      "IN",
      32.689,
      74.838
    ],
    [
      "IXK",
      "Keshod",
      "Keshod Airport",
      "IN",
      21.317,
      70.27
    ],
    [
      "IXL",
      "Leh",
      "Leh Kushok Bakula Rimpochee Airport",
      "IN",
      34.136,
      77.547
    ],
    [
      "IXM",
      "Madurai",
      "Madurai Airport",
      "IN",
      9.835,
      78.093
    ],
    [
      "IXP",
      "Pathankot",
      "Pathankot Airport",
      "IN",
      32.234,
      75.634
    ],
    [
      "IXR",
      "Ranchi",
      "Birsa Munda Airport",
      "IN",
      23.314,
      85.322
    ],
    [
      "IXS",
      "Silchar",
      "Silchar Airport",
      "IN",
      24.913,
      92.979
    ],
    [
      "IXU",
      "Aurangabad",
      "Aurangabad Airport",
      "IN",
      19.863,
      75.396
    ],
    [
      "IXY",
      "Kandla",
      "Kandla Airport",
      "IN",
      23.113,
      70.1
    ],
    [
      "IXZ",
      "Port Blair",
      "Veer Savarkar International Airport / INS Utkrosh",
      "IN",
      11.64,
      92.729
    ],
    [
      "IZA",
      "Juiz de Fora",
      "Presidente Itamar Franco Airport",
      "BR",
      -21.513,
      -43.173
    ],
    [
      "IZO",
      "Izumo",
      "Izumo Enmusubi Airport",
      "JP",
      35.414,
      132.89
    ],
    [
      "IZT",
      "Ixtepec",
      "General Antonio Cárdenas Rodríguez National Airport / Ixtepec Air Base",
      "MX",
      16.446,
      -95.094
    ],
    [
      "JAC",
      "Jackson",
      "Jackson Hole Airport",
      "US",
      43.607,
      -110.738
    ],
    [
      "JAE",
      "Jaén",
      "Shumba Airport",
      "PE",
      -5.592,
      -78.774
    ],
    [
      "JAF",
      "Jaffna",
      "Jaffna International Airport",
      "LK",
      9.792,
      80.07
    ],
    [
      "JAI",
      "Jaipur",
      "Jaipur International Airport",
      "IN",
      26.824,
      75.812
    ],
    [
      "JAN",
      "Jackson",
      "Jackson-Medgar Wiley Evers International Airport",
      "US",
      32.311,
      -90.076
    ],
    [
      "JAU",
      "Jauja",
      "Francisco Carle Airport",
      "PE",
      -11.783,
      -75.473
    ],
    [
      "JAV",
      "Ilulissat",
      "Ilulissat Airport",
      "GL",
      69.246,
      -51.052
    ],
    [
      "JAX",
      "Jacksonville",
      "Jacksonville International Airport",
      "US",
      30.492,
      -81.688
    ],
    [
      "JBQ",
      "La Isabela",
      "La Isabela International Airport",
      "DO",
      18.573,
      -69.986
    ],
    [
      "JBR",
      "Jonesboro",
      "Jonesboro Municipal Airport",
      "US",
      35.832,
      -90.646
    ],
    [
      "JCL",
      "České Budějovice",
      "České Budějovice South Bohemian Airport",
      "CZ",
      48.948,
      14.428
    ],
    [
      "JDF",
      "Juiz de Fora",
      "Francisco de Assis Airport",
      "BR",
      -21.791,
      -43.386
    ],
    [
      "JDH",
      "Jodhpur",
      "Jodhpur Airport",
      "IN",
      26.251,
      73.049
    ],
    [
      "JDZ",
      "Jingdezhen",
      "Jingdezhen Luojia Airport",
      "CN",
      29.339,
      117.176
    ],
    [
      "JED",
      "Jeddah",
      "King Abdulaziz International Airport",
      "SA",
      21.68,
      39.157
    ],
    [
      "JEE",
      "Carrefour Sanon",
      "Jérémie Airport",
      "HT",
      18.663,
      -74.17
    ],
    [
      "JEG",
      "Aasiaat",
      "Aasiaat Airport",
      "GL",
      68.722,
      -52.785
    ],
    [
      "JER",
      "St. Peter",
      "Jersey Airport",
      "JE",
      49.208,
      -2.196
    ],
    [
      "JFK",
      "New York",
      "John F. Kennedy International Airport",
      "US",
      40.639,
      -73.779
    ],
    [
      "JGA",
      "Jamnagar",
      "Jamnagar Airport",
      "IN",
      22.465,
      70.013
    ],
    [
      "JGD",
      "Jiagedaqi",
      "Daxing'anling Elunchun Airport",
      "CN",
      50.371,
      124.118
    ],
    [
      "JGN",
      "Jiayuguan",
      "Jiayuguan International Airport",
      "CN",
      39.859,
      98.339
    ],
    [
      "JGS",
      "Ji'an",
      "Jinggangshan Airport",
      "CN",
      26.857,
      114.737
    ],
    [
      "JHB",
      "Johor Bahru",
      "Senai International Airport",
      "MY",
      1.641,
      103.67
    ],
    [
      "JHG",
      "Jinghong (Gasa)",
      "Xishuangbanna Gasa International Airport",
      "CN",
      21.975,
      100.762
    ],
    [
      "JHM",
      "Lahaina",
      "Kapalua Airport",
      "US",
      20.963,
      -156.673
    ],
    [
      "JHS",
      "Sisimiut",
      "Sisimiut Airport",
      "GL",
      66.951,
      -53.729
    ],
    [
      "JIB",
      "Djibouti City",
      "Djibouti-Ambouli Airport",
      "DJ",
      11.547,
      43.16
    ],
    [
      "JIC",
      "Jinchang",
      "Jinchang Jinchuan Airport",
      "CN",
      38.542,
      102.348
    ],
    [
      "JIJ",
      "Jijiga",
      "Gerad Wilwal International Airport",
      "ET",
      9.332,
      42.912
    ],
    [
      "JIM",
      "Jimma",
      "Jimma Airport",
      "ET",
      7.666,
      36.817
    ],
    [
      "JIQ",
      "Qianjiang",
      "Qianjiang Wulingshan Airport",
      "CN",
      29.513,
      108.831
    ],
    [
      "JJD",
      "Cruz",
      "Comandante Ariston Pessoa Airport",
      "BR",
      -2.906,
      -40.357
    ],
    [
      "JJN",
      "Quanzhou",
      "Quanzhou Jinjiang International Airport",
      "CN",
      24.796,
      118.589
    ],
    [
      "JJU",
      "Qaqortoq",
      "Qaqortoq Airport",
      "GL",
      60.764,
      -46.065
    ],
    [
      "JKG",
      "Jönköping",
      "Jönköping Airport",
      "SE",
      57.758,
      14.069
    ],
    [
      "JKH",
      "Chios Island",
      "Chios Island National Airport",
      "GR",
      38.343,
      26.141
    ],
    [
      "JKR",
      "Janakpur",
      "Janakpur Airport",
      "NP",
      26.709,
      85.922
    ],
    [
      "JLN",
      "Joplin",
      "Joplin Regional Airport",
      "US",
      37.152,
      -94.498
    ],
    [
      "JLR",
      "Jabalpur",
      "Jabalpur Airport",
      "IN",
      23.178,
      80.052
    ],
    [
      "JMJ",
      "Pu'er (Lancang)",
      "Lancang Jingmai Airport",
      "CN",
      22.418,
      99.784
    ],
    [
      "JMK",
      "Mykonos",
      "Mykonos Island National Airport",
      "GR",
      37.435,
      25.348
    ],
    [
      "JMS",
      "Jamestown",
      "Jamestown Regional Airport",
      "US",
      46.93,
      -98.678
    ],
    [
      "JMU",
      "Jiamusi",
      "Jiamusi Songjiang International Airport",
      "CN",
      46.843,
      130.464
    ],
    [
      "JNB",
      "Johannesburg",
      "O.R. Tambo International Airport",
      "ZA",
      -26.14,
      28.247
    ],
    [
      "JNG",
      "Jining",
      "Jining Da'an Airport",
      "CN",
      35.647,
      116.743
    ],
    [
      "JNH",
      "Xiuzhou, Hangzhou",
      "Jiaxing Nanhu Airport",
      "CN",
      30.698,
      120.663
    ],
    [
      "JNU",
      "Juneau",
      "Juneau International Airport",
      "US",
      58.355,
      -134.574
    ],
    [
      "JNZ",
      "Jinzhou (Linghai)",
      "Jinzhou Bay Airport",
      "CN",
      40.936,
      121.277
    ],
    [
      "JOE",
      "Joensuu",
      "Joensuu Airport",
      "FI",
      62.659,
      29.619
    ],
    [
      "JOG",
      "Yogyakarta",
      "Adisutjipto International Airport",
      "ID",
      -7.788,
      110.432
    ],
    [
      "JOI",
      "Joinville",
      "Lauro Carneiro de Loyola Airport",
      "BR",
      -26.225,
      -48.797
    ],
    [
      "JOL",
      "Jolo",
      "Jolo Airport",
      "PH",
      6.054,
      121.011
    ],
    [
      "JOS",
      "Jos",
      "Yakubu Gowon Airport",
      "NG",
      9.64,
      8.869
    ],
    [
      "JPA",
      "João Pessoa",
      "Presidente Castro Pinto International Airport",
      "BR",
      -7.149,
      -34.951
    ],
    [
      "JRH",
      "Jorhat",
      "Jorhat Airport",
      "IN",
      26.73,
      94.175
    ],
    [
      "JRO",
      "Arusha",
      "Kilimanjaro International Airport",
      "TZ",
      -3.427,
      37.074
    ],
    [
      "JSA",
      "Jaisalmer Airport",
      "Jaisalmer Airport",
      "IN",
      26.889,
      70.865
    ],
    [
      "JSH",
      "Crete Island",
      "Sitia Airport",
      "GR",
      35.216,
      26.101
    ],
    [
      "JSI",
      "Skiathos",
      "Skiathos Island National Airport",
      "GR",
      39.177,
      23.504
    ],
    [
      "JSJ",
      "Jiansanjiang",
      "Jiansanjiang Shidi Airport",
      "CN",
      47.108,
      132.658
    ],
    [
      "JSR",
      "Jashore (Jessore)",
      "Jessore Airport",
      "BD",
      23.184,
      89.161
    ],
    [
      "JST",
      "Johnstown",
      "John Murtha Johnstown Cambria County Airport",
      "US",
      40.316,
      -78.834
    ],
    [
      "JTC",
      "Bauru",
      "Bauru/Arealva–Moussa Nakhal Tobias State Airport",
      "BR",
      -22.161,
      -49.07
    ],
    [
      "JTR",
      "Santorini Island",
      "Santorini International Airport",
      "GR",
      36.4,
      25.479
    ],
    [
      "JUB",
      "Juba",
      "Juba International Airport",
      "SS",
      4.872,
      31.601
    ],
    [
      "JUJ",
      "San Salvador de Jujuy",
      "Gobernador Horacio Guzman International Airport",
      "AR",
      -24.393,
      -65.098
    ],
    [
      "JUL",
      "Juliaca",
      "Inca Manco Capac International Airport",
      "PE",
      -15.468,
      -70.157
    ],
    [
      "JUZ",
      "Quzhou (Kezheng)",
      "Quzhou Airport",
      "CN",
      28.966,
      118.899
    ],
    [
      "JXA",
      "Jixi",
      "Jixi Xingkaihu Airport",
      "CN",
      45.293,
      131.193
    ],
    [
      "JYV",
      "Jyväskylän Maalaiskunta",
      "Jyväskylä Airport",
      "FI",
      62.4,
      25.678
    ],
    [
      "JZH",
      "Ngawa (Songpan)",
      "Jiuzhai Huanglong Airport",
      "CN",
      32.853,
      103.682
    ],
    [
      "KAB",
      "Kariba",
      "Kariba Airport",
      "ZW",
      -16.52,
      28.885
    ],
    [
      "KAC",
      "Qamishli",
      "Qamishli International Airport",
      "SY",
      37.021,
      41.191
    ],
    [
      "KAD",
      "Kaduna",
      "Kaduna International Airport",
      "NG",
      10.696,
      7.32
    ],
    [
      "KAI",
      "Kaieteur Falls",
      "Kaieteur Airport",
      "GY",
      5.177,
      -59.489
    ],
    [
      "KAJ",
      "Kajaani",
      "Kajaani Airport",
      "FI",
      64.285,
      27.692
    ],
    [
      "KAN",
      "Kano",
      "Mallam Aminu Kano International Airport",
      "NG",
      12.046,
      8.524
    ],
    [
      "KAO",
      "Kuusamo",
      "Kuusamo Airport",
      "FI",
      65.988,
      29.239
    ],
    [
      "KAT",
      "Awanui",
      "Kaitaia Airport",
      "NZ",
      -35.07,
      173.287
    ],
    [
      "KAW",
      "Kawthoung",
      "Kawthoung Airport",
      "MM",
      10.049,
      98.538
    ],
    [
      "KBL",
      "Kabul",
      "Kabul International Airport",
      "AF",
      34.566,
      69.212
    ],
    [
      "KBR",
      "Kota Baharu",
      "Sultan Ismail Petra Airport",
      "MY",
      6.167,
      102.293
    ],
    [
      "KBV",
      "Krabi",
      "Krabi International Airport",
      "TH",
      8.096,
      98.989
    ],
    [
      "KCH",
      "Kuching",
      "Kuching International Airport",
      "MY",
      1.487,
      110.353
    ],
    [
      "KCM",
      "Kahramanmaraş",
      "Kahramanmaraş Airport",
      "TR",
      37.539,
      36.954
    ],
    [
      "KCT",
      "Galle",
      "Koggala Airport",
      "LK",
      5.994,
      80.32
    ],
    [
      "KCY",
      "Krasnoyarsk",
      "Krasnoyarsk Cheremshanka Airport",
      "RU",
      56.178,
      92.546
    ],
    [
      "KCZ",
      "Nankoku",
      "Kochi Ryoma Airport",
      "JP",
      33.545,
      133.67
    ],
    [
      "KDH",
      "Kandahar",
      "Ahmad Shah Baba International Airport",
      "AF",
      31.506,
      65.848
    ],
    [
      "KDL",
      "Kärdla",
      "Kärdla Airport",
      "EE",
      58.991,
      22.831
    ],
    [
      "KDM",
      "Huvadhu Atoll",
      "Kaadedhdhoo Airport",
      "MV",
      0.488,
      72.997
    ],
    [
      "KDO",
      "Kadhdhoo",
      "Kadhdhoo Airport",
      "MV",
      1.859,
      73.522
    ],
    [
      "KDU",
      "Skardu",
      "Skardu International Airport",
      "PK",
      35.339,
      75.539
    ],
    [
      "KEF",
      "Reykjavík",
      "Keflavik International Airport",
      "IS",
      63.985,
      -22.606
    ],
    [
      "KEJ",
      "Kemerovo",
      "Alexei Leonov Kemerovo International Airport",
      "RU",
      55.27,
      86.107
    ],
    [
      "KEM",
      "Kemi / Tornio",
      "Kemi-Tornio Airport",
      "FI",
      65.779,
      24.582
    ],
    [
      "KEP",
      "Nepalgunj",
      "Nepalgunj Airport",
      "NP",
      28.104,
      81.667
    ],
    [
      "KER",
      "Kerman",
      "Ayatollah Hashemi Rafsanjani International Airport",
      "IR",
      30.271,
      56.95
    ],
    [
      "KET",
      "Kengtung",
      "Kengtung Airport",
      "MM",
      21.302,
      99.636
    ],
    [
      "KFS",
      "Kastamonu",
      "Kastamonu Airport",
      "TR",
      41.314,
      33.796
    ],
    [
      "KGA",
      "Kananga",
      "Kananga Airport",
      "CD",
      -5.9,
      22.469
    ],
    [
      "KGC",
      "Kingscote Airport",
      "Kingscote Airport",
      "AU",
      -35.714,
      137.521
    ],
    [
      "KGD",
      "Kaliningrad",
      "Khrabrovo Airport",
      "RU",
      54.892,
      20.599
    ],
    [
      "KGF",
      "Karaganda",
      "Sary-Arka Airport",
      "KZ",
      49.671,
      73.334
    ],
    [
      "KGI",
      "Broadwood",
      "Kalgoorlie Boulder Airport",
      "AU",
      -30.792,
      121.465
    ],
    [
      "KGL",
      "Kigali",
      "Kigali International Airport",
      "RW",
      -1.969,
      30.14
    ],
    [
      "KGP",
      "Kogalym",
      "Kogalym International Airport",
      "RU",
      62.19,
      74.534
    ],
    [
      "KGS",
      "Kos Island",
      'Kos International Airport "Ippokratis"',
      "GR",
      36.795,
      27.091
    ],
    [
      "KGT",
      "Garzê (Kangding)",
      "Kangding Airport",
      "CN",
      30.142,
      101.739
    ],
    [
      "KHD",
      "Khoram Abad Airport",
      "Khoram Abad Airport",
      "IR",
      33.435,
      48.283
    ],
    [
      "KHG",
      "Kashgar",
      "Kashgar Laining International Airport",
      "CN",
      39.542,
      76.02
    ],
    [
      "KHH",
      "Kaohsiung (Xiaogang)",
      "Kaohsiung International Airport",
      "TW",
      22.577,
      120.35
    ],
    [
      "KHI",
      "Karachi",
      "Jinnah International Airport",
      "PK",
      24.907,
      67.161
    ],
    [
      "KHK",
      "Khark",
      "Khark Airport",
      "IR",
      29.261,
      50.322
    ],
    [
      "KHN",
      "Nanchang",
      "Nanchang Changbei International Airport",
      "CN",
      28.865,
      115.903
    ],
    [
      "KHS",
      "Khasab",
      "Khasab Airport",
      "OM",
      26.171,
      56.241
    ],
    [
      "KHT",
      "Khost",
      "Khost International Airport",
      "AF",
      33.285,
      69.807
    ],
    [
      "KHV",
      "Khabarovsk",
      "Khabarovsk Novy Airport",
      "RU",
      48.528,
      135.189
    ],
    [
      "KHX",
      "Kihihi",
      "Savannah Airstrip",
      "UG",
      -0.717,
      29.7
    ],
    [
      "KIH",
      "Kish Island",
      "Kish International Airport",
      "IR",
      26.525,
      53.98
    ],
    [
      "KIJ",
      "Niigata",
      "Niigata Airport",
      "JP",
      37.954,
      139.112
    ],
    [
      "KIK",
      "Kirkuk",
      "Kirkuk International Airport",
      "IQ",
      35.47,
      44.349
    ],
    [
      "KIM",
      "Kimberley",
      "Kimberley Airport",
      "ZA",
      -28.805,
      24.765
    ],
    [
      "KIN",
      "Kingston",
      "Norman Manley International Airport",
      "JM",
      17.936,
      -76.787
    ],
    [
      "KIR",
      "Farranfore",
      "Kerry Airport",
      "IE",
      52.181,
      -9.524
    ],
    [
      "KIS",
      "Kisumu",
      "Kisumu International Airport",
      "KE",
      -0.086,
      34.729
    ],
    [
      "KIX",
      "Osaka",
      "Kansai International Airport",
      "JP",
      34.427,
      135.244
    ],
    [
      "KJA",
      "Krasnoyarsk",
      "Krasnoyarsk International Airport",
      "RU",
      56.176,
      92.486
    ],
    [
      "KJB",
      "Orvakal",
      "Kurnool Airport",
      "IN",
      15.716,
      78.169
    ],
    [
      "KJH",
      "Kaili  (Huangping)",
      "Kaili Huangping Airport",
      "CN",
      26.972,
      107.988
    ],
    [
      "KJI",
      "Burqin",
      "Burqin Kanas Airport",
      "CN",
      48.222,
      86.996
    ],
    [
      "KJT",
      "Kertajati",
      "Kertajati International Airport",
      "ID",
      -6.647,
      108.166
    ],
    [
      "KKC",
      "Khon Kaen",
      "Khon Kaen Airport",
      "TH",
      16.467,
      102.784
    ],
    [
      "KKE",
      "Kerikeri",
      "Kerikeri Airport",
      "NZ",
      -35.259,
      173.913
    ],
    [
      "KKJ",
      "Kitakyushu",
      "Kitakyushu Airport",
      "JP",
      33.846,
      131.035
    ],
    [
      "KKN",
      "Kirkenes",
      "Kirkenes Airport, Høybuktmoen",
      "NO",
      69.726,
      29.891
    ],
    [
      "KKR",
      "Raitahiti",
      "Kaukura Airport",
      "PF",
      -15.663,
      -146.885
    ],
    [
      "KKS",
      "Kashan",
      "Kashan Airport",
      "IR",
      33.895,
      51.577
    ],
    [
      "KKW",
      "Kikwit",
      "Kikwit Airport",
      "CD",
      -5.036,
      18.786
    ],
    [
      "KKX",
      "Kikai",
      "Kikai Airport",
      "JP",
      28.321,
      129.928
    ],
    [
      "KLH",
      "Kolhapur",
      "Kolhapur Airport",
      "IN",
      16.665,
      74.289
    ],
    [
      "KLO",
      "Kalibo",
      "Kalibo International Airport",
      "PH",
      11.679,
      122.376
    ],
    [
      "KLR",
      "Kalmar",
      "Kalmar Airport",
      "SE",
      56.686,
      16.288
    ],
    [
      "KLU",
      "Klagenfurt am Wörthersee",
      "Klagenfurt Airport",
      "AT",
      46.643,
      14.338
    ],
    [
      "KLV",
      "Karlovy Vary",
      "Karlovy Vary Airport",
      "CZ",
      50.203,
      12.915
    ],
    [
      "KLW",
      "Klawock",
      "Klawock Airport",
      "US",
      55.579,
      -133.076
    ],
    [
      "KLX",
      "Kalamata",
      "Kalamata Airport",
      "GR",
      37.068,
      22.025
    ],
    [
      "KMA",
      "Kerema",
      "Kerema Airport",
      "PG",
      -7.964,
      145.771
    ],
    [
      "KMC",
      "King Khaled Military City",
      "King Khaled Military City Airport",
      "SA",
      27.901,
      45.528
    ],
    [
      "KME",
      "Kamembe",
      "Kamembe Airport",
      "RW",
      -2.462,
      28.908
    ],
    [
      "KMG",
      "Kunming",
      "Kunming Changshui International Airport",
      "CN",
      25.11,
      102.937
    ],
    [
      "KMI",
      "Miyazaki",
      "Miyazaki Airport",
      "JP",
      31.877,
      131.449
    ],
    [
      "KMJ",
      "Kumamoto",
      "Kumamoto Airport",
      "JP",
      32.837,
      130.855
    ],
    [
      "KMQ",
      "Kanazawa",
      "Komatsu Airport / JASDF Komatsu Air Base",
      "JP",
      36.393,
      136.407
    ],
    [
      "KMS",
      "Kumasi",
      "Prempeh I International Airport",
      "GH",
      6.715,
      -1.591
    ],
    [
      "KMW",
      "Kostroma",
      "Kostroma Sokerkino Airport",
      "RU",
      57.797,
      41.019
    ],
    [
      "KND",
      "Kindu",
      "Kindu Airport",
      "CD",
      -2.919,
      25.915
    ],
    [
      "KNG",
      "Kaimana",
      "Utarom Airport",
      "ID",
      -3.645,
      133.695
    ],
    [
      "KNH",
      "Shang-I",
      "Kinmen Airport",
      "TW",
      24.428,
      118.359
    ],
    [
      "KNO",
      "Beringin",
      "Kualanamu International Airport",
      "ID",
      3.638,
      98.871
    ],
    [
      "KNQ",
      "Koné",
      "Koné Airport",
      "NC",
      -21.054,
      164.839
    ],
    [
      "KNS",
      "King Island Airport",
      "King Island Airport",
      "AU",
      -39.877,
      143.878
    ],
    [
      "KNU",
      "Kanpur",
      "Kanpur Airport",
      "IN",
      26.404,
      80.41
    ],
    [
      "KNX",
      "Kununurra",
      "East Kimberley Regional (Kununurra) Airport",
      "AU",
      -15.778,
      128.708
    ],
    [
      "KOA",
      "Kailua-Kona",
      "Ellison Onizuka Kona International Airport at Keāhole",
      "US",
      19.739,
      -156.046
    ],
    [
      "KOE",
      "Kupang",
      "El Tari Airport",
      "ID",
      -10.172,
      123.671
    ],
    [
      "KOI",
      "Kirkwall, Orkney Islands",
      "Kirkwall Airport",
      "GB",
      58.958,
      -2.905
    ],
    [
      "KOJ",
      "Kagoshima",
      "Kagoshima Airport",
      "JP",
      31.803,
      130.719
    ],
    [
      "KOK",
      "Kokkola / Kruunupyy",
      "Kokkola-Pietarsaari Airport",
      "FI",
      63.721,
      23.143
    ],
    [
      "KOP",
      "Nakhon Phanom",
      "Nakhon Phanom Airport",
      "TH",
      17.384,
      104.643
    ],
    [
      "KOS",
      "Preah Sihanouk",
      "Sihanouk International Airport",
      "KH",
      10.571,
      103.632
    ],
    [
      "KOV",
      "Kokshetau",
      "Kokshetau International Airport",
      "KZ",
      53.329,
      69.595
    ],
    [
      "KPO",
      "Pohang",
      "Pohang Airport (G-815/K-3)",
      "KR",
      35.988,
      129.42
    ],
    [
      "KPW",
      "Keperveem",
      "Keperveem Airport",
      "RU",
      67.845,
      166.14
    ],
    [
      "KQH",
      "Ajmer (Kishangarh)",
      "Kishangarh Airport Ajmer",
      "IN",
      26.591,
      74.813
    ],
    [
      "KQT",
      "Bokhtar",
      "Bokhtar International Airport",
      "TJ",
      37.866,
      68.864
    ],
    [
      "KRF",
      "Nyland",
      "Kramfors-Sollefteå Höga Kusten Airport",
      "SE",
      63.049,
      17.769
    ],
    [
      "KRK",
      "Balice",
      "Kraków John Paul II International Airport",
      "PL",
      50.078,
      19.785
    ],
    [
      "KRL",
      "Korla",
      "Korla Licheng Airport",
      "CN",
      41.615,
      86.141
    ],
    [
      "KRN",
      "Kiruna",
      "Kiruna Airport",
      "SE",
      67.822,
      20.337
    ],
    [
      "KRO",
      "Kurgan",
      "Kurgan Airport",
      "RU",
      55.475,
      65.416
    ],
    [
      "KRP",
      "Karup",
      "Midtjyllands Airport / Air Base Karup",
      "DK",
      56.297,
      9.104
    ],
    [
      "KRR",
      "Krasnodar",
      "Krasnodar Pashkovsky International Airport",
      "RU",
      45.034,
      39.174
    ],
    [
      "KRS",
      "Kristiansand(Kjevik)",
      "Kristiansand Airport",
      "NO",
      58.204,
      8.085
    ],
    [
      "KRT",
      "Khartoum",
      "Khartoum International Airport",
      "SD",
      15.589,
      32.553
    ],
    [
      "KRW",
      "Turkmenbaşy",
      "Turkmenbaşy International Airport",
      "TM",
      40.063,
      53.005
    ],
    [
      "KSA",
      "Okat",
      "Kosrae International Airport",
      "FM",
      5.357,
      162.958
    ],
    [
      "KSC",
      "Košice",
      "Košice International Airport",
      "SK",
      48.663,
      21.241
    ],
    [
      "KSD",
      "Karlstad",
      "Karlstad Airport",
      "SE",
      59.445,
      13.337
    ],
    [
      "KSF",
      "Calden",
      "Kassel Airport",
      "DE",
      51.418,
      9.392
    ],
    [
      "KSH",
      "Kermanshah",
      "Shahid Ashrafi Esfahani Airport",
      "IR",
      34.346,
      47.158
    ],
    [
      "KSL",
      "Kassala",
      "Kassala Airport",
      "SD",
      15.387,
      36.329
    ],
    [
      "KSN",
      "Kostanay",
      "Kostanay International Airport",
      "KZ",
      53.207,
      63.55
    ],
    [
      "KSQ",
      "Karshi",
      "Karshi Airport",
      "UZ",
      38.802,
      65.773
    ],
    [
      "KSU",
      "Kvernberget",
      "Kristiansund Airport, Kvernberget",
      "NO",
      63.112,
      7.825
    ],
    [
      "KSY",
      "Kars",
      "Kars Airport",
      "TR",
      40.562,
      43.115
    ],
    [
      "KSZ",
      "Kotlas",
      "Kotlas Airport",
      "RU",
      61.236,
      46.697
    ],
    [
      "KTA",
      "Karratha",
      "Karratha Airport",
      "AU",
      -20.712,
      116.773
    ],
    [
      "KTD",
      "Kitadaitōjima",
      "Kitadaito Airport",
      "JP",
      25.945,
      131.327
    ],
    [
      "KTG",
      "Ketapang",
      "Rahadi Osman Airport",
      "ID",
      -1.817,
      109.963
    ],
    [
      "KTI",
      "Phnom Penh (Boeng Khyang)",
      "Techo International Airport",
      "KH",
      11.36,
      104.921
    ],
    [
      "KTM",
      "Kathmandu",
      "Tribhuvan International Airport",
      "NP",
      27.697,
      85.359
    ],
    [
      "KTN",
      "Ketchikan",
      "Ketchikan International Airport",
      "US",
      55.356,
      -131.714
    ],
    [
      "KTP",
      "Tinson Pen",
      "Tinson Pen Airport",
      "JM",
      17.989,
      -76.824
    ],
    [
      "KTT",
      "Kittilä",
      "Kittilä International Airport",
      "FI",
      67.701,
      24.847
    ],
    [
      "KTW",
      "Katowice",
      "Katowice Wojciech Korfanty International Airport",
      "PL",
      50.476,
      19.081
    ],
    [
      "KUA",
      "Kuantan",
      "Kuantan Airport",
      "MY",
      3.775,
      103.209
    ],
    [
      "KUF",
      "Samara",
      "Kurumoch International Airport",
      "RU",
      53.505,
      50.164
    ],
    [
      "KUH",
      "Kushiro",
      "Kushiro Airport",
      "JP",
      43.041,
      144.193
    ],
    [
      "KUL",
      "Sepang",
      "Kuala Lumpur International Airport",
      "MY",
      2.746,
      101.71
    ],
    [
      "KUM",
      "Yakushima",
      "Yakushima Airport",
      "JP",
      30.386,
      130.659
    ],
    [
      "KUN",
      "Kaunas",
      "Kaunas International Airport",
      "LT",
      54.964,
      24.086
    ],
    [
      "KUO",
      "Kuopio / Siilinjärvi",
      "Kuopio Airport",
      "FI",
      63.007,
      27.798
    ],
    [
      "KUS",
      "Kulusuk",
      "Kulusuk Airport",
      "GL",
      65.574,
      -37.124
    ],
    [
      "KUT",
      "Kopitnari",
      "David the Builder Kutaisi International Airport",
      "GE",
      42.177,
      42.485
    ],
    [
      "KUU",
      "Bhuntar",
      "Kullu Manali Airport",
      "IN",
      31.877,
      77.154
    ],
    [
      "KUV",
      "Gunsan",
      "Gunsan Airport / Gunsan Air Base",
      "KR",
      35.904,
      126.616
    ],
    [
      "KVA",
      "Kavala",
      "Kavala Alexander the Great International Airport",
      "GR",
      40.913,
      24.619
    ],
    [
      "KVG",
      "Kavieng",
      "Kavieng Airport",
      "PG",
      -2.579,
      150.808
    ],
    [
      "KVO",
      "Kraljevo",
      "Morava Airport",
      "RS",
      43.818,
      20.587
    ],
    [
      "KVX",
      "Kirov",
      "Pobedilovo Airport",
      "RU",
      58.504,
      49.348
    ],
    [
      "KWA",
      "Kwajalein",
      "Bucholz Army Air Field",
      "MH",
      8.72,
      167.732
    ],
    [
      "KWE",
      "Guiyang (Nanming)",
      "Guiyang Longdongbao International Airport",
      "CN",
      26.542,
      106.804
    ],
    [
      "KWI",
      "Kuwait City",
      "Kuwait International Airport",
      "KW",
      29.224,
      47.97
    ],
    [
      "KWJ",
      "Gwangju",
      "Gwangju Airport",
      "KR",
      35.123,
      126.805
    ],
    [
      "KWL",
      "Guilin (Lingui)",
      "Guilin Liangjiang International Airport",
      "CN",
      25.22,
      110.04
    ],
    [
      "KWM",
      "Kowanyama",
      "Kowanyama Airport",
      "AU",
      -15.485,
      141.753
    ],
    [
      "KWZ",
      "Kolwezi",
      "Kolwezi Airport",
      "CD",
      -10.766,
      25.506
    ],
    [
      "KXB",
      "Kolaka",
      "Sangia Nibandera Airport",
      "ID",
      -4.338,
      121.524
    ],
    [
      "KXK",
      "Komsomolsk-on-Amur",
      "Komsomolsk-on-Amur Airport",
      "RU",
      50.409,
      136.934
    ],
    [
      "KYA",
      "Konya",
      "Konya Airport",
      "TR",
      37.979,
      32.562
    ],
    [
      "KYD",
      "Orchid Island",
      "Lanyu Airport",
      "TW",
      22.027,
      121.535
    ],
    [
      "KYP",
      "Kyaukpyu",
      "Kyaukpyu Airport",
      "MM",
      19.426,
      93.535
    ],
    [
      "KYS",
      "Kayes",
      "Kayes Dag Dag Airport",
      "ML",
      14.483,
      -11.399
    ],
    [
      "KYZ",
      "Kyzyl",
      "Kyzyl Airport",
      "RU",
      51.669,
      94.401
    ],
    [
      "KZI",
      "Kozani",
      "Kozani National Airport Filippos",
      "GR",
      40.286,
      21.841
    ],
    [
      "KZN",
      "Kazan",
      "Kazan International Airport",
      "RU",
      55.606,
      49.279
    ],
    [
      "KZO",
      "Kyzylorda",
      "Korkyt Ata International Airport",
      "KZ",
      44.707,
      65.592
    ],
    [
      "KZR",
      "Altıntaş",
      "Zafer Airport",
      "TR",
      39.111,
      30.13
    ],
    [
      "LAE",
      "Lae",
      "Nadzab Tomodachi International Airport",
      "PG",
      -6.568,
      146.727
    ],
    [
      "LAF",
      "West Lafayette",
      "Purdue University Airport",
      "US",
      40.413,
      -86.939
    ],
    [
      "LAJ",
      "Lages",
      "Lages Airport",
      "BR",
      -27.782,
      -50.282
    ],
    [
      "LAL",
      "Lakeland",
      "Lakeland Linder International Airport",
      "US",
      27.989,
      -82.021
    ],
    [
      "LAN",
      "Lansing",
      "Capital Region International Airport",
      "US",
      42.778,
      -84.586
    ],
    [
      "LAO",
      "Laoag City",
      "Laoag International Airport",
      "PH",
      18.175,
      120.531
    ],
    [
      "LAP",
      "La Paz",
      "Manuel Márquez de León International Airport",
      "MX",
      24.072,
      -110.363
    ],
    [
      "LAQ",
      "Al Albraq",
      "Al Abraq International Airport",
      "LY",
      32.789,
      21.955
    ],
    [
      "LAR",
      "Laramie",
      "Laramie Regional Airport",
      "US",
      41.312,
      -105.675
    ],
    [
      "LAS",
      "Las Vegas",
      "Harry Reid International Airport",
      "US",
      36.083,
      -115.152
    ],
    [
      "LAU",
      "Lamu",
      "Manda Airport",
      "KE",
      -2.252,
      40.913
    ],
    [
      "LAW",
      "Lawton",
      "Lawton Fort Sill Regional Airport",
      "US",
      34.568,
      -98.417
    ],
    [
      "LAX",
      "Los Angeles",
      "Los Angeles International Airport",
      "US",
      33.943,
      -118.408
    ],
    [
      "LBA",
      "Leeds, West Yorkshire",
      "Leeds Bradford Airport",
      "GB",
      53.866,
      -1.661
    ],
    [
      "LBB",
      "Lubbock",
      "Lubbock Preston Smith International Airport",
      "US",
      33.664,
      -101.823
    ],
    [
      "LBC",
      "Lübeck",
      "Lübeck Blankensee Airport",
      "DE",
      53.805,
      10.719
    ],
    [
      "LBD",
      "Khujand",
      "Khujand International Airport",
      "TJ",
      40.215,
      69.695
    ],
    [
      "LBE",
      "Latrobe",
      "Arnold Palmer Regional Airport",
      "US",
      40.276,
      -79.405
    ],
    [
      "LBF",
      "North Platte",
      "North Platte Regional Airport Lee Bird Field",
      "US",
      41.126,
      -100.684
    ],
    [
      "LBL",
      "Liberal",
      "Liberal Mid-America Regional Airport",
      "US",
      37.044,
      -100.96
    ],
    [
      "LBS",
      "Labasa",
      "Labasa Airport",
      "FJ",
      -16.467,
      179.34
    ],
    [
      "LBU",
      "Labuan",
      "Labuan Airport",
      "MY",
      5.302,
      115.248
    ],
    [
      "LBV",
      "Libreville",
      "Libreville Leon M'ba International Airport",
      "GA",
      0.459,
      9.412
    ],
    [
      "LCA",
      "Larnaca",
      "Larnaca International Airport",
      "CY",
      34.875,
      33.625
    ],
    [
      "LCE",
      "La Ceiba",
      "Golosón International Airport",
      "HN",
      15.742,
      -86.853
    ],
    [
      "LCG",
      "Culleredo",
      "A Coruña Airport",
      "ES",
      43.302,
      -8.377
    ],
    [
      "LCH",
      "Lake Charles",
      "Lake Charles Regional Airport",
      "US",
      30.126,
      -93.223
    ],
    [
      "LCJ",
      "Łódź",
      "Łódź Władysław Reymont Airport",
      "PL",
      51.722,
      19.398
    ],
    [
      "LCK",
      "Columbus",
      "Rickenbacker International Airport",
      "US",
      39.814,
      -82.928
    ],
    [
      "LCX",
      "Longyan (Liancheng)",
      "Liancheng Guanzhishan Airport",
      "CN",
      25.676,
      116.746
    ],
    [
      "LCY",
      "London",
      "London City Airport",
      "GB",
      51.505,
      0.055
    ],
    [
      "LDB",
      "Londrina",
      "Governor José Richa Airport",
      "BR",
      -23.334,
      -51.128
    ],
    [
      "LDE",
      "Tarbes/Lourdes/Pyrénées",
      "Tarbes-Lourdes-Pyrénées Airport",
      "FR",
      43.179,
      -6e-3
    ],
    [
      "LDS",
      "Yichun",
      "Yichun Lindu Airport",
      "CN",
      47.752,
      129.019
    ],
    [
      "LDU",
      "Lahad Datu",
      "Lahad Datu Airport",
      "MY",
      5.032,
      118.324
    ],
    [
      "LDX",
      "Saint-Laurent-du-Maroni",
      "Saint-Laurent-du-Maroni Airport",
      "GF",
      5.482,
      -54.035
    ],
    [
      "LDY",
      "Derry, Derry and Strabane",
      "City of Derry Airport",
      "GB",
      55.043,
      -7.161
    ],
    [
      "LEA",
      "Exmouth",
      "Learmonth Airport",
      "AU",
      -22.235,
      114.09
    ],
    [
      "LEB",
      "Lebanon",
      "Lebanon Municipal Airport",
      "US",
      43.626,
      -72.304
    ],
    [
      "LED",
      "St. Petersburg",
      "Pulkovo Airport",
      "RU",
      59.8,
      30.263
    ],
    [
      "LEI",
      "Almería",
      "Almería Airport",
      "ES",
      36.844,
      -2.37
    ],
    [
      "LEJ",
      "Schkeuditz",
      "Leipzig/Halle Airport",
      "DE",
      51.421,
      12.233
    ],
    [
      "LEN",
      "La Virgen del Camino",
      "León Airport",
      "ES",
      42.591,
      -5.653
    ],
    [
      "LER",
      "Leinster Airport",
      "Leinster Airport",
      "AU",
      -27.843,
      120.703
    ],
    [
      "LET",
      "Leticia",
      "Alfredo Vásquez Cobo International Airport",
      "CO",
      -4.191,
      -69.942
    ],
    [
      "LEU",
      "La Seu d'Urgell Pyrenees and Andorra",
      "Pirineus - la Seu d'Urgel Airport",
      "ES",
      42.339,
      1.409
    ],
    [
      "LEX",
      "Lexington",
      "Blue Grass Airport",
      "US",
      38.035,
      -84.607
    ],
    [
      "LFM",
      "Lamerd",
      "Lamerd Airport",
      "IR",
      27.373,
      53.189
    ],
    [
      "LFQ",
      "Linfen (Yaodu)",
      "Linfen Yaodu Airport",
      "CN",
      36.133,
      111.641
    ],
    [
      "LFT",
      "Lafayette",
      "Lafayette Regional Airport",
      "US",
      30.205,
      -91.988
    ],
    [
      "LFW",
      "Lomé",
      "Lomé–Tokoin International Airport",
      "TG",
      6.166,
      1.255
    ],
    [
      "LGA",
      "New York",
      "LaGuardia Airport",
      "US",
      40.777,
      -73.873
    ],
    [
      "LGB",
      "Long Beach",
      "Long Beach International Airport",
      "US",
      33.817,
      -118.15
    ],
    [
      "LGG",
      "Grâce-Hollogne",
      "Liège Airport",
      "BE",
      50.639,
      5.444
    ],
    [
      "LGI",
      "Deadman's Cay",
      "Deadman's Cay Airport",
      "BS",
      23.179,
      -75.094
    ],
    [
      "LGK",
      "Langkawi",
      "Langkawi International Airport",
      "MY",
      6.33,
      99.729
    ],
    [
      "LGW",
      "London",
      "London Gatwick Airport",
      "GB",
      51.149,
      -0.186
    ],
    [
      "LHE",
      "Lahore",
      "Allama Iqbal International Airport",
      "PK",
      31.522,
      74.404
    ],
    [
      "LHG",
      "Lightning Ridge Airport",
      "Lightning Ridge Airport",
      "AU",
      -29.453,
      147.977
    ],
    [
      "LHL",
      "Lachin",
      "Lachin International Airport",
      "AZ",
      39.884,
      46.363
    ],
    [
      "LHR",
      "London",
      "London Heathrow Airport",
      "GB",
      51.471,
      -0.46
    ],
    [
      "LHS",
      "Las Heras",
      "Las Heras Airport",
      "AR",
      -46.539,
      -68.965
    ],
    [
      "LHW",
      "Lanzhou (Yongdeng)",
      "Lanzhou Zhongchuan International Airport",
      "CN",
      36.515,
      103.62
    ],
    [
      "LIF",
      "Lifou",
      "Lifou Airport",
      "NC",
      -20.775,
      167.239
    ],
    [
      "LIG",
      "Limoges/Bellegarde",
      "Limoges Airport",
      "FR",
      45.863,
      1.179
    ],
    [
      "LIH",
      "Lihue, Kauai",
      "Lihue Airport",
      "US",
      21.974,
      -159.337
    ],
    [
      "LIL",
      "Lesquin",
      "Lille Airport",
      "FR",
      50.567,
      3.102
    ],
    [
      "LIM",
      "Lima",
      "Jorge Chávez International Airport",
      "PE",
      -12.022,
      -77.114
    ],
    [
      "LIN",
      "Segrate (MI)",
      "Milano Linate Airport",
      "IT",
      45.445,
      9.277
    ],
    [
      "LIO",
      "Limón",
      "Limón International Airport",
      "CR",
      9.958,
      -83.022
    ],
    [
      "LIR",
      "Liberia",
      "Daniel Oduber Quirós International Airport",
      "CR",
      10.593,
      -85.544
    ],
    [
      "LIS",
      "Lisbon",
      "Lisbon Humberto Delgado Airport",
      "PT",
      38.781,
      -9.136
    ],
    [
      "LIT",
      "Little Rock",
      "Bill & Hillary Clinton National Airport/Adams Field",
      "US",
      34.729,
      -92.224
    ],
    [
      "LIW",
      "Loikaw",
      "Loikaw Airport",
      "MM",
      19.691,
      97.215
    ],
    [
      "LJG",
      "Lijiang",
      "Lijiang Sanyi International Airport",
      "CN",
      26.677,
      100.245
    ],
    [
      "LJU",
      "Zgornji Brnik",
      "Ljubljana Jože Pučnik Airport",
      "SI",
      46.224,
      14.458
    ],
    [
      "LKL",
      "Lakselv",
      "Lakselv Airport, Banak",
      "NO",
      70.069,
      24.973
    ],
    [
      "LKN",
      "Leknes",
      "Leknes Airport",
      "NO",
      68.152,
      13.609
    ],
    [
      "LKO",
      "Lucknow",
      "Chaudhary Charan Singh International Airport",
      "IN",
      26.761,
      80.889
    ],
    [
      "LLA",
      "Luleå",
      "Luleå Airport",
      "SE",
      65.544,
      22.122
    ],
    [
      "LLF",
      "Yongzhou",
      "Yongzhou Lingling Airport",
      "CN",
      26.339,
      111.61
    ],
    [
      "LLV",
      "Lüliang",
      "Lüliang Dawu Airport",
      "CN",
      37.683,
      111.143
    ],
    [
      "LLW",
      "Lumbadzi",
      "Kamuzu International Airport",
      "MW",
      -13.789,
      33.781
    ],
    [
      "LMM",
      "Los Mochis",
      "Valle del Fuerte International Airport",
      "MX",
      25.686,
      -109.081
    ],
    [
      "LMN",
      "Limbang",
      "Limbang Airport",
      "MY",
      4.808,
      115.01
    ],
    [
      "LMP",
      "Lampedusa",
      "Lampedusa Airport",
      "IT",
      35.498,
      12.618
    ],
    [
      "LNJ",
      "Lincang",
      "Lincang Boshang Airport",
      "CN",
      23.738,
      100.025
    ],
    [
      "LNK",
      "Lincoln",
      "Lincoln Airport",
      "US",
      40.845,
      -96.762
    ],
    [
      "LNL",
      "Longnan (Cheng)",
      "Longnan Chengzhou Airport",
      "CN",
      33.79,
      105.79
    ],
    [
      "LNO",
      "Leonora",
      "Leonora Airport",
      "AU",
      -28.878,
      121.315
    ],
    [
      "LNS",
      "Lancaster",
      "Lancaster Airport",
      "US",
      40.122,
      -76.296
    ],
    [
      "LNY",
      "Lanai City",
      "Lanai Airport",
      "US",
      20.786,
      -156.951
    ],
    [
      "LNZ",
      "Linz",
      "Linz-Hörsching Airport",
      "AT",
      48.235,
      14.188
    ],
    [
      "LOE",
      "Loei Airport",
      "Loei Airport",
      "TH",
      17.439,
      101.722
    ],
    [
      "LOO",
      "Laghouat",
      "Laghouat - Molay Ahmed Medeghri Airport",
      "DZ",
      33.764,
      2.928
    ],
    [
      "LOP",
      "Mataram (Pujut, Lombok Tengah)",
      "Lombok International Airport",
      "ID",
      -8.76,
      116.278
    ],
    [
      "LOS",
      "Lagos",
      "Murtala Muhammed International Airport",
      "NG",
      6.577,
      3.321
    ],
    [
      "LPA",
      "Gran Canaria Island",
      "Gran Canaria Airport",
      "ES",
      27.932,
      -15.387
    ],
    [
      "LPB",
      "La Paz / El Alto",
      "El Alto International Airport",
      "BO",
      -16.51,
      -68.189
    ],
    [
      "LPF",
      "Liupanshui (Zhongshan)",
      "Liupanshui Yuezhao Airport",
      "CN",
      26.609,
      104.979
    ],
    [
      "LPI",
      "Linköping",
      "Linköping City Airport",
      "SE",
      58.405,
      15.684
    ],
    [
      "LPL",
      "Liverpool",
      "Liverpool John Lennon Airport",
      "GB",
      53.335,
      -2.85
    ],
    [
      "LPP",
      "Lappeenranta",
      "Lappeenranta Airport",
      "FI",
      61.045,
      28.145
    ],
    [
      "LPQ",
      "Luang Phabang",
      "Luang Phabang International Airport",
      "LA",
      19.904,
      102.167
    ],
    [
      "LPT",
      "Lampang Airport",
      "Lampang Airport",
      "TH",
      18.271,
      99.504
    ],
    [
      "LRD",
      "Laredo",
      "Laredo International Airport",
      "US",
      27.544,
      -99.462
    ],
    [
      "LRE",
      "Longreach",
      "Longreach Airport",
      "AU",
      -23.432,
      144.277
    ],
    [
      "LRH",
      "La Rochelle",
      "La Rochelle Île de Ré Airport",
      "FR",
      46.179,
      -1.195
    ],
    [
      "LRM",
      "La Romana",
      "Casa De Campo International Airport",
      "DO",
      18.452,
      -68.911
    ],
    [
      "LRR",
      "Lar",
      "Lar Airport",
      "IR",
      27.675,
      54.383
    ],
    [
      "LRU",
      "Las Cruces",
      "Las Cruces International Airport",
      "US",
      32.289,
      -106.922
    ],
    [
      "LSC",
      "La Serena-Coquimbo",
      "La Florida Airport",
      "CL",
      -29.916,
      -71.2
    ],
    [
      "LSE",
      "La Crosse",
      "La Crosse Regional Airport",
      "US",
      43.879,
      -91.257
    ],
    [
      "LSG",
      "Leshan (Wutongqiao)",
      "Leshan Airport",
      "CN",
      29.439,
      103.749
    ],
    [
      "LSH",
      "Lashio",
      "Lashio Airport",
      "MM",
      22.978,
      97.752
    ],
    [
      "LSI",
      "Lerwick, Shetland",
      "Sumburgh Airport",
      "GB",
      59.879,
      -1.296
    ],
    [
      "LSP",
      "Paraguaná",
      "Josefa Camejo International Airport",
      "VE",
      11.781,
      -70.151
    ],
    [
      "LSR",
      "Kutacane",
      "Alas Leuser Airport",
      "ID",
      3.391,
      97.864
    ],
    [
      "LST",
      "Launceston (Western Junction)",
      "Launceston Airport",
      "AU",
      -41.545,
      147.211
    ],
    [
      "LSY",
      "Lismore",
      "Lismore Airport",
      "AU",
      -28.831,
      153.258
    ],
    [
      "LTD",
      "Ghadames",
      "Ghadames Airport",
      "LY",
      30.145,
      9.702
    ],
    [
      "LTI",
      "Altai",
      "Altai Airport",
      "MN",
      46.376,
      96.221
    ],
    [
      "LTM",
      "Lethem",
      "Lethem Airport",
      "GY",
      3.373,
      -59.789
    ],
    [
      "LTN",
      "Luton, Luton",
      "London Luton Airport",
      "GB",
      51.875,
      -0.368
    ],
    [
      "LTO",
      "Loreto",
      "Loreto International Airport",
      "MX",
      25.99,
      -111.348
    ],
    [
      "LTU",
      "Latur",
      "Murod Kond Airport",
      "IN",
      18.412,
      76.465
    ],
    [
      "LTX",
      "Latacunga",
      "Cotopaxi International Airport",
      "EC",
      -0.907,
      -78.616
    ],
    [
      "LUA",
      "Lukla",
      "Tenzing-Hillary Airport",
      "NP",
      27.687,
      86.729
    ],
    [
      "LUD",
      "Luderitz",
      "Luderitz Airport",
      "NA",
      -26.687,
      15.243
    ],
    [
      "LUG",
      "Agno",
      "Lugano Airport",
      "CH",
      46.004,
      8.911
    ],
    [
      "LUK",
      "Cincinnati",
      "Cincinnati Municipal Airport Lunken Field",
      "US",
      39.102,
      -84.419
    ],
    [
      "LUM",
      "Dehong (Mangshi)",
      "Dehong Mangshi International Airport",
      "CN",
      24.401,
      98.532
    ],
    [
      "LUN",
      "Lusaka",
      "Kenneth Kaunda International Airport",
      "ZM",
      -15.331,
      28.453
    ],
    [
      "LUQ",
      "San Luis",
      "Brigadier Mayor D Cesar Raul Ojeda Airport",
      "AR",
      -33.273,
      -66.356
    ],
    [
      "LUR",
      "Cape Lisburne",
      "Cape Lisburne LRRS Airport",
      "US",
      68.875,
      -166.11
    ],
    [
      "LUV",
      "Langgur",
      "Karel Sadsuitubun Airport",
      "ID",
      -5.76,
      132.759
    ],
    [
      "LUX",
      "Luxembourg",
      "Luxembourg-Findel International Airport",
      "LU",
      49.627,
      6.212
    ],
    [
      "LUZ",
      "Lublin",
      "Lublin Airport",
      "PL",
      51.24,
      22.713
    ],
    [
      "LVI",
      "Livingstone",
      "Harry Mwanga Nkumbula International Airport",
      "ZM",
      -17.822,
      25.82
    ],
    [
      "LWB",
      "Lewisburg",
      "Greenbrier Valley Airport",
      "US",
      37.858,
      -80.4
    ],
    [
      "LWN",
      "Gyumri",
      "Shirak International Airport",
      "AM",
      40.75,
      43.859
    ],
    [
      "LWS",
      "Lewiston",
      "Lewiston Nez Perce County Airport",
      "US",
      46.375,
      -117.015
    ],
    [
      "LXA",
      "Shannan (Gonggar)",
      "Lhasa Gonggar International Airport",
      "CN",
      29.298,
      90.912
    ],
    [
      "LXR",
      "Luxor",
      "Luxor International Airport",
      "EG",
      25.671,
      32.706
    ],
    [
      "LYA",
      "Luoyang (Laocheng)",
      "Luoyang Beijiao Airport",
      "CN",
      34.741,
      112.388
    ],
    [
      "LYC",
      "Lycksele",
      "Lycksele Airport",
      "SE",
      64.548,
      18.716
    ],
    [
      "LYG",
      "Lianyungang",
      "Lianyungang Huaguoshan International Airport",
      "CN",
      34.414,
      119.179
    ],
    [
      "LYH",
      "Lynchburg",
      "Lynchburg Regional Airport - Preston Glenn Field",
      "US",
      37.327,
      -79.2
    ],
    [
      "LYI",
      "Linyi (Hedong)",
      "Linyi Qiyang Airport",
      "CN",
      35.053,
      118.412
    ],
    [
      "LYP",
      "Faisalabad",
      "Faisalabad International Airport",
      "PK",
      31.365,
      72.995
    ],
    [
      "LYR",
      "Longyearbyen",
      "Svalbard Airport, Longyear",
      "NO",
      78.246,
      15.466
    ],
    [
      "LYS",
      "Colombier-Saugnieu, Rhône",
      "Lyon Saint-Exupéry Airport",
      "FR",
      45.726,
      5.09
    ],
    [
      "LZG",
      "Nanchong (Langzhong)",
      "Langzhong Gucheng Airport",
      "CN",
      31.502,
      106.034
    ],
    [
      "LZH",
      "Liuzhou (Liujiang)",
      "Liuzhou Bailian Airport / Bailian Air Base",
      "CN",
      24.207,
      109.391
    ],
    [
      "LZN",
      "Matsu (Nangan)",
      "Matsu Nangan Airport",
      "TW",
      26.16,
      119.958
    ],
    [
      "LZO",
      "Luzhou (Yunlong)",
      "Luzhou Yunlong Airport",
      "CN",
      29.03,
      105.468
    ],
    [
      "LZY",
      "Nyingchi (Mainling)",
      "Nyingchi Mainling Airport",
      "CN",
      29.303,
      94.335
    ],
    [
      "MAA",
      "Chennai",
      "Chennai International Airport",
      "IN",
      12.99,
      80.169
    ],
    [
      "MAB",
      "Marabá",
      "João Correa da Rocha Airport",
      "BR",
      -5.369,
      -49.138
    ],
    [
      "MAD",
      "Madrid",
      "Adolfo Suárez Madrid–Barajas Airport",
      "ES",
      40.493,
      -3.572
    ],
    [
      "MAF",
      "Midland",
      "Midland International Air and Space Port",
      "US",
      31.942,
      -102.202
    ],
    [
      "MAG",
      "Madang",
      "Madang Airport",
      "PG",
      -5.207,
      145.789
    ],
    [
      "MAH",
      "Mahón (Maó)",
      "Menorca Airport",
      "ES",
      39.863,
      4.219
    ],
    [
      "MAJ",
      "Majuro Atoll",
      "Marshall Islands International Airport",
      "MH",
      7.065,
      171.272
    ],
    [
      "MAK",
      "Malakal",
      "Malakal International Airport",
      "SS",
      9.559,
      31.652
    ],
    [
      "MAM",
      "Matamoros",
      "General Servando Canales International Airport",
      "MX",
      25.77,
      -97.525
    ],
    [
      "MAN",
      "Manchester, Greater Manchester",
      "Manchester Airport",
      "GB",
      53.349,
      -2.28
    ],
    [
      "MAO",
      "Manaus",
      "Eduardo Gomes International Airport",
      "BR",
      -3.039,
      -60.05
    ],
    [
      "MAQ",
      "Mae Sot Airport",
      "Mae Sot Airport",
      "TH",
      16.7,
      98.545
    ],
    [
      "MAR",
      "Maracaibo",
      "La Chinita International Airport",
      "VE",
      10.558,
      -71.729
    ],
    [
      "MAS",
      "Manus Island",
      "Momote Airport",
      "PG",
      -2.062,
      147.424
    ],
    [
      "MAU",
      "Maupiti Airport",
      "Maupiti Airport",
      "PF",
      -16.427,
      -152.244
    ],
    [
      "MAZ",
      "Mayaguez",
      "Eugenio Maria De Hostos Airport",
      "PR",
      18.256,
      -67.148
    ],
    [
      "MBA",
      "Mombasa",
      "Moi International Airport",
      "KE",
      -4.035,
      39.594
    ],
    [
      "MBD",
      "Mafeking",
      "George Dick Montshioa Airport",
      "ZA",
      -25.798,
      25.548
    ],
    [
      "MBE",
      "Monbetsu",
      "Monbetsu Airport",
      "JP",
      44.304,
      143.404
    ],
    [
      "MBI",
      "Mbeya",
      "Songwe Airport",
      "TZ",
      -8.92,
      33.274
    ],
    [
      "MBJ",
      "Montego Bay",
      "Sangster International Airport",
      "JM",
      18.503,
      -77.913
    ],
    [
      "MBS",
      "Freeland",
      "MBS International Airport",
      "US",
      43.533,
      -84.083
    ],
    [
      "MBT",
      "Masbate",
      "Moises R. Espinosa Airport",
      "PH",
      12.37,
      123.63
    ],
    [
      "MBW",
      "Melbourne",
      "Melbourne Moorabbin Airport",
      "AU",
      -37.978,
      145.1
    ],
    [
      "MBX",
      "Maribor",
      "Maribor Edvard Rusjan Airport",
      "SI",
      46.48,
      15.686
    ],
    [
      "MCE",
      "Merced",
      "Merced Regional Macready Field",
      "US",
      37.285,
      -120.514
    ],
    [
      "MCG",
      "McGrath",
      "McGrath Airport",
      "US",
      62.953,
      -155.606
    ],
    [
      "MCI",
      "Kansas City",
      "Kansas City International Airport",
      "US",
      39.302,
      -94.714
    ],
    [
      "MCK",
      "McCook",
      "McCook Ben Nelson Regional Airport",
      "US",
      40.208,
      -100.593
    ],
    [
      "MCN",
      "Macon",
      "Middle Georgia Regional Airport",
      "US",
      32.693,
      -83.649
    ],
    [
      "MCO",
      "Orlando",
      "Orlando International Airport",
      "US",
      28.429,
      -81.309
    ],
    [
      "MCP",
      "Macapá",
      "Macapá - Alberto Alcolumbre International Airport",
      "BR",
      0.051,
      -51.072
    ],
    [
      "MCT",
      "Muscat/Seeb",
      "Muscat International Airport",
      "OM",
      23.6,
      58.285
    ],
    [
      "MCW",
      "Mason City",
      "Mason City Municipal Airport",
      "US",
      43.16,
      -93.33
    ],
    [
      "MCX",
      "Makhachkala",
      "Makhachkala Uytash International Airport",
      "RU",
      42.817,
      47.652
    ],
    [
      "MCY",
      "Maroochydore",
      "Sunshine Coast Airport",
      "AU",
      -26.593,
      153.083
    ],
    [
      "MCZ",
      "Maceió",
      "Zumbi dos Palmares International Airport",
      "BR",
      -9.513,
      -35.792
    ],
    [
      "MDC",
      "Manado",
      "Sam Ratulangi International Airport",
      "ID",
      1.549,
      124.926
    ],
    [
      "MDE",
      "Medellín",
      "Jose Maria Córdova International Airport",
      "CO",
      6.165,
      -75.423
    ],
    [
      "MDG",
      "Mudanjiang",
      "Mudanjiang Hailang International Airport",
      "CN",
      44.525,
      129.569
    ],
    [
      "MDI",
      "Makurdi",
      "Makurdi Airport",
      "NG",
      7.704,
      8.614
    ],
    [
      "MDK",
      "Mbandaka",
      "Mbandaka Airport",
      "CD",
      0.023,
      18.289
    ],
    [
      "MDL",
      "Mandalay",
      "Mandalay International Airport",
      "MM",
      21.702,
      95.978
    ],
    [
      "MDQ",
      "Mar del Plata",
      "Ástor Piazzola International Airport",
      "AR",
      -37.934,
      -57.573
    ],
    [
      "MDT",
      "Harrisburg",
      "Harrisburg International Airport",
      "US",
      40.193,
      -76.762
    ],
    [
      "MDU",
      "Mendi",
      "Mendi Airport",
      "PG",
      -6.148,
      143.657
    ],
    [
      "MDW",
      "Chicago",
      "Chicago Midway International Airport",
      "US",
      41.786,
      -87.752
    ],
    [
      "MDZ",
      "Mendoza",
      "Governor Francisco Gabrielli International Airport",
      "AR",
      -32.832,
      -68.793
    ],
    [
      "MEB",
      "Essendon Fields",
      "Melbourne Essendon Airport",
      "AU",
      -37.728,
      144.902
    ],
    [
      "MEC",
      "Manta",
      "Eloy Alfaro International Airport",
      "EC",
      -0.946,
      -80.679
    ],
    [
      "MED",
      "Medina",
      "Prince Mohammad Bin Abdulaziz Airport",
      "SA",
      24.553,
      39.705
    ],
    [
      "MEE",
      "Maré",
      "Maré Airport",
      "NC",
      -21.482,
      168.038
    ],
    [
      "MEG",
      "Malanje",
      "Malanje Airport",
      "AO",
      -9.525,
      16.312
    ],
    [
      "MEH",
      "Mehamn",
      "Mehamn Airport",
      "NO",
      71.03,
      27.827
    ],
    [
      "MEI",
      "Meridian",
      "Key Field / Meridian Regional Airport",
      "US",
      32.333,
      -88.752
    ],
    [
      "MEL",
      "Melbourne",
      "Melbourne Airport",
      "AU",
      -37.671,
      144.838
    ],
    [
      "MEM",
      "Memphis",
      "Frederick W. Smith International Airport",
      "US",
      35.044,
      -89.976
    ],
    [
      "MEQ",
      "Kuala Pesisir",
      "Cut Nyak Dhien Airport",
      "ID",
      4.041,
      96.253
    ],
    [
      "MEX",
      "Mexico City",
      "Mexico City Benito Juárez International Airport",
      "MX",
      19.436,
      -99.07
    ],
    [
      "MFE",
      "McAllen",
      "McAllen Miller International Airport",
      "US",
      26.176,
      -98.238
    ],
    [
      "MFK",
      "Matsu (Beigan)",
      "Matsu Beigan Airport",
      "TW",
      26.224,
      120.003
    ],
    [
      "MFM",
      "Nossa Senhora do Carmo",
      "Macau International Airport",
      "MO",
      22.15,
      113.592
    ],
    [
      "MFR",
      "Medford",
      "Rogue Valley International-Medford Airport",
      "US",
      42.374,
      -122.873
    ],
    [
      "MFU",
      "Mfuwe",
      "Mfuwe International Airport",
      "ZM",
      -13.259,
      31.937
    ],
    [
      "MGA",
      "Managua",
      "Augusto C. Sandino (Managua) International Airport",
      "NI",
      12.142,
      -86.168
    ],
    [
      "MGB",
      "Mount Gambier",
      "Mount Gambier Airport",
      "AU",
      -37.744,
      140.781
    ],
    [
      "MGC",
      "Michigan City",
      "Michigan City Municipal Airport",
      "US",
      41.703,
      -86.821
    ],
    [
      "MGF",
      "Maringá",
      "Regional de Maringá - Sílvio Name Júnior Airport",
      "BR",
      -23.476,
      -52.016
    ],
    [
      "MGH",
      "Margate",
      "Margate Airport",
      "ZA",
      -30.857,
      30.343
    ],
    [
      "MGM",
      "Montgomery",
      "Montgomery Regional (Dannelly Field) Airport",
      "US",
      32.301,
      -86.394
    ],
    [
      "MGQ",
      "Mogadishu",
      "Aden Adde International Airport",
      "SO",
      2.014,
      45.305
    ],
    [
      "MGW",
      "Morgantown",
      "Morgantown Municipal Airport Walter L. (Bill) Hart Field",
      "US",
      39.643,
      -79.918
    ],
    [
      "MGZ",
      "Mkeik",
      "Myeik Airport",
      "MM",
      12.44,
      98.621
    ],
    [
      "MHD",
      "Mashhad",
      "Mashhad International Airport",
      "IR",
      36.235,
      59.643
    ],
    [
      "MHG",
      "Mannheim",
      "Mannheim-City Airport",
      "DE",
      49.473,
      8.514
    ],
    [
      "MHH",
      "Marsh Harbour",
      "Leonard M. Thompson International Airport",
      "BS",
      26.511,
      -77.084
    ],
    [
      "MHK",
      "Manhattan",
      "Manhattan Regional Airport",
      "US",
      39.141,
      -96.671
    ],
    [
      "MHQ",
      "Mariehamn",
      "Mariehamn Airport",
      "FI",
      60.122,
      19.898
    ],
    [
      "MHT",
      "Manchester",
      "Manchester-Boston Regional Airport",
      "US",
      42.933,
      -71.436
    ],
    [
      "MHU",
      "Mount Hotham",
      "Mount Hotham Airport",
      "AU",
      -37.048,
      147.334
    ],
    [
      "MIA",
      "Miami",
      "Miami International Airport",
      "US",
      25.796,
      -80.29
    ],
    [
      "MID",
      "Mérida",
      "Manuel Crescencio Rejón International Airport",
      "MX",
      20.93,
      -89.645
    ],
    [
      "MIG",
      "Mianyang (Fucheng)",
      "Mianyang Nanjiao Airport",
      "CN",
      31.428,
      104.741
    ],
    [
      "MII",
      "Marília",
      "Frank Miloye Milenkowichi–Marília State Airport",
      "BR",
      -22.197,
      -49.926
    ],
    [
      "MIM",
      "Merimbula",
      "Merimbula Airport",
      "AU",
      -36.909,
      149.901
    ],
    [
      "MIR",
      "Monastir",
      "Monastir Habib Bourguiba International Airport",
      "TN",
      35.758,
      10.755
    ],
    [
      "MIU",
      "Maiduguri",
      "Maiduguri International Airport",
      "NG",
      11.854,
      13.081
    ],
    [
      "MJF",
      "Mosjøen",
      "Mosjøen Airport, Kjærstad",
      "NO",
      65.784,
      13.215
    ],
    [
      "MJI",
      "Tripoli",
      "Mitiga International Airport",
      "LY",
      32.892,
      13.288
    ],
    [
      "MJK",
      "Denham",
      "Shark Bay Airport",
      "AU",
      -25.897,
      113.576
    ],
    [
      "MJM",
      "Mbuji Mayi",
      "Mbuji Mayi Airport",
      "CD",
      -6.121,
      23.569
    ],
    [
      "MJN",
      "Mahajanga",
      "Amborovy Airport",
      "MG",
      -15.667,
      46.351
    ],
    [
      "MJT",
      "Mytilene",
      "Mytilene International Airport",
      "GR",
      39.057,
      26.599
    ],
    [
      "MJZ",
      "Mirny",
      "Mirny Airport",
      "RU",
      62.535,
      114.039
    ],
    [
      "MKE",
      "Milwaukee",
      "General Mitchell International Airport",
      "US",
      42.947,
      -87.897
    ],
    [
      "MKG",
      "Muskegon",
      "Muskegon County Airport",
      "US",
      43.169,
      -86.238
    ],
    [
      "MKK",
      "Kaunakakai",
      "Molokai Airport",
      "US",
      21.153,
      -157.096
    ],
    [
      "MKL",
      "Jackson",
      "McKellar-Sipes Regional Airport",
      "US",
      35.6,
      -88.916
    ],
    [
      "MKM",
      "Mukah",
      "Mukah Airport",
      "MY",
      2.882,
      112.043
    ],
    [
      "MKP",
      "Makemo",
      "Makemo Airport",
      "PF",
      -16.584,
      -143.658
    ],
    [
      "MKQ",
      "Merauke",
      "Mopah International Airport",
      "ID",
      -8.524,
      140.42
    ],
    [
      "MKR",
      "Meekatharra Airport",
      "Meekatharra Airport",
      "AU",
      -26.612,
      118.548
    ],
    [
      "MKU",
      "Makokou",
      "Makokou Airport",
      "GA",
      0.579,
      12.891
    ],
    [
      "MKW",
      "Manokwari",
      "Rendani Airport",
      "ID",
      -0.892,
      134.049
    ],
    [
      "MKY",
      "Mackay",
      "Mackay Airport",
      "AU",
      -21.171,
      149.183
    ],
    [
      "MKZ",
      "Malacca",
      "Malacca International Airport",
      "MY",
      2.266,
      102.253
    ],
    [
      "MLA",
      "Valletta",
      "Malta International Airport",
      "MT",
      35.846,
      14.492
    ],
    [
      "MLB",
      "Melbourne",
      "Melbourne Orlando International Airport",
      "US",
      28.102,
      -80.641
    ],
    [
      "MLE",
      "Malé",
      "Velana International Airport",
      "MV",
      4.192,
      73.529
    ],
    [
      "MLG",
      "Malang",
      "Abdul Rachman Saleh Airport",
      "ID",
      -7.929,
      112.714
    ],
    [
      "MLI",
      "Moline",
      "Quad City International Airport",
      "US",
      41.449,
      -90.507
    ],
    [
      "MLM",
      "Morelia",
      "General Francisco J. Mujica International Airport",
      "MX",
      19.85,
      -101.025
    ],
    [
      "MLN",
      "Melilla",
      "Melilla Airport",
      "ES",
      35.28,
      -2.956
    ],
    [
      "MLU",
      "Monroe",
      "Monroe Regional Airport",
      "US",
      32.511,
      -92.038
    ],
    [
      "MLW",
      "Monrovia",
      "Spriggs Payne Airport",
      "LR",
      6.289,
      -10.759
    ],
    [
      "MLX",
      "Malatya",
      "Malatya Erhaç Airport",
      "TR",
      38.435,
      38.091
    ],
    [
      "MMB",
      "Ōzora",
      "Memanbetsu Airport",
      "JP",
      43.881,
      144.164
    ],
    [
      "MMD",
      "Minamidaito",
      "Minamidaito Airport",
      "JP",
      25.846,
      131.263
    ],
    [
      "MME",
      "Darlington, Durham",
      "Teesside International Airport",
      "GB",
      54.509,
      -1.429
    ],
    [
      "MMG",
      "Mount Magnet Airport",
      "Mount Magnet Airport",
      "AU",
      -28.116,
      117.842
    ],
    [
      "MMH",
      "Mammoth Lakes",
      "Mammoth Yosemite Airport",
      "US",
      37.625,
      -118.843
    ],
    [
      "MMJ",
      "Matsumoto",
      "Shinshu-Matsumoto Airport",
      "JP",
      36.167,
      137.923
    ],
    [
      "MMK",
      "Murmansk",
      "Emperor Nicholas II Murmansk Airport",
      "RU",
      68.782,
      32.751
    ],
    [
      "MMO",
      "Vila do Maio",
      "Maio Airport",
      "CV",
      15.156,
      -23.214
    ],
    [
      "MMX",
      "Malmö",
      "Malmö Sturup Airport",
      "SE",
      55.536,
      13.376
    ],
    [
      "MMY",
      "Miyakojima",
      "Miyako Airport",
      "JP",
      24.783,
      125.295
    ],
    [
      "MNC",
      "Nacala",
      "Nacala International Airport",
      "MZ",
      -14.488,
      40.712
    ],
    [
      "MNG",
      "Maningrida",
      "Maningrida Airport",
      "AU",
      -12.056,
      134.234
    ],
    [
      "MNI",
      "Gerald's Park",
      "John A. Osborne Airport",
      "MS",
      16.792,
      -62.193
    ],
    [
      "MNJ",
      "Mananjary",
      "Mananjary Airport",
      "MG",
      -21.202,
      48.358
    ],
    [
      "MNL",
      "Manila (Pasay)",
      "Ninoy Aquino International Airport",
      "PH",
      14.509,
      121.02
    ],
    [
      "MNX",
      "Manicoré",
      "Manicoré Airport",
      "BR",
      -5.811,
      -61.278
    ],
    [
      "MOB",
      "Mobile",
      "Mobile Regional Airport",
      "US",
      30.691,
      -88.243
    ],
    [
      "MOC",
      "Montes Claros",
      "Mário Ribeiro Airport",
      "BR",
      -16.707,
      -43.819
    ],
    [
      "MOG",
      "Mong Hsat",
      "Mong Hsat Airport",
      "MM",
      20.517,
      99.257
    ],
    [
      "MOL",
      "Årø",
      "Molde Airport, Årø",
      "NO",
      62.745,
      7.263
    ],
    [
      "MOQ",
      "Morondava",
      "Morondava Airport",
      "MG",
      -20.285,
      44.318
    ],
    [
      "MOT",
      "Minot",
      "Minot International Airport",
      "US",
      48.258,
      -101.279
    ],
    [
      "MOV",
      "Moranbah",
      "Moranbah Airport",
      "AU",
      -22.058,
      148.077
    ],
    [
      "MOZ",
      "Moorea-Maiao",
      "Moorea Temae Airport",
      "PF",
      -17.49,
      -149.762
    ],
    [
      "MPA",
      "Mpacha",
      "Katima Mulilo Airport",
      "NA",
      -17.634,
      24.177
    ],
    [
      "MPH",
      "Caticlan",
      "Godofredo P. Ramos Airport",
      "PH",
      11.925,
      121.954
    ],
    [
      "MPL",
      "Montpellier/Méditerranée",
      "Montpellier-Méditerranée Airport",
      "FR",
      43.576,
      3.963
    ],
    [
      "MPM",
      "Maputo",
      "Maputo Airport",
      "MZ",
      -25.921,
      32.573
    ],
    [
      "MPN",
      "Mount Pleasant",
      "Mount Pleasant Airport / RAF Mount Pleasant",
      "FK",
      -51.823,
      -58.446
    ],
    [
      "MPY",
      "Maripasoula",
      "Maripasoula Airport",
      "GF",
      3.656,
      -54.039
    ],
    [
      "MQF",
      "Magnitogorsk",
      "Magnitogorsk International Airport",
      "RU",
      53.392,
      58.755
    ],
    [
      "MQJ",
      "Khonuu",
      "Moma Airport",
      "RU",
      66.451,
      143.262
    ],
    [
      "MQL",
      "Mildura",
      "Mildura Airport",
      "AU",
      -34.229,
      142.086
    ],
    [
      "MQM",
      "Mardin",
      "Mardin Airport",
      "TR",
      37.223,
      40.632
    ],
    [
      "MQN",
      "Mo i Rana",
      "Mo i Rana Airport, Røssvoll",
      "NO",
      66.364,
      14.301
    ],
    [
      "MQP",
      "Mbombela",
      "Kruger Mpumalanga International Airport",
      "ZA",
      -25.383,
      31.105
    ],
    [
      "MQS",
      "Lovell",
      "Mustique Airport",
      "VC",
      12.888,
      -61.18
    ],
    [
      "MQT",
      "Gwinn",
      "Marquette Sawyer Regional Airport",
      "US",
      46.351,
      -87.396
    ],
    [
      "MQX",
      "Mekele",
      "Mekele Alula Aba Nega Airport",
      "ET",
      13.467,
      39.534
    ],
    [
      "MRE",
      "Serena",
      "Mara Serena Lodge Airstrip",
      "KE",
      -1.405,
      35.008
    ],
    [
      "MRI",
      "Anchorage",
      "Merrill Field",
      "US",
      61.213,
      -149.844
    ],
    [
      "MRS",
      "Marignane, Bouches-du-Rhône",
      "Marseille Provence Airport",
      "FR",
      43.438,
      5.213
    ],
    [
      "MRU",
      "Plaine Magnien",
      "Sir Seewoosagur Ramgoolam International Airport",
      "MU",
      -20.43,
      57.684
    ],
    [
      "MRV",
      "Mineralnyye Vody",
      "Mineralnye Vody Airport",
      "RU",
      44.225,
      43.082
    ],
    [
      "MRX",
      "Mahshahr",
      "Mahshahr Airport",
      "IR",
      30.556,
      49.152
    ],
    [
      "MRY",
      "Monterey",
      "Monterey Regional Airport",
      "US",
      36.587,
      -121.844
    ],
    [
      "MRZ",
      "Moree",
      "Moree Airport",
      "AU",
      -29.499,
      149.845
    ],
    [
      "MSJ",
      "Misawa",
      "Misawa Airport / Misawa Air Base",
      "JP",
      40.703,
      141.368
    ],
    [
      "MSL",
      "Muscle Shoals",
      "Northwest Alabama Regional Airport",
      "US",
      34.745,
      -87.613
    ],
    [
      "MSN",
      "Madison",
      "Dane County Regional Truax Field",
      "US",
      43.14,
      -89.338
    ],
    [
      "MSO",
      "Missoula",
      "Missoula Montana Airport",
      "US",
      46.916,
      -114.091
    ],
    [
      "MSP",
      "Minneapolis",
      "Minneapolis–Saint Paul International Airport / Wold–Chamberlain Field",
      "US",
      44.88,
      -93.222
    ],
    [
      "MSQ",
      "Minsk",
      "Minsk National Airport",
      "BY",
      53.888,
      28.04
    ],
    [
      "MSR",
      "Muş",
      "Muş Airport",
      "TR",
      38.748,
      41.661
    ],
    [
      "MSS",
      "Massena",
      "Massena International Airport Richards Field",
      "US",
      44.936,
      -74.844
    ],
    [
      "MST",
      "Maastricht",
      "Maastricht Aachen Airport",
      "NL",
      50.911,
      5.769
    ],
    [
      "MSU",
      "Maseru(Mazenod)",
      "Moshoeshoe I International Airport",
      "LS",
      -29.456,
      27.554
    ],
    [
      "MSY",
      "New Orleans",
      "Louis Armstrong New Orleans International Airport",
      "US",
      29.993,
      -90.265
    ],
    [
      "MSZ",
      "Moçâmedes",
      "Welwitschia Mirabilis International Airport",
      "AO",
      -15.261,
      12.147
    ],
    [
      "MTJ",
      "Montrose",
      "Montrose Regional Airport",
      "US",
      38.51,
      -107.894
    ],
    [
      "MTR",
      "Montería",
      "Los Garzones Airport",
      "CO",
      8.824,
      -75.826
    ],
    [
      "MTT",
      "Cosoleacaque",
      "Minatitlán/Coatzacoalcos International Airport",
      "MX",
      18.103,
      -94.581
    ],
    [
      "MTY",
      "Monterrey",
      "Monterrey International Airport",
      "MX",
      25.779,
      -100.107
    ],
    [
      "MUA",
      "Munda",
      "Munda Airport",
      "SB",
      -8.328,
      157.263
    ],
    [
      "MUB",
      "Maun",
      "Maun International Airport",
      "BW",
      -19.97,
      23.431
    ],
    [
      "MUC",
      "Munich",
      "Munich Airport",
      "DE",
      48.354,
      11.786
    ],
    [
      "MUE",
      "Waimea (Kamuela)",
      "Waimea Kohala Airport",
      "US",
      20.001,
      -155.668
    ],
    [
      "MUH",
      "Marsa Matruh",
      "Mersa Matruh International Airport",
      "EG",
      31.324,
      27.222
    ],
    [
      "MUN",
      "Maturín",
      "José Tadeo Monagas International Airport",
      "VE",
      9.749,
      -63.153
    ],
    [
      "MUR",
      "Marudi",
      "Marudi Airport",
      "MY",
      4.179,
      114.33
    ],
    [
      "MUX",
      "Multan",
      "Multan International Airport",
      "PK",
      30.203,
      71.419
    ],
    [
      "MVB",
      "Franceville",
      "M'Vengue El Hadj Omar Bongo Ondimba International Airport",
      "GA",
      -1.656,
      13.438
    ],
    [
      "MVD",
      "Ciudad de la Costa",
      "Carrasco General Cesáreo L. Berisso International Airport",
      "UY",
      -34.836,
      -56.026
    ],
    [
      "MVF",
      "Mossoró",
      "Dix-Sept Rosado Airport",
      "BR",
      -5.202,
      -37.364
    ],
    [
      "MVP",
      "Mitú",
      "Fabio Alberto Leon Bentley Airport",
      "CO",
      1.254,
      -70.234
    ],
    [
      "MVQ",
      "Mogilev",
      "Mogilev Airport",
      "BY",
      53.955,
      30.095
    ],
    [
      "MVR",
      "Maroua",
      "Salak Airport",
      "CM",
      10.451,
      14.257
    ],
    [
      "MVT",
      "Mataiva Airport",
      "Mataiva Airport",
      "PF",
      -14.873,
      -148.714
    ],
    [
      "MWA",
      "Marion",
      "Veterans Airport of Southern Illinois",
      "US",
      37.751,
      -89.017
    ],
    [
      "MWL",
      "Mineral Wells",
      "Mineral Wells Regional Airport",
      "US",
      32.782,
      -98.06
    ],
    [
      "MWX",
      "Muan (Piseo-ri)",
      "Muan International Airport",
      "KR",
      34.991,
      126.383
    ],
    [
      "MWZ",
      "Mwanza",
      "Mwanza International Airport",
      "TZ",
      -2.447,
      32.936
    ],
    [
      "MXL",
      "Mexicali",
      "General Rodolfo Sánchez Taboada International Airport",
      "MX",
      32.631,
      -115.243
    ],
    [
      "MXP",
      "Ferno (VA)",
      "Milan Malpensa International Airport",
      "IT",
      45.631,
      8.728
    ],
    [
      "MXV",
      "Mörön",
      "Mörön Airport",
      "MN",
      49.664,
      100.1
    ],
    [
      "MXX",
      "Mora",
      "Mora Airport",
      "SE",
      60.958,
      14.511
    ],
    [
      "MYA",
      "Moruya",
      "Moruya Airport",
      "AU",
      -35.898,
      150.144
    ],
    [
      "MYD",
      "Malindi",
      "Malindi International Airport",
      "KE",
      -3.229,
      40.102
    ],
    [
      "MYE",
      "Miyakejima",
      "Miyakejima Airport",
      "JP",
      34.074,
      139.56
    ],
    [
      "MYG",
      "Abraham Bay Settlement",
      "Mayaguana Airport",
      "BS",
      22.379,
      -73.013
    ],
    [
      "MYJ",
      "Matsuyama",
      "Matsuyama Airport",
      "JP",
      33.827,
      132.7
    ],
    [
      "MYL",
      "McCall",
      "McCall Municipal Airport",
      "US",
      44.889,
      -116.101
    ],
    [
      "MYP",
      "Mary",
      "Mary International Airport",
      "TM",
      37.624,
      61.896
    ],
    [
      "MYQ",
      "Mysore",
      "Mysore Airport",
      "IN",
      12.23,
      76.654
    ],
    [
      "MYR",
      "Myrtle Beach",
      "Myrtle Beach International Airport",
      "US",
      33.68,
      -78.928
    ],
    [
      "MYT",
      "Myitkyina",
      "Myitkyina Airport",
      "MM",
      25.384,
      97.352
    ],
    [
      "MYU",
      "Mekoryuk",
      "Mekoryuk Airport",
      "US",
      60.372,
      -166.27
    ],
    [
      "MYW",
      "Mtwara",
      "Mtwara Airport",
      "TZ",
      -10.336,
      40.182
    ],
    [
      "MYY",
      "Miri",
      "Miri Airport",
      "MY",
      4.322,
      113.987
    ],
    [
      "MZG",
      "Huxi",
      "Penghu Magong Airport",
      "TW",
      23.569,
      119.628
    ],
    [
      "MZH",
      "Amasya",
      "Amasya Merzifon Airport",
      "TR",
      40.829,
      35.522
    ],
    [
      "MZI",
      "Sévaré",
      "Mopti Airport",
      "ML",
      14.513,
      -4.08
    ],
    [
      "MZL",
      "Manizales",
      "La Nubia Airport",
      "CO",
      5.03,
      -75.465
    ],
    [
      "MZO",
      "Manzanillo",
      "Sierra Maestra International Airport",
      "CU",
      20.289,
      -77.088
    ],
    [
      "MZQ",
      "Mkuze",
      "Mkuze Airport",
      "ZA",
      -27.626,
      32.044
    ],
    [
      "MZR",
      "Mazar-i-Sharif",
      "Mazar-i-Sharif International Airport",
      "AF",
      36.704,
      67.21
    ],
    [
      "MZS",
      "Moradabad",
      "Moradabad Airport",
      "IN",
      28.817,
      78.922
    ],
    [
      "MZT",
      "Mazatlàn",
      "General Rafael Buelna International Airport",
      "MX",
      23.163,
      -106.265
    ],
    [
      "MZV",
      "Mulu",
      "Mulu Airport",
      "MY",
      4.048,
      114.805
    ],
    [
      "MZW",
      "Mecheria",
      "Mecheria Airport",
      "DZ",
      33.536,
      -0.242
    ],
    [
      "NAA",
      "Narrabri",
      "Narrabri Airport",
      "AU",
      -30.319,
      149.827
    ],
    [
      "NAG",
      "Nagpur",
      "Dr. Babasaheb Ambedkar International Airport",
      "IN",
      21.092,
      79.047
    ],
    [
      "NAH",
      "Tabukan Utara, Sangihe Islands",
      "Naha Airport",
      "ID",
      3.685,
      125.527
    ],
    [
      "NAJ",
      "Nakhchivan",
      "Nakhchivan International Airport",
      "AZ",
      39.189,
      45.458
    ],
    [
      "NAL",
      "Nalchik",
      "Nalchik Airport",
      "RU",
      43.513,
      43.637
    ],
    [
      "NAM",
      "Namniwel",
      "Namniwel Airport",
      "ID",
      -3.143,
      126.976
    ],
    [
      "NAN",
      "Nadi",
      "Nadi International Airport",
      "FJ",
      -17.762,
      177.438
    ],
    [
      "NAP",
      "Napoli",
      "Naples International Airport",
      "IT",
      40.886,
      14.291
    ],
    [
      "NAQ",
      "Qaanaaq",
      "Qaanaaq Airport",
      "GL",
      77.489,
      -69.389
    ],
    [
      "NAS",
      "Nassau",
      "Lynden Pindling International Airport",
      "BS",
      25.039,
      -77.466
    ],
    [
      "NAT",
      "Natal",
      "Rio Grande do Norte/São Gonçalo do Amarante–Governador Aluízio Alves International Airport",
      "BR",
      -5.77,
      -35.367
    ],
    [
      "NAV",
      "Nevşehir",
      "Nevşehir Kapadokya Airport",
      "TR",
      38.772,
      34.535
    ],
    [
      "NAW",
      "Narathiwat Airport",
      "Narathiwat Airport",
      "TH",
      6.52,
      101.743
    ],
    [
      "NBC",
      "Nizhnekamsk",
      "Begishevo Airport",
      "RU",
      55.565,
      52.092
    ],
    [
      "NBE",
      "Enfidha",
      "Enfidha - Hammamet International Airport",
      "TN",
      36.076,
      10.439
    ],
    [
      "NBJ",
      "Luanda (Ícolo e Bengo)",
      "Dr. Antonio Agostinho Neto International Airport",
      "AO",
      -9.051,
      13.499
    ],
    [
      "NBO",
      "Nairobi",
      "Jomo Kenyatta International Airport",
      "KE",
      -1.319,
      36.928
    ],
    [
      "NBS",
      "Baishan",
      "Changbaishan Airport",
      "CN",
      42.067,
      127.602
    ],
    [
      "NCA",
      "North Caicos",
      "North Caicos Airport",
      "TC",
      21.916,
      -71.943
    ],
    [
      "NCE",
      "Nice, Alpes-Maritimes",
      "Nice-Côte d'Azur Airport",
      "FR",
      43.658,
      7.216
    ],
    [
      "NCL",
      "Newcastle upon Tyne, Tyne and Wear",
      "Newcastle International Airport",
      "GB",
      55.038,
      -1.69
    ],
    [
      "NCU",
      "Nukus",
      "Nukus International Airport",
      "UZ",
      42.488,
      59.623
    ],
    [
      "NCY",
      "Annecy",
      "Annecy Meythet airport",
      "FR",
      45.929,
      6.099
    ],
    [
      "NDB",
      "Nouadhibou",
      "Nouadhibou International Airport",
      "MR",
      20.932,
      -17.03
    ],
    [
      "NDC",
      "Nanded",
      "Nanded Airport",
      "IN",
      19.183,
      77.317
    ],
    [
      "NDG",
      "Qiqihar",
      "Qiqihar Sanjiazi Airport",
      "CN",
      47.23,
      123.914
    ],
    [
      "NDJ",
      "N'Djamena",
      "N'Djamena International Airport",
      "TD",
      12.134,
      15.034
    ],
    [
      "NDR",
      "Al Aaroui",
      "Nador Al Aaroui International Airport",
      "MA",
      34.989,
      -3.028
    ],
    [
      "NDU",
      "Rundu",
      "Rundu Airport",
      "NA",
      -17.956,
      19.719
    ],
    [
      "NEC",
      "Necochea",
      "Necochea Airport",
      "AR",
      -38.491,
      -58.816
    ],
    [
      "NER",
      "Neryungri",
      "Chulman Airport",
      "RU",
      56.914,
      124.914
    ],
    [
      "NEV",
      "Charlestown",
      "Vance W. Amory International Airport",
      "KN",
      17.206,
      -62.59
    ],
    [
      "NGB",
      "Ningbo",
      "Ningbo Lishe International Airport",
      "CN",
      29.827,
      121.462
    ],
    [
      "NGE",
      "N'Gaoundéré",
      "N'Gaoundéré Airport",
      "CM",
      7.357,
      13.559
    ],
    [
      "NGO",
      "Tokoname",
      "Chubu Centrair International Airport",
      "JP",
      34.858,
      136.805
    ],
    [
      "NGQ",
      "Shiquanhe",
      "Ngari Gunsa Airport",
      "CN",
      32.098,
      80.054
    ],
    [
      "NGS",
      "Nagasaki",
      "Nagasaki Airport",
      "JP",
      32.917,
      129.914
    ],
    [
      "NHV",
      "Nuku Hiva",
      "Nuku Hiva Airport",
      "PF",
      -8.796,
      -140.229
    ],
    [
      "NIM",
      "Niamey",
      "Diori Hamani International Airport",
      "NE",
      13.482,
      2.184
    ],
    [
      "NJC",
      "Nizhnevartovsk",
      "Nizhnevartovsk Airport",
      "RU",
      60.949,
      76.484
    ],
    [
      "NJF",
      "Najaf",
      "Al Najaf International Airport",
      "IQ",
      31.991,
      44.405
    ],
    [
      "NKC",
      "Nouakchott",
      "Nouakchott–Oumtounsy International Airport",
      "MR",
      18.31,
      -15.97
    ],
    [
      "NKG",
      "Nanjing",
      "Nanjing Lukou International Airport",
      "CN",
      31.735,
      118.866
    ],
    [
      "NKM",
      "Nagoya",
      "Nagoya Airport / JASDF Komaki Air Base",
      "JP",
      35.256,
      136.924
    ],
    [
      "NKT",
      "Şırnak",
      "Şırnak Şerafettin Elçi Airport",
      "TR",
      37.365,
      42.058
    ],
    [
      "NLA",
      "Ndola",
      "Simon Mwansa Kapwepwe International Airport",
      "ZM",
      -12.965,
      28.516
    ],
    [
      "NLD",
      "Nuevo Laredo",
      "Quetzalcóatl International Airport",
      "MX",
      27.444,
      -99.571
    ],
    [
      "NLH",
      "Ninglang",
      "Ninglang Luguhu Airport",
      "CN",
      27.54,
      100.759
    ],
    [
      "NLI",
      "Nikolayevsk-na-Amure Airport",
      "Nikolayevsk-na-Amure Airport",
      "RU",
      53.155,
      140.65
    ],
    [
      "NLK",
      "Burnt Pine",
      "Norfolk Island International Airport",
      "NF",
      -29.042,
      167.939
    ],
    [
      "NLT",
      "Xinyuan",
      "Xinyuan Nalati Airport",
      "CN",
      43.432,
      83.379
    ],
    [
      "NLU",
      "Mexico City",
      "Felipe Ángeles International Airport",
      "MX",
      19.744,
      -99.015
    ],
    [
      "NMA",
      "Namangan",
      "Namangan International Airport",
      "UZ",
      40.985,
      71.558
    ],
    [
      "NMF",
      "Noonu Atoll",
      "Maafaru International Airport",
      "MV",
      5.817,
      73.468
    ],
    [
      "NMI",
      "Navi Mumbai",
      "Navi Mumbai International Airport",
      "IN",
      18.985,
      73.065
    ],
    [
      "NNG",
      "Nanning (Jiangnan)",
      "Nanning Wuxu International Airport",
      "CN",
      22.598,
      108.182
    ],
    [
      "NNM",
      "Naryan Mar",
      "Naryan Mar Airport",
      "RU",
      67.64,
      53.122
    ],
    [
      "NNT",
      "Nan Airport",
      "Nan Airport",
      "TH",
      18.808,
      100.783
    ],
    [
      "NOB",
      "Nicoya",
      "Nosara Airport",
      "CR",
      9.976,
      -85.653
    ],
    [
      "NOC",
      "Charlestown",
      "Ireland West Airport Knock",
      "IE",
      53.91,
      -8.817
    ],
    [
      "NOJ",
      "Noyabrsk",
      "Noyabrsk Airport",
      "RU",
      63.183,
      75.27
    ],
    [
      "NOP",
      "Sinop",
      "Sinop Airport",
      "TR",
      42.018,
      35.072
    ],
    [
      "NOS",
      "Nosy Be",
      "Nosy Be International Airport",
      "MG",
      -13.312,
      48.315
    ],
    [
      "NOU",
      "Nouméa (La Tontouta)",
      "La Tontouta International Airport",
      "NC",
      -22.015,
      166.213
    ],
    [
      "NOV",
      "Huambo",
      "Albano Machado Airport",
      "AO",
      -12.809,
      15.761
    ],
    [
      "NOZ",
      "Novokuznetsk",
      "Spichenkovo Airport",
      "RU",
      53.811,
      86.877
    ],
    [
      "NPE",
      "Napier",
      "Hawke's Bay Airport",
      "NZ",
      -39.466,
      176.87
    ],
    [
      "NPL",
      "New Plymouth",
      "New Plymouth Airport",
      "NZ",
      -39.009,
      174.179
    ],
    [
      "NPO",
      "Nanga Pinoh-Borneo Island",
      "Nanga Pinoh Airport",
      "ID",
      -0.349,
      111.746
    ],
    [
      "NPT",
      "Newport",
      "Newport State Airport",
      "US",
      41.532,
      -71.281
    ],
    [
      "NQN",
      "Neuquén",
      "Presidente Perón International Airport",
      "AR",
      -38.949,
      -68.156
    ],
    [
      "NQY",
      "Newquay, Cornwall",
      "Cornwall Airport Newquay",
      "GB",
      50.441,
      -4.995
    ],
    [
      "NQZ",
      "Astana",
      "Nursultan Nazarbayev International Airport",
      "KZ",
      51.027,
      71.467
    ],
    [
      "NRA",
      "Narrandera",
      "Narrandera Airport",
      "AU",
      -34.702,
      146.512
    ],
    [
      "NRK",
      "Norrköping",
      "Norrköping Airport",
      "SE",
      58.586,
      16.251
    ],
    [
      "NRN",
      "Weeze",
      "Weeze (Niederrhein) Airport",
      "DE",
      51.601,
      6.141
    ],
    [
      "NRR",
      "Ceiba",
      "José Aponte de la Torre Airport",
      "PR",
      18.247,
      -65.64
    ],
    [
      "NRT",
      "Narita",
      "Narita International Airport",
      "JP",
      35.769,
      140.389
    ],
    [
      "NSH",
      "Nowshahr",
      "Nowshahr Airport",
      "IR",
      36.664,
      51.463
    ],
    [
      "NSI",
      "Yaoundé",
      "Yaoundé Nsimalen International Airport",
      "CM",
      3.723,
      11.553
    ],
    [
      "NSK",
      "Norilsk",
      "Alykel International Airport",
      "RU",
      69.308,
      87.326
    ],
    [
      "NSN",
      "Nelson",
      "Nelson Airport",
      "NZ",
      -41.297,
      173.224
    ],
    [
      "NST",
      "Nakhon Si Thammarat",
      "Nakhon Si Thammarat Airport",
      "TH",
      8.54,
      99.945
    ],
    [
      "NTE",
      "Nantes",
      "Nantes Atlantique Airport",
      "FR",
      47.153,
      -1.611
    ],
    [
      "NTG",
      "Nantong (Tongzhou)",
      "Nantong Xingdong International Airport",
      "CN",
      32.074,
      120.98
    ],
    [
      "NTL",
      "Williamtown",
      "Newcastle Airport",
      "AU",
      -32.796,
      151.835
    ],
    [
      "NTN",
      "Normanton",
      "Normanton Airport",
      "AU",
      -17.684,
      141.07
    ],
    [
      "NTQ",
      "Wajima",
      "Noto Satoyama Airport",
      "JP",
      37.293,
      136.962
    ],
    [
      "NTX",
      "Ranai-Natuna Besar Island",
      "Ranai Airport",
      "ID",
      3.909,
      108.388
    ],
    [
      "NUE",
      "Nuremberg",
      "Nuremberg Airport",
      "DE",
      49.499,
      11.078
    ],
    [
      "NUI",
      "Nuiqsut",
      "Nuiqsut Airport",
      "US",
      70.21,
      -151.006
    ],
    [
      "NUM",
      "Sharma",
      "Neom Bay Airport",
      "SA",
      27.924,
      35.294
    ],
    [
      "NUX",
      "Novy Urengoy",
      "Novy Urengoy Airport",
      "RU",
      66.069,
      76.52
    ],
    [
      "NVA",
      "Neiva",
      "Benito Salas Airport",
      "CO",
      2.95,
      -75.294
    ],
    [
      "NVI",
      "Navoi",
      "Navoi International Airport",
      "UZ",
      40.118,
      65.173
    ],
    [
      "NVT",
      "Navegantes",
      "Ministro Victor Konder International Airport",
      "BR",
      -26.879,
      -48.651
    ],
    [
      "NWI",
      "Norwich, Norfolk",
      "Norwich Airport",
      "GB",
      52.676,
      1.283
    ],
    [
      "NYA",
      "Nyagan",
      "Nyagan Airport",
      "RU",
      62.11,
      65.615
    ],
    [
      "NYI",
      "Sunyani",
      "Sunyani Airport",
      "GH",
      7.362,
      -2.329
    ],
    [
      "NYK",
      "Gathiuru",
      "Nanyuki Civil Airport",
      "KE",
      -0.062,
      37.041
    ],
    [
      "NYM",
      "Nadym",
      "Nadym Airport",
      "RU",
      65.481,
      72.699
    ],
    [
      "NYO",
      "Nyköping",
      "Stockholm Skavsta Airport",
      "SE",
      58.79,
      16.911
    ],
    [
      "NYT",
      "Naypyitaw",
      "Nay Pyi Taw International Airport",
      "MM",
      19.624,
      96.201
    ],
    [
      "NZC",
      "Nazca",
      "Maria Reiche Neuman Airport",
      "PE",
      -14.854,
      -74.962
    ],
    [
      "NZH",
      "Manzhouli",
      "Manzhouli Xijiao Airport",
      "CN",
      49.567,
      117.33
    ],
    [
      "NZL",
      "Zhalantun",
      "Zhalantun Genghis Khan Airport",
      "CN",
      47.866,
      122.769
    ],
    [
      "OAJ",
      "Richlands",
      "Albert J Ellis Airport",
      "US",
      34.829,
      -77.612
    ],
    [
      "OAK",
      "Oakland",
      "Oakland San Francisco Bay Airport",
      "US",
      37.72,
      -122.221
    ],
    [
      "OAX",
      "Oaxaca",
      "Xoxocotlán International Airport",
      "MX",
      16.999,
      -96.726
    ],
    [
      "OBO",
      "Obihiro",
      "Tokachi-Obihiro Airport",
      "JP",
      42.733,
      143.217
    ],
    [
      "OCC",
      "Coca",
      "Francisco de Orellana Airport",
      "EC",
      -0.457,
      -76.99
    ],
    [
      "OCE",
      "Ocean City",
      "Ocean City Municipal Airport",
      "US",
      38.31,
      -75.124
    ],
    [
      "OCJ",
      "Boscobel",
      "Ian Fleming International Airport",
      "JM",
      18.404,
      -76.97
    ],
    [
      "OCS",
      "Corisco Island",
      "Corisco International Airport",
      "GQ",
      0.911,
      9.33
    ],
    [
      "ODB",
      "Córdoba",
      "Córdoba Airport",
      "ES",
      37.842,
      -4.849
    ],
    [
      "ODE",
      "Odense",
      "Odense Hans Christian Andersen Airport",
      "DK",
      55.475,
      10.327
    ],
    [
      "OEC",
      "Oecussi-Ambeno",
      "Oecusse Route of the Sandalwood International Airport",
      "TL",
      -9.198,
      124.338
    ],
    [
      "OER",
      "Örnsköldsvik",
      "Örnsköldsvik Airport",
      "SE",
      63.408,
      18.99
    ],
    [
      "OGD",
      "Ogden",
      "Ogden Hinckley Airport",
      "US",
      41.196,
      -112.012
    ],
    [
      "OGG",
      "Kahului",
      "Kahului International Airport",
      "US",
      20.896,
      -156.432
    ],
    [
      "OGL",
      "Ogle",
      "Eugene F. Correia International Airport",
      "GY",
      6.806,
      -58.108
    ],
    [
      "OGN",
      "Yonaguni",
      "Yonaguni Airport",
      "JP",
      24.467,
      122.98
    ],
    [
      "OGS",
      "Ogdensburg",
      "Ogdensburg International Airport",
      "US",
      44.682,
      -75.466
    ],
    [
      "OGU",
      "Ordu",
      "Ordu–Giresun Airport",
      "TR",
      40.967,
      38.086
    ],
    [
      "OGX",
      "Ouargla",
      "Ain Beida Airport",
      "DZ",
      31.917,
      5.413
    ],
    [
      "OGZ",
      "Beslan",
      "Vladikavkaz Beslan International Airport",
      "RU",
      43.205,
      44.607
    ],
    [
      "OHD",
      "Ohrid",
      "Ohrid St. Paul the Apostle Airport",
      "MK",
      41.18,
      20.742
    ],
    [
      "OHE",
      "Mohe",
      "Mohe Gulian Airport",
      "CN",
      52.917,
      122.423
    ],
    [
      "OHO",
      "Okhotsk",
      "Okhotsk Airport",
      "RU",
      59.41,
      143.057
    ],
    [
      "OHS",
      "Suhar",
      "Suhar International Airport",
      "OM",
      24.386,
      56.625
    ],
    [
      "OIM",
      "Izu Oshima",
      "Oshima Airport",
      "JP",
      34.782,
      139.36
    ],
    [
      "OIR",
      "Okushiri Island",
      "Okushiri Airport",
      "JP",
      42.072,
      139.433
    ],
    [
      "OIT",
      "Oita",
      "Oita Airport",
      "JP",
      33.479,
      131.737
    ],
    [
      "OKA",
      "Naha",
      "Naha International Airport",
      "JP",
      26.192,
      127.64
    ],
    [
      "OKC",
      "Oklahoma City",
      "OKC Will Rogers World Airport",
      "US",
      35.393,
      -97.598
    ],
    [
      "OKD",
      "Sapporo",
      "Sapporo Okadama Airport",
      "JP",
      43.117,
      141.381
    ],
    [
      "OKE",
      "Wadomari",
      "Okinoerabu Airport",
      "JP",
      27.432,
      128.706
    ],
    [
      "OKI",
      "Okinoshima",
      "Oki Global Geopark Airport",
      "JP",
      36.178,
      133.324
    ],
    [
      "OKJ",
      "Okayama",
      "Okayama Momotaro Airport",
      "JP",
      34.757,
      133.855
    ],
    [
      "OKL",
      "Oksibil",
      "Oksibil Airport",
      "ID",
      -4.907,
      140.628
    ],
    [
      "OKY",
      "Oakey Army Aviation Centre",
      "Oakey Army Aviation Centre",
      "AU",
      -27.409,
      151.737
    ],
    [
      "OLA",
      "Ørland",
      "Ørland Airport",
      "NO",
      63.699,
      9.604
    ],
    [
      "OLB",
      "Olbia (SS)",
      "Olbia Costa Smeralda Airport",
      "IT",
      40.899,
      9.518
    ],
    [
      "OLF",
      "Wolf Point",
      "L M Clayton Airport",
      "US",
      48.095,
      -105.575
    ],
    [
      "OLM",
      "Olympia",
      "Olympia Regional Airport",
      "US",
      46.969,
      -122.903
    ],
    [
      "OLZ",
      "Olyokminsk",
      "Olyokminsk Airport",
      "RU",
      60.402,
      120.476
    ],
    [
      "OMA",
      "Omaha",
      "Eppley Airfield",
      "US",
      41.303,
      -95.894
    ],
    [
      "OMD",
      "Oranjemund",
      "Oranjemund Airport",
      "NA",
      -28.585,
      16.446
    ],
    [
      "OME",
      "Nome",
      "Nome Airport",
      "US",
      64.512,
      -165.445
    ],
    [
      "OMH",
      "Urmia",
      "Urmia Airport",
      "IR",
      37.668,
      45.069
    ],
    [
      "OMN",
      "Zomin",
      "Zomin Airport",
      "UZ",
      40.014,
      68.411
    ],
    [
      "OMO",
      "Mostar",
      "Mostar International Airport",
      "BA",
      43.282,
      17.846
    ],
    [
      "OMR",
      "Oradea",
      "Oradea International Airport",
      "RO",
      47.025,
      21.902
    ],
    [
      "OMS",
      "Omsk",
      "Omsk Central Airport",
      "RU",
      54.963,
      73.312
    ],
    [
      "OND",
      "Ondangwa",
      "Ondangwa Airport",
      "NA",
      -17.878,
      15.953
    ],
    [
      "ONJ",
      "Kitaakita",
      "Odate Noshiro Airport",
      "JP",
      40.192,
      140.371
    ],
    [
      "ONQ",
      "Zonguldak",
      "Zonguldak Çaycuma Airport",
      "TR",
      41.506,
      32.089
    ],
    [
      "ONT",
      "Ontario",
      "Ontario International Airport",
      "US",
      34.056,
      -117.601
    ],
    [
      "ONX",
      "Colón",
      "Enrique Adolfo Jimenez Airport",
      "PA",
      9.357,
      -79.867
    ],
    [
      "OOL",
      "Gold Coast",
      "Gold Coast Airport",
      "AU",
      -28.166,
      153.507
    ],
    [
      "OOM",
      "Cooma",
      "Cooma Snowy Mountains Airport",
      "AU",
      -36.3,
      148.972
    ],
    [
      "OPF",
      "Miami",
      "Miami-Opa Locka Executive Airport",
      "US",
      25.907,
      -80.278
    ],
    [
      "OPO",
      "Porto",
      "Francisco de Sá Carneiro Airport",
      "PT",
      41.248,
      -8.681
    ],
    [
      "OPU",
      "Balimo",
      "Balimo Airport",
      "PG",
      -8.05,
      142.933
    ],
    [
      "ORB",
      "Örebro",
      "Örebro Airport",
      "SE",
      59.224,
      15.038
    ],
    [
      "ORD",
      "Chicago",
      "Chicago O'Hare International Airport",
      "US",
      41.979,
      -87.905
    ],
    [
      "ORF",
      "Norfolk",
      "Norfolk International Airport",
      "US",
      36.895,
      -76.201
    ],
    [
      "ORH",
      "Worcester",
      "Worcester Regional Airport",
      "US",
      42.267,
      -71.876
    ],
    [
      "ORK",
      "Cork",
      "Cork International Airport",
      "IE",
      51.841,
      -8.491
    ],
    [
      "ORN",
      "Es-Sénia",
      "Oran Es-Sénia (Ahmed Ben Bella) International Airport",
      "DZ",
      35.621,
      -0.622
    ],
    [
      "ORT",
      "Northway",
      "Northway Airport",
      "US",
      62.961,
      -141.929
    ],
    [
      "ORU",
      "Oruro",
      "Juan Mendoza International Airport",
      "BO",
      -17.956,
      -67.076
    ],
    [
      "ORY",
      "Paris (Orly, Val-de-Marne)",
      "Paris-Orly Airport",
      "FR",
      48.729,
      2.359
    ],
    [
      "OSD",
      "Östersund",
      "Åre Östersund Airport",
      "SE",
      63.194,
      14.504
    ],
    [
      "OSI",
      "Osijek(Klisa)",
      "Osijek Airport",
      "HR",
      45.462,
      18.811
    ],
    [
      "OSL",
      "Oslo (Gardermoen)",
      "Oslo Airport",
      "NO",
      60.194,
      11.1
    ],
    [
      "OSR",
      "Mošnov",
      "Leoš Janáček Airport Ostrava",
      "CZ",
      49.696,
      18.111
    ],
    [
      "OSS",
      "Osh",
      "Osh International Airport",
      "KG",
      40.609,
      72.793
    ],
    [
      "OST",
      "Oostende",
      "Ostend-Bruges International Airport",
      "BE",
      51.2,
      2.875
    ],
    [
      "OSW",
      "Orsk",
      "Orsk Airport",
      "RU",
      51.072,
      58.596
    ],
    [
      "OTH",
      "North Bend",
      "Southwest Oregon Regional Airport",
      "US",
      43.417,
      -124.246
    ],
    [
      "OTP",
      "Otopeni",
      "Bucharest Henri Coandă International Airport",
      "RO",
      44.572,
      26.103
    ],
    [
      "OTZ",
      "Kotzebue",
      "Ralph Wien Memorial Airport",
      "US",
      66.885,
      -162.599
    ],
    [
      "OUA",
      "Ouagadougou",
      "Ouagadougou Thomas Sankara International Airport",
      "BF",
      12.353,
      -1.512
    ],
    [
      "OUD",
      "Ahl Angad",
      "Oujda Angads Airport",
      "MA",
      34.79,
      -1.926
    ],
    [
      "OUL",
      "Oulu / Oulunsalo",
      "Oulu Airport",
      "FI",
      64.93,
      25.355
    ],
    [
      "OUZ",
      "Zouérate",
      "Tazadit Airport",
      "MR",
      22.757,
      -12.482
    ],
    [
      "OVB",
      "Novosibirsk",
      "Novosibirsk Tolmachevo Airport",
      "RU",
      55.02,
      82.619
    ],
    [
      "OVD",
      "Ranón",
      "Asturias Airport",
      "ES",
      43.564,
      -6.035
    ],
    [
      "OVS",
      "Sovetskiy",
      "Sovetskiy Airport",
      "RU",
      61.327,
      63.602
    ],
    [
      "OWB",
      "Owensboro",
      "Owensboro Daviess County Airport",
      "US",
      37.74,
      -87.167
    ],
    [
      "OXB",
      "Bissau",
      "Osvaldo Vieira International Airport",
      "GW",
      11.894,
      -15.654
    ],
    [
      "OYE",
      "Oyem",
      "Oyem Airport",
      "GA",
      1.543,
      11.581
    ],
    [
      "OZC",
      "Ozamiz",
      "Labo Airport",
      "PH",
      8.179,
      123.842
    ],
    [
      "OZG",
      "Zagora",
      "Zagora Airport",
      "MA",
      30.266,
      -5.861
    ],
    [
      "OZZ",
      "Ouarzazate",
      "Ouarzazate International Airport",
      "MA",
      30.939,
      -6.909
    ],
    [
      "PAB",
      "Bilaspur",
      "Bilaspur Airport",
      "IN",
      21.988,
      82.111
    ],
    [
      "PAC",
      "Albrook",
      "Marcos A. Gelabert International Airport",
      "PA",
      8.973,
      -79.556
    ],
    [
      "PAD",
      "Büren",
      "Paderborn Lippstadt Airport",
      "DE",
      51.613,
      8.617
    ],
    [
      "PAE",
      "Everett",
      "Seattle Paine Field International Airport",
      "US",
      47.906,
      -122.282
    ],
    [
      "PAG",
      "Pagadian",
      "Pagadian Airport",
      "PH",
      7.826,
      123.46
    ],
    [
      "PAH",
      "Paducah",
      "Barkley Regional Airport",
      "US",
      37.061,
      -88.774
    ],
    [
      "PAP",
      "Port-au-Prince",
      "Toussaint Louverture International Airport",
      "HT",
      18.58,
      -72.293
    ],
    [
      "PAT",
      "Patna",
      "Jay Prakash Narayan Airport",
      "IN",
      25.591,
      85.088
    ],
    [
      "PAV",
      "Paulo Afonso",
      "Paulo Afonso Airport",
      "BR",
      -9.401,
      -38.251
    ],
    [
      "PAZ",
      "Poza Rica",
      "El Tajín National Airport",
      "MX",
      20.603,
      -97.461
    ],
    [
      "PBC",
      "Puebla",
      "Hermanos Serdán International Airport",
      "MX",
      19.158,
      -98.372
    ],
    [
      "PBD",
      "Porbandar",
      "Porbandar Airport",
      "IN",
      21.65,
      69.656
    ],
    [
      "PBG",
      "Plattsburgh",
      "Plattsburgh International Airport",
      "US",
      44.651,
      -73.468
    ],
    [
      "PBH",
      "Paro",
      "Paro International Airport",
      "BT",
      27.403,
      89.425
    ],
    [
      "PBM",
      "Paramaribo",
      "Johan Adolf Pengel International Airport",
      "SR",
      5.453,
      -55.188
    ],
    [
      "PBO",
      "Paraburdoo",
      "Paraburdoo Airport",
      "AU",
      -23.171,
      117.745
    ],
    [
      "PBR",
      "Puerto Barrios",
      "Puerto Barrios Airport",
      "GT",
      15.731,
      -88.584
    ],
    [
      "PBU",
      "Putao",
      "Putao Airport",
      "MM",
      27.33,
      97.426
    ],
    [
      "PCL",
      "Pucallpa",
      "Cap FAP David Abenzur Rengifo International Airport",
      "PE",
      -8.378,
      -74.574
    ],
    [
      "PCP",
      "São Tomé & Príncipe",
      "Principe Airport",
      "ST",
      1.661,
      7.411
    ],
    [
      "PCR",
      "Puerto Carreño",
      "German Olano Airport",
      "CO",
      6.185,
      -67.493
    ],
    [
      "PDA",
      "Puerto Inírida",
      "Obando Cesar Gaviria Trujillo Airport",
      "CO",
      3.854,
      -67.906
    ],
    [
      "PDG",
      "Padang (Katapiang)",
      "Minangkabau International Airport",
      "ID",
      -0.786,
      100.28
    ],
    [
      "PDK",
      "Atlanta",
      "DeKalb Peachtree Airport",
      "US",
      33.876,
      -84.302
    ],
    [
      "PDL",
      "Ponta Delgada",
      "João Paulo II Airport",
      "PT",
      37.741,
      -25.698
    ],
    [
      "PDO",
      "Talang Gudang-Sumatra Island",
      "Pendopo Airport",
      "ID",
      -3.286,
      103.88
    ],
    [
      "PDP",
      "Punta del Este",
      "Capitan Corbeta CA Curbelo International Airport",
      "UY",
      -34.855,
      -55.094
    ],
    [
      "PDS",
      "Piedras Negras",
      "Piedras Negras International Airport",
      "MX",
      28.628,
      -100.535
    ],
    [
      "PDT",
      "Pendleton",
      "Eastern Oregon Regional Airport at Pendleton",
      "US",
      45.695,
      -118.841
    ],
    [
      "PDV",
      "Plovdiv",
      "Plovdiv International Airport",
      "BG",
      42.068,
      24.851
    ],
    [
      "PDX",
      "Portland",
      "Portland International Airport",
      "US",
      45.589,
      -122.598
    ],
    [
      "PED",
      "Pardubice",
      "Pardubice Airport",
      "CZ",
      50.015,
      15.74
    ],
    [
      "PEE",
      "Perm",
      "Perm International Airport",
      "RU",
      57.915,
      56.021
    ],
    [
      "PEG",
      "Perugia (PG)",
      "Perugia San Francesco d'Assisi – Umbria International Airport",
      "IT",
      43.096,
      12.513
    ],
    [
      "PEI",
      "Pereira",
      "Matecaña International Airport",
      "CO",
      4.813,
      -75.74
    ],
    [
      "PEK",
      "Beijing",
      "Beijing Capital International Airport",
      "CN",
      40.077,
      116.597
    ],
    [
      "PEM",
      "Puerto Maldonado",
      "Padre Aldamiz International Airport",
      "PE",
      -12.614,
      -69.229
    ],
    [
      "PEN",
      "Penang",
      "Penang International Airport",
      "MY",
      5.296,
      100.276
    ],
    [
      "PER",
      "Perth",
      "Perth International Airport",
      "AU",
      -31.94,
      115.967
    ],
    [
      "PES",
      "Petrozavodsk",
      "Petrozavodsk Airport",
      "RU",
      61.885,
      34.155
    ],
    [
      "PET",
      "Pelotas",
      "João Simões Lopes Neto International Airport",
      "BR",
      -31.717,
      -52.328
    ],
    [
      "PEV",
      "Pécs",
      "Pécs-Pogány International Airport",
      "HU",
      45.989,
      18.242
    ],
    [
      "PEW",
      "Peshawar",
      "Bacha Khan International Airport",
      "PK",
      33.994,
      71.515
    ],
    [
      "PEX",
      "Pechora",
      "Pechora Airport",
      "RU",
      65.121,
      57.131
    ],
    [
      "PEZ",
      "Penza",
      "Penza Airport",
      "RU",
      53.111,
      45.021
    ],
    [
      "PFB",
      "Passo Fundo",
      "Lauro Kurtz Airport",
      "BR",
      -28.244,
      -52.328
    ],
    [
      "PFO",
      "Paphos",
      "Paphos International Airport",
      "CY",
      34.718,
      32.486
    ],
    [
      "PGA",
      "Page",
      "Page Municipal Airport",
      "US",
      36.924,
      -111.448
    ],
    [
      "PGD",
      "Punta Gorda",
      "Punta Gorda Airport",
      "US",
      26.92,
      -81.991
    ],
    [
      "PGF",
      "Perpignan/Rivesaltes",
      "Perpignan-Rivesaltes (Llabanère) Airport",
      "FR",
      42.74,
      2.871
    ],
    [
      "PGH",
      "Pantnagar",
      "Pantnagar Airport",
      "IN",
      29.033,
      79.474
    ],
    [
      "PGK",
      "Pangkal Pinang",
      "Depati Amir Airport",
      "ID",
      -2.162,
      106.139
    ],
    [
      "PGU",
      "Khiyaroo",
      "Persian Gulf International Airport",
      "IR",
      27.38,
      52.738
    ],
    [
      "PGV",
      "Greenville",
      "Pitt-Greenville Airport",
      "US",
      35.636,
      -77.384
    ],
    [
      "PGZ",
      "Ponta Grossa",
      "Ponta Grossa Airport - Comandante Antonio Amilton Beraldo",
      "BR",
      -25.184,
      -50.144
    ],
    [
      "PHB",
      "Parnaíba",
      "Parnaíba - Prefeito Doutor João Silva Filho International Airport",
      "BR",
      -2.894,
      -41.732
    ],
    [
      "PHC",
      "Port Harcourt",
      "Port Harcourt International Airport",
      "NG",
      5.015,
      6.95
    ],
    [
      "PHE",
      "Port Hedland",
      "Port Hedland International Airport",
      "AU",
      -20.383,
      118.63
    ],
    [
      "PHF",
      "Newport News",
      "Newport News Williamsburg International Airport",
      "US",
      37.132,
      -76.493
    ],
    [
      "PHG",
      "Port Harcourt",
      "Port Harcourt City Airport / Port Harcourt Air Force Base",
      "NG",
      4.846,
      7.021
    ],
    [
      "PHH",
      "Pokhara",
      "Pokhara International Airport",
      "NP",
      28.184,
      84.015
    ],
    [
      "PHL",
      "Philadelphia",
      "Philadelphia International Airport",
      "US",
      39.872,
      -75.241
    ],
    [
      "PHS",
      "Phitsanulok",
      "Phitsanulok Airport",
      "TH",
      16.783,
      100.279
    ],
    [
      "PHW",
      "Phalaborwa",
      "Hendrik Van Eck Airport",
      "ZA",
      -23.937,
      31.155
    ],
    [
      "PHX",
      "Phoenix",
      "Phoenix Sky Harbor International Airport",
      "US",
      33.435,
      -112.006
    ],
    [
      "PHY",
      "Phetchabun Airport",
      "Phetchabun Airport",
      "TH",
      16.676,
      101.195
    ],
    [
      "PIA",
      "Peoria",
      "General Wayne A. Downing Peoria International Airport",
      "US",
      40.664,
      -89.693
    ],
    [
      "PIB",
      "Moselle",
      "Hattiesburg Laurel Regional Airport",
      "US",
      31.467,
      -89.337
    ],
    [
      "PIE",
      "Pinellas Park",
      "St. Petersburg Clearwater International Airport",
      "US",
      27.91,
      -82.687
    ],
    [
      "PIH",
      "Pocatello",
      "Pocatello Regional Airport",
      "US",
      42.91,
      -112.596
    ],
    [
      "PIK",
      "Prestwick, South Ayrshire",
      "Glasgow Prestwick Airport",
      "GB",
      55.501,
      -4.577
    ],
    [
      "PIR",
      "Pierre",
      "Pierre Regional Airport",
      "US",
      44.383,
      -100.286
    ],
    [
      "PIS",
      "Poitiers/Biard",
      "Poitiers-Biard Airport",
      "FR",
      46.588,
      0.307
    ],
    [
      "PIT",
      "Pittsburgh",
      "Pittsburgh International Airport",
      "US",
      40.492,
      -80.233
    ],
    [
      "PIU",
      "Piura",
      "PAF Captain Guillermo Concha Iberico International Airport",
      "PE",
      -5.206,
      -80.616
    ],
    [
      "PIX",
      "Pico Island",
      "Pico Airport",
      "PT",
      38.554,
      -28.441
    ],
    [
      "PIZ",
      "Point Lay",
      "Point Lay LRRS Airport",
      "US",
      69.733,
      -163.005
    ],
    [
      "PJM",
      "Puerto Jimenez",
      "Puerto Jimenez Airport",
      "CR",
      8.533,
      -83.3
    ],
    [
      "PKB",
      "Parkersburg (Williamstown)",
      "Mid Ohio Valley Regional Airport",
      "US",
      39.345,
      -81.439
    ],
    [
      "PKC",
      "Petropavlovsk-Kamchatsky",
      "Yelizovo Airport",
      "RU",
      53.169,
      158.451
    ],
    [
      "PKE",
      "Parkes",
      "Parkes Airport",
      "AU",
      -33.131,
      148.239
    ],
    [
      "PKR",
      "Pokhara",
      "Pokhara Domestic Airport",
      "NP",
      28.201,
      83.981
    ],
    [
      "PKU",
      "Pekanbaru",
      "Sultan Syarif Kasim II International Airport / Roesmin Nurjadin AFB",
      "ID",
      0.459,
      101.444
    ],
    [
      "PKV",
      "Pskov",
      "Princess Olga Pskov International Airport",
      "RU",
      57.781,
      28.394
    ],
    [
      "PKX",
      "Beijing",
      "Beijing Daxing International Airport",
      "CN",
      39.501,
      116.414
    ],
    [
      "PKY",
      "Palangkaraya",
      "Tjilik Riwut Airport",
      "ID",
      -2.227,
      113.943
    ],
    [
      "PKZ",
      "Pakse",
      "Pakse International Airport",
      "LA",
      15.134,
      105.78
    ],
    [
      "PLJ",
      "Placencia",
      "Placencia Airport",
      "BZ",
      16.537,
      -88.362
    ],
    [
      "PLM",
      "Palembang",
      "Sultan Mahmud Badaruddin II Airport",
      "ID",
      -2.898,
      104.698
    ],
    [
      "PLN",
      "Pellston",
      "Pellston Regional Airport of Emmet County Airport",
      "US",
      45.571,
      -84.797
    ],
    [
      "PLO",
      "Port Lincoln",
      "Port Lincoln Airport",
      "AU",
      -34.605,
      135.88
    ],
    [
      "PLQ",
      "Palanga",
      "Palanga International Airport",
      "LT",
      55.973,
      21.094
    ],
    [
      "PLS",
      "Providenciales",
      "Providenciales International Airport",
      "TC",
      21.774,
      -72.268
    ],
    [
      "PLW",
      "Palu",
      "Mutiara - SIS Al-Jufrie Airport",
      "ID",
      -0.916,
      119.909
    ],
    [
      "PLX",
      "Semey",
      "Semei International Airport",
      "KZ",
      50.351,
      80.234
    ],
    [
      "PLZ",
      "Gqeberha (Port Elizabeth)",
      "Chief Dawid Stuurman International Airport",
      "ZA",
      -33.99,
      25.617
    ],
    [
      "PMC",
      "Puerto Montt",
      "El Tepual International Airport",
      "CL",
      -41.443,
      -73.094
    ],
    [
      "PMF",
      "Parma (PR)",
      "Parma Airport",
      "IT",
      44.826,
      10.297
    ],
    [
      "PMG",
      "Ponta Porã",
      "Ponta Porã Airport",
      "BR",
      -22.55,
      -55.703
    ],
    [
      "PMI",
      "Palma de Mallorca",
      "Palma de Mallorca Airport",
      "ES",
      39.552,
      2.739
    ],
    [
      "PMO",
      "Palermo",
      "Falcone–Borsellino Airport",
      "IT",
      38.176,
      13.091
    ],
    [
      "PMQ",
      "Perito Moreno",
      "Perito Moreno Jalil Hamer Airport",
      "AR",
      -46.538,
      -70.979
    ],
    [
      "PMR",
      "Palmerston North",
      "Palmerston North Airport",
      "NZ",
      -40.321,
      175.617
    ],
    [
      "PMV",
      "Isla Margarita",
      "Del Caribe Santiago Mariño International Airport",
      "VE",
      10.913,
      -63.967
    ],
    [
      "PMW",
      "Palmas",
      "Brigadeiro Lysias Rodrigues Airport",
      "BR",
      -10.291,
      -48.357
    ],
    [
      "PMY",
      "Puerto Madryn",
      "El Tehuelche Airport",
      "AR",
      -42.759,
      -65.103
    ],
    [
      "PNA",
      "Pamplona",
      "Pamplona Airport",
      "ES",
      42.77,
      -1.646
    ],
    [
      "PNI",
      "Pohnpei Island",
      "Pohnpei International Airport",
      "FM",
      6.985,
      158.21
    ],
    [
      "PNK",
      "Pontianak",
      "Supadio International Airport",
      "ID",
      -0.152,
      109.404
    ],
    [
      "PNL",
      "Pantelleria (TP)",
      "Pantelleria Airport",
      "IT",
      36.817,
      11.969
    ],
    [
      "PNP",
      "Popondetta",
      "Girua Airport",
      "PG",
      -8.805,
      148.309
    ],
    [
      "PNQ",
      "Pune",
      "Pune International Airport",
      "IN",
      18.582,
      73.92
    ],
    [
      "PNR",
      "Pointe Noire",
      "Antonio Agostinho-Neto International Airport",
      "CG",
      -4.816,
      11.887
    ],
    [
      "PNS",
      "Pensacola",
      "Pensacola International Airport",
      "US",
      30.473,
      -87.187
    ],
    [
      "PNT",
      "Puerto Natales",
      "Lieutenant Julio Gallardo Airport",
      "CL",
      -51.671,
      -72.529
    ],
    [
      "PNY",
      "Puducherry (Pondicherry)",
      "Pondicherry Airport",
      "IN",
      11.968,
      79.812
    ],
    [
      "PNZ",
      "Petrolina",
      "Senador Nilo Coelho Airport",
      "BR",
      -9.362,
      -40.569
    ],
    [
      "POA",
      "Porto Alegre",
      "Porto Alegre-Salgado Filho International Airport",
      "BR",
      -29.994,
      -51.167
    ],
    [
      "POG",
      "Port Gentil",
      "Port Gentil International Airport",
      "GA",
      -0.712,
      8.754
    ],
    [
      "POL",
      "Pemba",
      "Pemba Airport",
      "MZ",
      -12.993,
      40.525
    ],
    [
      "POM",
      "Port Moresby",
      "Port Moresby Jacksons International Airport",
      "PG",
      -9.443,
      147.22
    ],
    [
      "POP",
      "Puerto Plata",
      "Gregorio Luperon International Airport",
      "DO",
      19.758,
      -70.57
    ],
    [
      "POR",
      "Pori",
      "Pori Airport",
      "FI",
      61.462,
      21.8
    ],
    [
      "POS",
      "Port of Spain",
      "Piarco International Airport",
      "TT",
      10.595,
      -61.338
    ],
    [
      "POZ",
      "Poznań",
      "Poznań-Ławica Airport",
      "PL",
      52.422,
      16.823
    ],
    [
      "PPB",
      "Presidente Prudente",
      "Presidente Prudente Airport",
      "BR",
      -22.175,
      -51.425
    ],
    [
      "PPG",
      "Pago Pago",
      "Pago Pago International Airport",
      "AS",
      -14.331,
      -170.71
    ],
    [
      "PPK",
      "Petropavl",
      "Petropavl International Airport",
      "KZ",
      54.776,
      69.187
    ],
    [
      "PPN",
      "Popayán",
      "Guillermo León Valencia Airport",
      "CO",
      2.454,
      -76.609
    ],
    [
      "PPP",
      "Proserpine",
      "Proserpine Whitsunday Coast Airport",
      "AU",
      -20.494,
      148.554
    ],
    [
      "PPS",
      "Puerto Princesa",
      "Puerto Princesa International Airport / PAF Antonio Bautista Air Base",
      "PH",
      9.742,
      118.759
    ],
    [
      "PPT",
      "Papeete",
      "Fa'a'ā International Airport",
      "PF",
      -17.553,
      -149.607
    ],
    [
      "PQC",
      "Phu Quoc Island",
      "Phú Quốc International Airport",
      "VN",
      10.17,
      103.994
    ],
    [
      "PQI",
      "Presque Isle",
      "Presque Isle International Airport",
      "US",
      46.689,
      -68.045
    ],
    [
      "PQQ",
      "Port Macquarie",
      "Port Macquarie Airport",
      "AU",
      -31.436,
      152.863
    ],
    [
      "PRA",
      "Parana",
      "General Urquiza Airport",
      "AR",
      -31.795,
      -60.48
    ],
    [
      "PRC",
      "Prescott",
      "Prescott Regional Airport - Ernest A. Love Field",
      "US",
      34.654,
      -112.42
    ],
    [
      "PRG",
      "Prague",
      "Václav Havel Airport Prague",
      "CZ",
      50.101,
      14.26
    ],
    [
      "PRI",
      "Praslin Island",
      "Praslin Island Airport",
      "SC",
      -4.319,
      55.692
    ],
    [
      "PRM",
      "Portimão",
      "Portimão Airport",
      "PT",
      37.149,
      -8.584
    ],
    [
      "PRN",
      "Prishtina",
      "Priština Adem Jashari International Airport",
      "XK",
      42.573,
      21.036
    ],
    [
      "PSA",
      "Pisa (PI)",
      "Pisa International Airport",
      "IT",
      43.684,
      10.393
    ],
    [
      "PSC",
      "Pasco",
      "Tri Cities Airport",
      "US",
      46.265,
      -119.119
    ],
    [
      "PSD",
      "Port Said",
      "Port Said International Airport",
      "EG",
      31.279,
      32.241
    ],
    [
      "PSE",
      "Ponce",
      "Mercedita International Airport",
      "PR",
      18.008,
      -66.563
    ],
    [
      "PSG",
      "Petersburg",
      "Petersburg James A Johnson Airport",
      "US",
      56.802,
      -132.945
    ],
    [
      "PSM",
      "Portsmouth",
      "Portsmouth International Airport at Pease",
      "US",
      43.078,
      -70.823
    ],
    [
      "PSO",
      "Chachagüí",
      "Antonio Nariño Airport",
      "CO",
      1.397,
      -77.291
    ],
    [
      "PSP",
      "Palm Springs",
      "Palm Springs International Airport",
      "US",
      33.83,
      -116.507
    ],
    [
      "PSR",
      "Pescara",
      "Abruzzo Airport",
      "IT",
      42.431,
      14.183
    ],
    [
      "PSS",
      "Posadas",
      "Libertador Gral D Jose De San Martin Airport",
      "AR",
      -27.386,
      -55.971
    ],
    [
      "PSU",
      "Putussibau-Borneo Island",
      "Pangsuma Airport",
      "ID",
      0.835,
      112.94
    ],
    [
      "PSZ",
      "Puerto Suárez",
      "Capitán Av. Salvador Ogaya G. airport",
      "BO",
      -18.975,
      -57.821
    ],
    [
      "PTG",
      "Polokwane",
      "Polokwane International Airport",
      "ZA",
      -23.845,
      29.459
    ],
    [
      "PTH",
      "Port Heiden",
      "Port Heiden Airport",
      "US",
      56.958,
      -158.63
    ],
    [
      "PTJ",
      "Portland Airport",
      "Portland Airport",
      "AU",
      -38.318,
      141.471
    ],
    [
      "PTP",
      "Pointe-à-Pitre",
      "Maryse Condé International Airport",
      "GP",
      16.265,
      -61.533
    ],
    [
      "PTU",
      "Platinum",
      "Platinum Airport",
      "US",
      59.018,
      -161.828
    ],
    [
      "PTY",
      "Tocumen",
      "Tocumen International Airport",
      "PA",
      9.071,
      -79.383
    ],
    [
      "PUB",
      "Pueblo",
      "Pueblo Memorial Airport",
      "US",
      38.289,
      -104.497
    ],
    [
      "PUD",
      "Puerto Deseado",
      "Puerto Deseado Airport",
      "AR",
      -47.735,
      -65.904
    ],
    [
      "PUF",
      "Pau/Pyrénées (Uzein)",
      "Pau Pyrénées Airport",
      "FR",
      43.38,
      -0.419
    ],
    [
      "PUG",
      "Port Augusta Airport",
      "Port Augusta Airport",
      "AU",
      -32.507,
      137.717
    ],
    [
      "PUJ",
      "Punta Cana",
      "Punta Cana International Airport",
      "DO",
      18.567,
      -68.365
    ],
    [
      "PUQ",
      "Punta Arenas",
      "President Carlos Ibáñez International Airport",
      "CL",
      -53.003,
      -70.855
    ],
    [
      "PUS",
      "Busan",
      "Gimhae International Airport",
      "KR",
      35.18,
      128.938
    ],
    [
      "PUU",
      "Puerto Asís",
      "Tres De Mayo Airport",
      "CO",
      0.505,
      -76.501
    ],
    [
      "PUW",
      "Pullman",
      "Pullman-Moscow Regional Airport",
      "US",
      46.742,
      -117.112
    ],
    [
      "PUY",
      "Pula",
      "Pula Airport",
      "HR",
      44.894,
      13.922
    ],
    [
      "PUZ",
      "Puerto Cabezas",
      "Puerto Cabezas Airport",
      "NI",
      14.047,
      -83.387
    ],
    [
      "PVA",
      "Providencia",
      "El Embrujo Airport",
      "CO",
      13.357,
      -81.358
    ],
    [
      "PVD",
      "Providence/Warwick",
      "Rhode Island T. F. Green International Airport",
      "US",
      41.725,
      -71.426
    ],
    [
      "PVG",
      "Shanghai (Pudong)",
      "Shanghai Pudong International Airport",
      "CN",
      31.143,
      121.805
    ],
    [
      "PVH",
      "Porto Velho",
      "Governador Jorge Teixeira de Oliveira International Airport",
      "BR",
      -8.708,
      -63.902
    ],
    [
      "PVK",
      "Preveza",
      "Aktion National Airport",
      "GR",
      38.925,
      20.765
    ],
    [
      "PVR",
      "Puerto Vallarta",
      "Puerto Vallarta International Airport",
      "MX",
      20.68,
      -105.254
    ],
    [
      "PVU",
      "Provo",
      "Provo Municipal Airport",
      "US",
      40.219,
      -111.722
    ],
    [
      "PWE",
      "Apapelgino",
      "Pevek Airport",
      "RU",
      69.783,
      170.597
    ],
    [
      "PWM",
      "Portland",
      "Portland International Jetport",
      "US",
      43.646,
      -70.309
    ],
    [
      "PWQ",
      "Pavlodar",
      "Pavlodar International Airport",
      "KZ",
      52.195,
      77.073
    ],
    [
      "PXM",
      "Puerto Escondido",
      "Puerto Escondido International Airport",
      "MX",
      15.877,
      -97.089
    ],
    [
      "PXO",
      "Vila Baleira",
      "Porto Santo Airport",
      "PT",
      33.073,
      -16.35
    ],
    [
      "PXR",
      "Surin",
      "Surin Airport",
      "TH",
      14.868,
      103.498
    ],
    [
      "PXU",
      "Pleiku",
      "Pleiku Airport",
      "VN",
      14.005,
      108.017
    ],
    [
      "PYJ",
      "Yakutia",
      "Polyarny Airport",
      "RU",
      66.4,
      112.03
    ],
    [
      "PYK",
      "Karaj",
      "Payam International Airport",
      "IR",
      35.776,
      50.827
    ],
    [
      "PZB",
      "Pietermaritzburg",
      "Pietermaritzburg Airport",
      "ZA",
      -29.649,
      30.399
    ],
    [
      "PZH",
      "Fort Sandeman",
      "Zhob Airport",
      "PK",
      31.358,
      69.464
    ],
    [
      "PZI",
      "Panzhihua (Renhe)",
      "Panzhihua Bao'anying Airport",
      "CN",
      26.54,
      101.799
    ],
    [
      "PZO",
      "Guyana City",
      "General Manuel Carlos Piar International Airport",
      "VE",
      8.289,
      -62.76
    ],
    [
      "PZU",
      "Port Sudan",
      "Port Sudan New International Airport",
      "SD",
      19.435,
      37.234
    ],
    [
      "QBC",
      "Bella Coola",
      "Bella Coola Airport",
      "CA",
      52.388,
      -126.596
    ],
    [
      "QOW",
      "Owerri",
      "Sam Mbakwe International Cargo Airport",
      "NG",
      5.427,
      7.206
    ],
    [
      "QRO",
      "Querétaro",
      "Querétaro Intercontinental Airport",
      "MX",
      20.619,
      -100.186
    ],
    [
      "QRW",
      "Okpe",
      "Warri Airport",
      "NG",
      5.598,
      5.819
    ],
    [
      "QSF",
      "Sétif",
      "Ain Arnat Airport",
      "DZ",
      36.178,
      5.33
    ],
    [
      "QSR",
      "Salerno",
      "Salerno Costa d'Amalfi Airport",
      "IT",
      40.62,
      14.911
    ],
    [
      "QSZ",
      "Shache",
      "Shache Airport",
      "CN",
      38.245,
      77.056
    ],
    [
      "QUO",
      "Uyo",
      "Akwa Ibom International Airport",
      "NG",
      4.872,
      8.093
    ],
    [
      "RAB",
      "Kokopo",
      "Tokua Airport",
      "PG",
      -4.34,
      152.38
    ],
    [
      "RAE",
      "Arar",
      "Arar Domestic Airport",
      "SA",
      30.907,
      41.138
    ],
    [
      "RAH",
      "Rafha",
      "Rafha Domestic Airport",
      "SA",
      29.626,
      43.491
    ],
    [
      "RAI",
      "Praia",
      "Nelson Mandela International Airport",
      "CV",
      14.941,
      -23.485
    ],
    [
      "RAK",
      "Marrakesh",
      "Marrakesh Menara Airport",
      "MA",
      31.605,
      -8.036
    ],
    [
      "RAO",
      "Ribeirão Preto",
      "Leite Lopes Airport",
      "BR",
      -21.134,
      -47.774
    ],
    [
      "RAP",
      "Rapid City",
      "Rapid City Regional Airport",
      "US",
      44.045,
      -103.057
    ],
    [
      "RAR",
      "Avarua",
      "Rarotonga International Airport",
      "CK",
      -21.203,
      -159.806
    ],
    [
      "RAS",
      "Rasht",
      "Sardar-e-Jangal Airport",
      "IR",
      37.323,
      49.618
    ],
    [
      "RBA",
      "Rabat",
      "Rabat-Salé Airport",
      "MA",
      34.051,
      -6.752
    ],
    [
      "RBR",
      "Rio Branco",
      "Rio Branco-Plácido de Castro International Airport",
      "BR",
      -9.869,
      -67.894
    ],
    [
      "RBY",
      "Ruby",
      "Ruby Airport",
      "US",
      64.727,
      -155.47
    ],
    [
      "RCB",
      "Richards Bay",
      "Richards Bay Airport",
      "ZA",
      -28.741,
      32.092
    ],
    [
      "RCH",
      "Riohacha",
      "Almirante Padilla Airport",
      "CO",
      11.526,
      -72.926
    ],
    [
      "RDD",
      "Redding",
      "Redding Municipal Airport",
      "US",
      40.509,
      -122.293
    ],
    [
      "RDM",
      "Redmond",
      "Roberts Field",
      "US",
      44.254,
      -121.15
    ],
    [
      "RDO",
      "Radom",
      "Warsaw Radom Airport",
      "PL",
      51.389,
      21.215
    ],
    [
      "RDP",
      "Durgapur",
      "Kazi Nazrul Islam Airport",
      "IN",
      23.622,
      87.243
    ],
    [
      "RDU",
      "Raleigh/Durham",
      "Raleigh-Durham International Airport",
      "US",
      35.879,
      -78.787
    ],
    [
      "RDZ",
      "Rodez/Marcillac",
      "Rodez–Aveyron Airport",
      "FR",
      44.408,
      2.483
    ],
    [
      "REC",
      "Recife",
      "Recife/Guararapes - Gilberto Freyre International Airport",
      "BR",
      -8.127,
      -34.923
    ],
    [
      "REG",
      "Reggio Calabria",
      "Reggio Calabria Airport",
      "IT",
      38.071,
      15.652
    ],
    [
      "REL",
      "Rawson",
      "Almirante Marco Andres Zar Airport",
      "AR",
      -43.211,
      -65.27
    ],
    [
      "REN",
      "Orenburg",
      "Orenburg Central Airport",
      "RU",
      51.793,
      55.457
    ],
    [
      "RER",
      "Retalhuleu",
      "Retalhuleu Airport",
      "GT",
      14.521,
      -91.697
    ],
    [
      "RES",
      "Resistencia",
      "Resistencia International Airport",
      "AR",
      -27.45,
      -59.056
    ],
    [
      "REU",
      "Reus",
      "Reus Airport",
      "ES",
      41.148,
      1.168
    ],
    [
      "REW",
      "Rewa",
      "Rewa Airport, Chorhata, REWA",
      "IN",
      24.503,
      81.22
    ],
    [
      "REX",
      "Reynosa",
      "General Lucio Blanco International Airport",
      "MX",
      26.009,
      -98.228
    ],
    [
      "RFD",
      "Chicago/Rockford",
      "Chicago Rockford International Airport",
      "US",
      42.195,
      -89.097
    ],
    [
      "RFP",
      "Uturoa",
      "Raiatea Airport",
      "PF",
      -16.723,
      -151.466
    ],
    [
      "RGA",
      "Rio Grande",
      "Gobernador Ramón Trejo Noel International Airport",
      "AR",
      -53.778,
      -67.749
    ],
    [
      "RGI",
      "Rangiroa Airport",
      "Rangiroa Airport",
      "PF",
      -14.954,
      -147.661
    ],
    [
      "RGL",
      "Rio Gallegos",
      "Piloto Civil Norberto Fernández International Airport",
      "AR",
      -51.609,
      -69.309
    ],
    [
      "RGN",
      "Yangon",
      "Yangon International Airport",
      "MM",
      16.907,
      96.133
    ],
    [
      "RGO",
      "Hoemun-ri",
      "Orang (Chongjin) Airport",
      "KP",
      41.429,
      129.648
    ],
    [
      "RHD",
      "Termas de Río Hondo",
      "Termas de Río Hondo international Airport",
      "AR",
      -27.497,
      -64.936
    ],
    [
      "RHI",
      "Rhinelander",
      "Rhinelander Oneida County Airport",
      "US",
      45.631,
      -89.467
    ],
    [
      "RHO",
      "Rhodes",
      'Rhodes International Airport "Diagoras"',
      "GR",
      36.405,
      28.086
    ],
    [
      "RIA",
      "Santa Maria",
      "Santa Maria Airport",
      "BR",
      -29.711,
      -53.688
    ],
    [
      "RIB",
      "Riberalta",
      "Capitán Av. Selin Zeitun Lopez Airport",
      "BO",
      -11.009,
      -66.075
    ],
    [
      "RIC",
      "Richmond",
      "Richmond International Airport",
      "US",
      37.505,
      -77.32
    ],
    [
      "RIS",
      "Rishiri",
      "Rishiri Airport",
      "JP",
      45.242,
      141.186
    ],
    [
      "RIW",
      "Riverton",
      "Central Wyoming Regional Airport",
      "US",
      43.064,
      -108.46
    ],
    [
      "RIX",
      "Riga",
      "Riga International Airport",
      "LV",
      56.921,
      23.971
    ],
    [
      "RIY",
      "Mukalla(Riyan)",
      "Riyan International Airport",
      "YE",
      14.662,
      49.375
    ],
    [
      "RIZ",
      "Rizhao (Donggang)",
      "Rizhao Shanzihe Airport",
      "CN",
      35.405,
      119.324
    ],
    [
      "RJA",
      "Madhurapudi",
      "Rajahmundry Airport",
      "IN",
      17.106,
      81.813
    ],
    [
      "RJH",
      "Rajshahi",
      "Shah Makhdum Airport",
      "BD",
      24.437,
      88.617
    ],
    [
      "RJK",
      "Rijeka(Omišalj)",
      "Rijeka Airport",
      "HR",
      45.216,
      14.571
    ],
    [
      "RJL",
      "Logroño",
      "Logroño-Agoncillo Airport",
      "ES",
      42.461,
      -2.322
    ],
    [
      "RJN",
      "Rafsanjan",
      "Rafsanjan Airport",
      "IR",
      30.298,
      56.049
    ],
    [
      "RKD",
      "Rockland",
      "Knox County Regional Airport",
      "US",
      44.06,
      -69.099
    ],
    [
      "RKE",
      "Roskilde",
      "Copenhagen Roskilde Airport",
      "DK",
      55.586,
      12.131
    ],
    [
      "RKS",
      "Rock Springs",
      "Southwest Wyoming Regional Airport",
      "US",
      41.594,
      -109.065
    ],
    [
      "RKT",
      "Ras Al Khaimah",
      "Ras Al Khaimah International Airport",
      "AE",
      25.614,
      55.939
    ],
    [
      "RKV",
      "Reykjavík",
      "Reykjavík Domestic Airport",
      "IS",
      64.129,
      -21.938
    ],
    [
      "RKZ",
      "Xigazê (Samzhubzê)",
      "Xigaze Peace Airport / Shigatse Air Base",
      "CN",
      29.351,
      89.299
    ],
    [
      "RLG",
      "Laage",
      "Rostock-Laage Airport",
      "DE",
      53.918,
      12.278
    ],
    [
      "RLK",
      "Bayannur",
      "Bayannur Tianjitai Airport",
      "CN",
      40.926,
      107.741
    ],
    [
      "RMA",
      "Roma",
      "Roma Airport",
      "AU",
      -26.545,
      148.775
    ],
    [
      "RMF",
      "Marsa Alam",
      "Marsa Alam International Airport",
      "EG",
      25.556,
      34.592
    ],
    [
      "RMI",
      "Rimini (RN)",
      "Federico Fellini International Airport",
      "IT",
      44.02,
      12.612
    ],
    [
      "RML",
      "Colombo",
      "Colombo Ratmalana International Airport",
      "LK",
      6.822,
      79.886
    ],
    [
      "RMO",
      "Chişinău",
      "Chişinău International Airport",
      "MD",
      46.928,
      28.932
    ],
    [
      "RMQ",
      "Taichung (Qingshui)",
      "Taichung International Airport / Ching Chuang Kang Air Base",
      "TW",
      24.265,
      120.621
    ],
    [
      "RMU",
      "Corvera",
      "Region of Murcia International Airport",
      "ES",
      37.803,
      -1.125
    ],
    [
      "RMZ",
      "Tobolsk",
      "Tobolsk Remezov Airport",
      "RU",
      58.06,
      68.348
    ],
    [
      "RNB",
      "Ronneby",
      "Ronneby Airport",
      "SE",
      56.267,
      15.265
    ],
    [
      "RNJ",
      "Yoron",
      "Yoron Airport",
      "JP",
      27.044,
      128.402
    ],
    [
      "RNN",
      "Rønne",
      "Bornholm Airport",
      "DK",
      55.063,
      14.76
    ],
    [
      "RNO",
      "Reno",
      "Reno Tahoe International Airport",
      "US",
      39.499,
      -119.768
    ],
    [
      "RNS",
      "Saint-Jacques-de-la-Lande, Ille-et-Vilaine",
      "Rennes-Saint-Jacques Airport",
      "FR",
      48.069,
      -1.735
    ],
    [
      "ROA",
      "Roanoke",
      "Roanoke–Blacksburg Regional Airport",
      "US",
      37.325,
      -79.975
    ],
    [
      "ROB",
      "Monrovia",
      "Roberts International Airport",
      "LR",
      6.234,
      -10.362
    ],
    [
      "ROC",
      "Rochester",
      "Frederick Douglass Greater Rochester International Airport",
      "US",
      43.119,
      -77.672
    ],
    [
      "ROI",
      "Roi Et",
      "Roi Et Airport",
      "TH",
      16.117,
      103.774
    ],
    [
      "ROK",
      "Rockhampton",
      "Rockhampton Airport",
      "AU",
      -23.38,
      150.475
    ],
    [
      "ROO",
      "Rondonópolis",
      "Maestro Marinho Franco Airport",
      "BR",
      -16.584,
      -54.725
    ],
    [
      "ROP",
      "Rota Island",
      "Rota International Airport",
      "MP",
      14.173,
      145.241
    ],
    [
      "ROR",
      "Babelthuap Island",
      "Roman Tmetuchl International Airport",
      "PW",
      7.367,
      134.544
    ],
    [
      "ROS",
      "Rosario",
      "Rosario Islas Malvinas International Airport",
      "AR",
      -32.904,
      -60.785
    ],
    [
      "ROT",
      "Rotorua",
      "Rotorua Regional Airport",
      "NZ",
      -38.109,
      176.317
    ],
    [
      "ROW",
      "Roswell",
      "Roswell Air Center Airport",
      "US",
      33.302,
      -104.531
    ],
    [
      "RPR",
      "Raipur",
      "Swami Vivekananda Airport",
      "IN",
      21.18,
      81.739
    ],
    [
      "RQA",
      "Ruoqiang Town",
      "Ruoqiang Loulan Airport",
      "CN",
      38.975,
      88.008
    ],
    [
      "RRG",
      "Port Mathurin",
      "Sir Charles Gaetan Duval Airport",
      "MU",
      -19.758,
      63.361
    ],
    [
      "RRS",
      "Røros",
      "Røros Airport",
      "NO",
      62.578,
      11.342
    ],
    [
      "RSA",
      "Santa Rosa",
      "Santa Rosa Airport",
      "AR",
      -36.588,
      -64.276
    ],
    [
      "RSD",
      "Rock Sound",
      "Rock Sound International Airport",
      "BS",
      24.892,
      -76.178
    ],
    [
      "RSI",
      "Hanak",
      "Red Sea International Airport",
      "SA",
      25.628,
      37.089
    ],
    [
      "RST",
      "Rochester",
      "Rochester International Airport",
      "US",
      43.908,
      -92.5
    ],
    [
      "RSU",
      "Yeosu",
      "Yeosu Airport",
      "KR",
      34.842,
      127.617
    ],
    [
      "RSW",
      "Fort Myers",
      "Southwest Florida International Airport",
      "US",
      26.535,
      -81.753
    ],
    [
      "RTB",
      "Coxen Hole",
      "Juan Manuel Gálvez International Airport",
      "HN",
      16.317,
      -86.523
    ],
    [
      "RTM",
      "Rotterdam",
      "Rotterdam The Hague Airport",
      "NL",
      51.957,
      4.437
    ],
    [
      "RUA",
      "Arua",
      "Arua Airport",
      "UG",
      3.049,
      30.912
    ],
    [
      "RUH",
      "Riyadh",
      "King Khalid International Airport",
      "SA",
      24.958,
      46.699
    ],
    [
      "RUN",
      "Sainte-Marie",
      "Roland Garros Airport",
      "RE",
      -20.89,
      55.519
    ],
    [
      "RUR",
      "Rurutu Airport",
      "Rurutu Airport",
      "PF",
      -22.434,
      -151.361
    ],
    [
      "RUT",
      "Rutland",
      "Rutland - Southern Vermont Regional Airport",
      "US",
      43.529,
      -72.95
    ],
    [
      "RVK",
      "Rørvik",
      "Rørvik Airport, Ryum",
      "NO",
      64.838,
      11.146
    ],
    [
      "RVN",
      "Rovaniemi",
      "Rovaniemi Airport",
      "FI",
      66.563,
      25.83
    ],
    [
      "RVY",
      "Rivera/Santana do Livramento",
      "Pres. Gral. Óscar D. Gestido Binational Airport",
      "UY",
      -30.975,
      -55.476
    ],
    [
      "RXS",
      "Roxas City",
      "Roxas Airport",
      "PH",
      11.598,
      122.752
    ],
    [
      "RYK",
      "Rahim Yar Khan",
      "Shaikh Zaid Airport",
      "PK",
      28.384,
      70.28
    ],
    [
      "RZE",
      "Jasionka",
      "Rzeszów-Jasionka Airport",
      "PL",
      50.11,
      22.024
    ],
    [
      "RZR",
      "Ramsar",
      "Ramsar Airport",
      "IR",
      36.907,
      50.687
    ],
    [
      "RZV",
      "Rize",
      "Rize–Artvin Airport",
      "TR",
      41.18,
      40.849
    ],
    [
      "SAB",
      "Zion's Hill",
      "Juancho E. Yrausquin Airport",
      "BQ",
      17.645,
      -63.221
    ],
    [
      "SAF",
      "Santa Fe",
      "Santa Fe Municipal Airport",
      "US",
      35.617,
      -106.089
    ],
    [
      "SAG",
      "Kakadi",
      "Shirdi International Airport",
      "IN",
      19.689,
      74.374
    ],
    [
      "SAH",
      "Sanaa",
      "Sanaa International Airport",
      "YE",
      15.476,
      44.22
    ],
    [
      "SAI",
      "Siem Reap",
      "Siem Reap-Angkor International Airport",
      "KH",
      13.37,
      104.224
    ],
    [
      "SAL",
      "San Salvador (San Luis Talpa)",
      "El Salvador International Airport Saint Óscar Arnulfo Romero y Galdámez",
      "SV",
      13.444,
      -89.056
    ],
    [
      "SAN",
      "San Diego",
      "San Diego International Airport",
      "US",
      32.734,
      -117.19
    ],
    [
      "SAP",
      "San Pedro Sula",
      "Ramón Villeda Morales International Airport",
      "HN",
      15.453,
      -87.924
    ],
    [
      "SAQ",
      "Andros Island",
      "San Andros Airport",
      "BS",
      25.054,
      -78.049
    ],
    [
      "SAT",
      "San Antonio",
      "San Antonio International Airport",
      "US",
      29.534,
      -98.47
    ],
    [
      "SAV",
      "Savannah",
      "Savannah Hilton Head International Airport",
      "US",
      32.127,
      -81.2
    ],
    [
      "SAW",
      "Pendik, Istanbul",
      "Istanbul Sabiha Gökçen International Airport",
      "TR",
      40.899,
      29.309
    ],
    [
      "SBA",
      "Santa Barbara",
      "Santa Barbara Municipal Airport",
      "US",
      34.426,
      -119.84
    ],
    [
      "SBD",
      "San Bernardino",
      "San Bernardino International Airport",
      "US",
      34.097,
      -117.237
    ],
    [
      "SBH",
      "Gustavia",
      "St. Jean Airport",
      "BL",
      17.904,
      -62.843
    ],
    [
      "SBN",
      "South Bend",
      "South Bend International Airport",
      "US",
      41.708,
      -86.317
    ],
    [
      "SBP",
      "San Luis Obispo",
      "San Luis County Regional Airport",
      "US",
      35.237,
      -120.642
    ],
    [
      "SBT",
      "Sabetta",
      "Sabetta International Airport",
      "RU",
      71.219,
      72.052
    ],
    [
      "SBW",
      "Sibu",
      "Sibu Airport",
      "MY",
      2.262,
      111.985
    ],
    [
      "SBY",
      "Salisbury",
      "Salisbury Ocean City Wicomico Regional Airport",
      "US",
      38.34,
      -75.51
    ],
    [
      "SBZ",
      "Sibiu",
      "Sibiu International Airport",
      "RO",
      45.786,
      24.087
    ],
    [
      "SCC",
      "Deadhorse",
      "Deadhorse Airport",
      "US",
      70.195,
      -148.465
    ],
    [
      "SCE",
      "State College",
      "State College Regional Airport",
      "US",
      40.849,
      -77.849
    ],
    [
      "SCK",
      "Stockton",
      "Stockton Metropolitan Airport",
      "US",
      37.893,
      -121.238
    ],
    [
      "SCL",
      "Santiago",
      "Comodoro Arturo Merino Benítez International Airport",
      "CL",
      -33.39,
      -70.795
    ],
    [
      "SCN",
      "Saarbrücken",
      "Saarbrücken Airport",
      "DE",
      49.215,
      7.11
    ],
    [
      "SCO",
      "Aktau",
      "Aktau International Airport",
      "KZ",
      43.86,
      51.091
    ],
    [
      "SCQ",
      "Santiago de Compostela",
      "Santiago-Rosalía de Castro Airport",
      "ES",
      42.896,
      -8.415
    ],
    [
      "SCR",
      "Malung-Sälen",
      "Scandinavian Mountains Airport",
      "SE",
      61.165,
      12.834
    ],
    [
      "SCT",
      "Mori",
      "Socotra Airport",
      "YE",
      12.632,
      53.906
    ],
    [
      "SCU",
      "Santiago",
      "Antonio Maceo International Airport",
      "CU",
      19.975,
      -75.836
    ],
    [
      "SCV",
      "Suceava",
      "Suceava Ștefan cel Mare International Airport",
      "RO",
      47.688,
      26.354
    ],
    [
      "SCW",
      "Syktyvkar",
      "Syktyvkar Airport",
      "RU",
      61.647,
      50.845
    ],
    [
      "SDD",
      "Lubango",
      "Lubango Mukanka International Airport",
      "AO",
      -14.925,
      13.577
    ],
    [
      "SDE",
      "Santiago del Estero",
      "Vicecomodoro Angel D. La Paz Aragonés Airport",
      "AR",
      -27.766,
      -64.31
    ],
    [
      "SDF",
      "Louisville",
      "Louisville Muhammad Ali International Airport",
      "US",
      38.171,
      -85.735
    ],
    [
      "SDG",
      "Sanandaj Airport",
      "Sanandaj Airport",
      "IR",
      35.246,
      47.009
    ],
    [
      "SDJ",
      "Natori",
      "Sendai Airport",
      "JP",
      38.14,
      140.917
    ],
    [
      "SDK",
      "Sandakan",
      "Sandakan Airport",
      "MY",
      5.901,
      118.059
    ],
    [
      "SDL",
      "Sundsvall/ Härnösand",
      "Sundsvall-Härnösand Airport",
      "SE",
      62.528,
      17.444
    ],
    [
      "SDP",
      "Sand Point",
      "Sand Point Airport",
      "US",
      55.314,
      -160.522
    ],
    [
      "SDQ",
      "Santo Domingo",
      "Las Américas International Airport",
      "DO",
      18.43,
      -69.669
    ],
    [
      "SDR",
      "Santander",
      "Seve Ballesteros-Santander Airport",
      "ES",
      43.427,
      -3.82
    ],
    [
      "SDS",
      "Sado",
      "Sado Airport",
      "JP",
      38.06,
      138.414
    ],
    [
      "SDU",
      "Rio de Janeiro",
      "Santos Dumont Airport",
      "BR",
      -22.91,
      -43.163
    ],
    [
      "SDW",
      "Chipi",
      "Sindhudurg Airport",
      "IN",
      16.003,
      73.53
    ],
    [
      "SDY",
      "Sidney",
      "Sidney - Richland Regional Airport",
      "US",
      47.705,
      -104.194
    ],
    [
      "SEA",
      "Seattle",
      "Seattle–Tacoma International Airport",
      "US",
      47.448,
      -122.31
    ],
    [
      "SEB",
      "Sabha",
      "Sabha Airport",
      "LY",
      26.992,
      14.466
    ],
    [
      "SEK",
      "Srednekolymsk",
      "Srednekolymsk Airport",
      "RU",
      67.481,
      153.736
    ],
    [
      "SEN",
      "Southend-on-Sea, Essex",
      "London Southend Airport",
      "GB",
      51.571,
      0.694
    ],
    [
      "SEZ",
      "Victoria",
      "Seychelles International Airport",
      "SC",
      -4.674,
      55.522
    ],
    [
      "SFA",
      "Sfax",
      "Sfax Thyna International Airport",
      "TN",
      34.718,
      10.691
    ],
    [
      "SFB",
      "Orlando",
      "Orlando Sanford International Airport",
      "US",
      28.774,
      -81.235
    ],
    [
      "SFG",
      "Grand Case",
      "Grand Case-l'Espérance Airport",
      "MF",
      18.1,
      -63.047
    ],
    [
      "SFJ",
      "Kangerlussuaq",
      "Kangerlussuaq International Airport",
      "GL",
      67.01,
      -50.715
    ],
    [
      "SFN",
      "Santa Fe",
      "Sauce Viejo Airport",
      "AR",
      -31.712,
      -60.812
    ],
    [
      "SFO",
      "San Francisco",
      "San Francisco International Airport",
      "US",
      37.62,
      -122.375
    ],
    [
      "SFS",
      "Olongapo",
      "Subic Bay International Airport / Naval Air Station Cubi Point",
      "PH",
      14.795,
      120.272
    ],
    [
      "SFT",
      "Skellefteå",
      "Skellefteå Airport",
      "SE",
      64.625,
      21.077
    ],
    [
      "SGC",
      "Surgut",
      "Surgut International Airport",
      "RU",
      61.341,
      73.406
    ],
    [
      "SGD",
      "Sønderborg",
      "Sønderborg Airport",
      "DK",
      54.964,
      9.792
    ],
    [
      "SGF",
      "Springfield",
      "Springfield Branson National Airport",
      "US",
      37.245,
      -93.389
    ],
    [
      "SGN",
      "Ho Chi Minh City",
      "Tan Son Nhat International Airport",
      "VN",
      10.819,
      106.652
    ],
    [
      "SGU",
      "St George",
      "St George Regional Airport",
      "US",
      37.036,
      -113.51
    ],
    [
      "SHA",
      "Shanghai (Minhang)",
      "Shanghai Hongqiao International Airport",
      "CN",
      31.198,
      121.334
    ],
    [
      "SHB",
      "Nakashibetsu",
      "Nakashibetsu Airport",
      "JP",
      43.577,
      144.96
    ],
    [
      "SHD",
      "Weyers Cave",
      "Shenandoah Valley Regional Airport",
      "US",
      38.264,
      -78.896
    ],
    [
      "SHE",
      "Shenyang",
      "Shenyang Taoxian International Airport",
      "CN",
      41.64,
      123.484
    ],
    [
      "SHI",
      "Miyakojima",
      "Shimojishima Airport",
      "JP",
      24.827,
      125.145
    ],
    [
      "SHJ",
      "Sharjah",
      "Sharjah International Airport",
      "AE",
      25.329,
      55.517
    ],
    [
      "SHL",
      "Shillong",
      "Shillong Airport",
      "IN",
      25.704,
      91.979
    ],
    [
      "SHM",
      "Shirahama",
      "Nanki Shirahama Airport",
      "JP",
      33.662,
      135.364
    ],
    [
      "SHO",
      "Mpaka",
      "King Mswati III International Airport",
      "SZ",
      -26.359,
      31.717
    ],
    [
      "SHR",
      "Sheridan",
      "Sheridan County Airport",
      "US",
      44.769,
      -106.98
    ],
    [
      "SHS",
      "Jingzhou (Shashi)",
      "Jingzhou Shashi Airport",
      "CN",
      30.293,
      112.449
    ],
    [
      "SHV",
      "Shreveport",
      "Shreveport Regional Airport",
      "US",
      32.445,
      -93.827
    ],
    [
      "SHW",
      "Sharurah",
      "Sharurah Domestic Airport",
      "SA",
      17.467,
      47.121
    ],
    [
      "SID",
      "Espargos",
      "Amílcar Cabral International Airport",
      "CV",
      16.741,
      -22.949
    ],
    [
      "SIG",
      "San Juan",
      "Fernando Luis Ribas Dominicci Airport",
      "PR",
      18.457,
      -66.098
    ],
    [
      "SIN",
      "Singapore",
      "Singapore Changi Airport",
      "SG",
      1.35,
      103.994
    ],
    [
      "SIS",
      "Sishen",
      "Sishen Airport",
      "ZA",
      -27.649,
      22.999
    ],
    [
      "SIT",
      "Sitka",
      "Sitka Rocky Gutierrez Airport",
      "US",
      57.047,
      -135.362
    ],
    [
      "SJC",
      "San Jose",
      "Mineta San Jose International Airport",
      "US",
      37.362,
      -121.929
    ],
    [
      "SJD",
      "San José del Cabo",
      "Los Cabos International Airport",
      "MX",
      23.152,
      -109.721
    ],
    [
      "SJE",
      "San José Del Guaviare",
      "Jorge E. Gonzalez Torres Airport",
      "CO",
      2.58,
      -72.639
    ],
    [
      "SJI",
      "San Jose",
      "San Jose Airport",
      "PH",
      12.361,
      121.047
    ],
    [
      "SJJ",
      "Sarajevo",
      "Sarajevo International Airport",
      "BA",
      43.825,
      18.331
    ],
    [
      "SJK",
      "São José Dos Campos",
      "Professor Urbano Ernesto Stumpf Airport",
      "BR",
      -23.229,
      -45.861
    ],
    [
      "SJL",
      "São Gabriel da Cachoeira",
      "São Gabriel da Cachoeira Airport",
      "BR",
      -0.148,
      -66.986
    ],
    [
      "SJO",
      "San José (Alajuela)",
      "Juan Santamaría International Airport",
      "CR",
      9.994,
      -84.209
    ],
    [
      "SJP",
      "São José do Rio Preto",
      "Prof. Eribelto Manoel Reino State Airport",
      "BR",
      -20.817,
      -49.407
    ],
    [
      "SJT",
      "San Angelo",
      "San Angelo Regional Mathis Field",
      "US",
      31.358,
      -100.496
    ],
    [
      "SJU",
      "San Juan",
      "Luis Munoz Marin International Airport",
      "PR",
      18.439,
      -66.002
    ],
    [
      "SJW",
      "Shijiazhuang",
      "Shijiazhuang Zhengding International Airport",
      "CN",
      38.281,
      114.697
    ],
    [
      "SJZ",
      "Velas",
      "São Jorge Airport",
      "PT",
      38.666,
      -28.176
    ],
    [
      "SKB",
      "Basseterre",
      "Robert L. Bradshaw International Airport",
      "KN",
      17.311,
      -62.719
    ],
    [
      "SKD",
      "Samarkand",
      "Samarkand International Airport",
      "UZ",
      39.702,
      66.981
    ],
    [
      "SKG",
      "Thessaloniki",
      "Thessaloniki Macedonia International Airport",
      "GR",
      40.519,
      22.97
    ],
    [
      "SKN",
      "Hadsel",
      "Stokmarknes Airport, Skagen",
      "NO",
      68.579,
      15.033
    ],
    [
      "SKO",
      "Sokoto",
      "Sadiq Abubakar III International Airport",
      "NG",
      12.916,
      5.208
    ],
    [
      "SKP",
      "Ilinden",
      "Skopje International Airport",
      "MK",
      41.958,
      21.623
    ],
    [
      "SKT",
      "Sialkot",
      "Sialkot International Airport",
      "PK",
      32.536,
      74.365
    ],
    [
      "SKX",
      "Saransk",
      "Saransk International Airport",
      "RU",
      54.125,
      45.212
    ],
    [
      "SKZ",
      "Sukkur",
      "Begum Nusrat Bhutto International Airport Sukkur",
      "PK",
      27.722,
      68.792
    ],
    [
      "SLA",
      "Salta",
      "Martín Miguel de Güemes International Airport",
      "AR",
      -24.856,
      -65.486
    ],
    [
      "SLC",
      "Salt Lake City",
      "Salt Lake City International Airport",
      "US",
      40.789,
      -111.98
    ],
    [
      "SLD",
      "Sliač",
      "Sliač Airport",
      "SK",
      48.638,
      19.134
    ],
    [
      "SLE",
      "Salem",
      "Salem-Willamette Valley Airport/McNary Field",
      "US",
      44.91,
      -123.003
    ],
    [
      "SLK",
      "Saranac Lake",
      "Adirondack Regional Airport",
      "US",
      44.387,
      -74.205
    ],
    [
      "SLL",
      "Salalah",
      "Salalah International Airport",
      "OM",
      17.039,
      54.091
    ],
    [
      "SLM",
      "Salamanca",
      "Salamanca Airport",
      "ES",
      40.952,
      -5.502
    ],
    [
      "SLN",
      "Salina",
      "Salina Municipal Airport",
      "US",
      38.791,
      -97.652
    ],
    [
      "SLP",
      "San Luis Potosí",
      "Ponciano Arriaga International Airport",
      "MX",
      22.262,
      -100.936
    ],
    [
      "SLU",
      "Castries",
      "George F. L. Charles Airport",
      "LC",
      14.02,
      -60.993
    ],
    [
      "SLW",
      "Saltillo",
      "Plan de Guadalupe International Airport",
      "MX",
      25.538,
      -100.928
    ],
    [
      "SLY",
      "Salekhard",
      "Salekhard Airport",
      "RU",
      66.591,
      66.611
    ],
    [
      "SLZ",
      "São Luís",
      "Marechal Cunha Machado International Airport",
      "BR",
      -2.586,
      -44.235
    ],
    [
      "SMA",
      "Vila do Porto",
      "Santa Maria Airport",
      "PT",
      36.971,
      -25.171
    ],
    [
      "SMF",
      "Sacramento",
      "Sacramento International Airport",
      "US",
      38.695,
      -121.591
    ],
    [
      "SMI",
      "Samos Island",
      "Samos Airport",
      "GR",
      37.69,
      26.912
    ],
    [
      "SML",
      "Stella Maris",
      "Stella Maris Airport",
      "BS",
      23.583,
      -75.269
    ],
    [
      "SMN",
      "Salmon",
      "Lemhi County Airport",
      "US",
      45.122,
      -113.882
    ],
    [
      "SMR",
      "Santa Marta",
      "Simón Bolívar International Airport",
      "CO",
      11.12,
      -74.231
    ],
    [
      "SMS",
      "Vohilava",
      "Sainte Marie Airport",
      "MG",
      -17.094,
      49.816
    ],
    [
      "SMW",
      "Smara",
      "Smara Airport",
      "EH",
      26.732,
      -11.684
    ],
    [
      "SMX",
      "Santa Maria",
      "Santa Maria Public Airport Captain G Allan Hancock Field",
      "US",
      34.899,
      -120.457
    ],
    [
      "SNA",
      "Santa Ana",
      "John Wayne Orange County International Airport",
      "US",
      33.675,
      -117.869
    ],
    [
      "SNB",
      "Milikapiti",
      "Snake Bay Airport",
      "AU",
      -11.418,
      130.648
    ],
    [
      "SNC",
      "Salinas/La Libertad",
      "General Ulpiano Paez International Airport",
      "EC",
      -2.21,
      -80.985
    ],
    [
      "SNE",
      "Preguiça",
      "Preguiça Airport",
      "CV",
      16.589,
      -24.284
    ],
    [
      "SNN",
      "Shannon",
      "Shannon Airport",
      "IE",
      52.702,
      -8.925
    ],
    [
      "SNO",
      "Sakon Nakhon Airport",
      "Sakon Nakhon Airport",
      "TH",
      17.195,
      104.119
    ],
    [
      "SNP",
      "St Paul Island",
      "St Paul Island Airport",
      "US",
      57.166,
      -170.223
    ],
    [
      "SNU",
      "Santa Clara",
      "Abel Santamaria International Airport",
      "CU",
      22.492,
      -79.943
    ],
    [
      "SNV",
      "Santa Elena de Uairén",
      "Santa Elena de Uairén Airport",
      "VE",
      4.555,
      -61.145
    ],
    [
      "SNW",
      "Thandwe",
      "Thandwe Airport",
      "MM",
      18.461,
      94.3
    ],
    [
      "SOB",
      "Sármellék",
      "Hévíz–Balaton Airport",
      "HU",
      46.686,
      17.159
    ],
    [
      "SOC",
      "Surakarta",
      "Adisoemarmo International Airport",
      "ID",
      -7.516,
      110.757
    ],
    [
      "SOF",
      "Sofia",
      "Sofia Airport",
      "BG",
      42.696,
      23.418
    ],
    [
      "SOJ",
      "Sørkjosen",
      "Sørkjosen Airport",
      "NO",
      69.787,
      20.959
    ],
    [
      "SOM",
      "El Tigre",
      "San Tomé Airport",
      "VE",
      8.945,
      -64.151
    ],
    [
      "SON",
      "Luganville",
      "Santo Pekoa International Airport",
      "VU",
      -15.505,
      167.22
    ],
    [
      "SOQ",
      "Sorong",
      "Domine Eduard Osok Airport",
      "ID",
      -0.894,
      131.287
    ],
    [
      "SOU",
      "Southampton",
      "Southampton Airport",
      "GB",
      50.95,
      -1.357
    ],
    [
      "SOW",
      "Show Low",
      "Show Low Regional Airport",
      "US",
      34.264,
      -110.007
    ],
    [
      "SPC",
      "Sta Cruz de la Palma, La Palma Island",
      "La Palma Airport",
      "ES",
      28.626,
      -17.756
    ],
    [
      "SPD",
      "Saidpur",
      "Saidpur Airport",
      "BD",
      25.759,
      88.909
    ],
    [
      "SPI",
      "Springfield",
      "Abraham Lincoln Capital Airport",
      "US",
      39.844,
      -89.678
    ],
    [
      "SPN",
      "I Fadang, Saipan",
      "Saipan International Airport",
      "MP",
      15.119,
      145.729
    ],
    [
      "SPP",
      "Menongue",
      "Menongue Airport",
      "AO",
      -14.658,
      17.72
    ],
    [
      "SPR",
      "San Pedro",
      "John Greif II Airport",
      "BZ",
      17.914,
      -87.971
    ],
    [
      "SPS",
      "Wichita Falls",
      "Wichita Falls Municipal Airport / Sheppard Air Force Base",
      "US",
      33.989,
      -98.492
    ],
    [
      "SPU",
      "Split",
      "Split Saint Jerome Airport",
      "HR",
      43.539,
      16.298
    ],
    [
      "SPX",
      "Al Jiza",
      "Sphinx International Airport",
      "EG",
      30.108,
      30.896
    ],
    [
      "SPY",
      "San Pedro Airport",
      "San Pedro Airport",
      "CI",
      4.747,
      -6.661
    ],
    [
      "SQD",
      "Shangrao (Hengfeng)",
      "Shangrao Sanqingshan Airport",
      "CN",
      28.38,
      117.964
    ],
    [
      "SQG",
      "Sintang",
      "Tebelian Airport",
      "ID",
      -0.045,
      111.458
    ],
    [
      "SQJ",
      "Sanming (Sha)",
      "Sanming Shaxian Airport",
      "CN",
      26.426,
      117.834
    ],
    [
      "SQL",
      "San Carlos",
      "San Carlos Airport",
      "US",
      37.513,
      -122.251
    ],
    [
      "SRE",
      "Sucre",
      "Alcantarí International Airport",
      "BO",
      -19.247,
      -65.15
    ],
    [
      "SRG",
      "Semarang",
      "Jenderal Ahmad Yani Airport",
      "ID",
      -6.971,
      110.373
    ],
    [
      "SRP",
      "Leirvik",
      "Stord Airport, Sørstokken",
      "NO",
      59.792,
      5.341
    ],
    [
      "SRQ",
      "Sarasota/Bradenton",
      "Sarasota Bradenton International Airport",
      "US",
      27.395,
      -82.554
    ],
    [
      "SRT",
      "Soroti",
      "Soroti Airport",
      "UG",
      1.728,
      33.623
    ],
    [
      "SRY",
      "Sari",
      "Sari Dasht-e Naz International Airport",
      "IR",
      36.644,
      53.189
    ],
    [
      "SRZ",
      "Santa Cruz",
      "El Trompillo Airport",
      "BO",
      -17.812,
      -63.172
    ],
    [
      "SSA",
      "Salvador",
      "Deputado Luiz Eduardo Magalhães International Airport",
      "BR",
      -12.909,
      -38.322
    ],
    [
      "SSG",
      "Malabo",
      "Malabo International Airport",
      "GQ",
      3.755,
      8.709
    ],
    [
      "SSH",
      "Sharm El Sheikh",
      "Sharm El Sheikh International Airport",
      "EG",
      27.977,
      34.395
    ],
    [
      "SSJ",
      "Alstahaug",
      "Sandnessjøen Airport, Stokka",
      "NO",
      65.957,
      12.469
    ],
    [
      "SST",
      "Santa Teresita",
      "Santa Teresita Airport",
      "AR",
      -36.542,
      -56.722
    ],
    [
      "SSY",
      "Mbanza Congo",
      "Mbanza Congo Airport",
      "AO",
      -6.27,
      14.247
    ],
    [
      "STC",
      "Saint Cloud",
      "Saint Cloud Regional Airport",
      "US",
      45.547,
      -94.06
    ],
    [
      "STD",
      "Santo Domingo",
      "Mayor Buenaventura Vivas International Airport",
      "VE",
      7.565,
      -72.035
    ],
    [
      "STG",
      "St George",
      "St George Airport",
      "US",
      56.577,
      -169.664
    ],
    [
      "STI",
      "Santiago",
      "Cibao International Airport",
      "DO",
      19.404,
      -70.604
    ],
    [
      "STL",
      "St Louis",
      "St. Louis Lambert International Airport",
      "US",
      38.749,
      -90.37
    ],
    [
      "STM",
      "Santarém",
      "Santarém - Maestro Wilson Fonseca International Airport",
      "BR",
      -2.422,
      -54.793
    ],
    [
      "STN",
      "London, Essex",
      "London Stansted Airport",
      "GB",
      51.885,
      0.235
    ],
    [
      "STR",
      "Stuttgart",
      "Stuttgart Airport",
      "DE",
      48.69,
      9.222
    ],
    [
      "STS",
      "Santa Rosa",
      "Charles M. Schulz Sonoma County Airport",
      "US",
      38.509,
      -122.813
    ],
    [
      "STT",
      "Charlotte Amalie",
      "Cyril E. King Airport",
      "VI",
      18.337,
      -64.973
    ],
    [
      "STV",
      "Surat",
      "Surat International Airport",
      "IN",
      21.116,
      72.743
    ],
    [
      "STW",
      "Stavropol",
      "Stavropol Shpakovskoye Airport",
      "RU",
      45.109,
      42.113
    ],
    [
      "STX",
      "Christiansted",
      "Henry E. Rohlsen Airport",
      "VI",
      17.701,
      -64.803
    ],
    [
      "SUB",
      "Surabaya",
      "Juanda International Airport",
      "ID",
      -7.38,
      112.787
    ],
    [
      "SUF",
      "Lamezia Terme (CZ)",
      "Lamezia Terme Sant'Eufemia International Airport",
      "IT",
      38.906,
      16.246
    ],
    [
      "SUG",
      "Surigao City",
      "Surigao Airport",
      "PH",
      9.756,
      125.481
    ],
    [
      "SUI",
      "Sukhumi",
      "Vladislav Ardzinba Sukhum International Airport",
      "GE",
      42.858,
      41.128
    ],
    [
      "SUJ",
      "Satu Mare",
      "Satu Mare International Airport",
      "RO",
      47.703,
      22.886
    ],
    [
      "SUN",
      "Hailey",
      "Friedman Memorial Airport",
      "US",
      43.504,
      -114.296
    ],
    [
      "SUV",
      "Nausori",
      "Nausori International Airport",
      "FJ",
      -18.044,
      178.561
    ],
    [
      "SUX",
      "Sioux City",
      "Sioux Gateway Airport / Brigadier General Bud Day Field",
      "US",
      42.398,
      -96.382
    ],
    [
      "SVA",
      "Savoonga",
      "Savoonga Airport",
      "US",
      63.686,
      -170.493
    ],
    [
      "SVB",
      "Sambava",
      "Sambava Airport",
      "MG",
      -14.279,
      50.175
    ],
    [
      "SVC",
      "Silver City",
      "Grant County Airport",
      "US",
      32.637,
      -108.155
    ],
    [
      "SVD",
      "Kingstown",
      "Argyle International Airport",
      "VC",
      13.16,
      -61.149
    ],
    [
      "SVG",
      "Stavanger",
      "Stavanger Airport, Sola",
      "NO",
      58.877,
      5.638
    ],
    [
      "SVI",
      "San Vicente Del Caguán",
      "Eduardo Falla Solano Airport",
      "CO",
      2.152,
      -74.766
    ],
    [
      "SVJ",
      "Svolvær",
      "Svolvær Airport, Helle",
      "NO",
      68.243,
      14.669
    ],
    [
      "SVL",
      "Savonlinna",
      "Savonlinna Airport",
      "FI",
      61.943,
      28.945
    ],
    [
      "SVO",
      "Moscow",
      "Sheremetyevo International Airport",
      "RU",
      55.977,
      37.387
    ],
    [
      "SVQ",
      "Seville",
      "Seville Airport",
      "ES",
      37.418,
      -5.893
    ],
    [
      "SVX",
      "Yekaterinburg",
      "Koltsovo Airport",
      "RU",
      56.743,
      60.803
    ],
    [
      "SVZ",
      "San Antonio del Tachira",
      "Juan Vicente Gómez International Airport",
      "VE",
      7.841,
      -72.44
    ],
    [
      "SWA",
      "Jieyang (Rongcheng)",
      "Jieyang Chaoshan International Airport",
      "CN",
      23.552,
      116.503
    ],
    [
      "SWF",
      "Newburgh",
      "New York Stewart International Airport",
      "US",
      41.504,
      -74.109
    ],
    [
      "SWO",
      "Stillwater",
      "Stillwater Regional Airport",
      "US",
      36.162,
      -97.086
    ],
    [
      "SXB",
      "Strasbourg",
      "Strasbourg Airport",
      "FR",
      48.538,
      7.628
    ],
    [
      "SXM",
      "Sint Maarten",
      "Princess Juliana International Airport",
      "SX",
      18.041,
      -63.109
    ],
    [
      "SXR",
      "Srinagar",
      "Srinagar International Airport",
      "IN",
      33.987,
      74.774
    ],
    [
      "SYD",
      "Sydney (Mascot)",
      "Sydney Kingsford Smith International Airport",
      "AU",
      -33.946,
      151.177
    ],
    [
      "SYO",
      "Shonai",
      "Shonai Airport",
      "JP",
      38.812,
      139.787
    ],
    [
      "SYQ",
      "San Jose",
      "Tobías Bolaños International Airport",
      "CR",
      9.957,
      -84.14
    ],
    [
      "SYR",
      "Syracuse",
      "Syracuse Hancock International Airport",
      "US",
      43.111,
      -76.106
    ],
    [
      "SYS",
      "Saskylakh",
      "Saskylakh Airport",
      "RU",
      71.928,
      114.08
    ],
    [
      "SYX",
      "Sanya (Tianya)",
      "Sanya Phoenix International Airport",
      "CN",
      18.303,
      109.412
    ],
    [
      "SYY",
      "Stornoway, Western Isles",
      "Stornoway Airport",
      "GB",
      58.216,
      -6.331
    ],
    [
      "SYZ",
      "Shiraz",
      "Shiraz Shahid Dastghaib International Airport",
      "IR",
      29.539,
      52.59
    ],
    [
      "SZA",
      "Soyo",
      "Soyo Airport",
      "AO",
      -6.141,
      12.372
    ],
    [
      "SZB",
      "Subang",
      "Sultan Abdul Aziz Shah International Airport",
      "MY",
      3.131,
      101.549
    ],
    [
      "SZF",
      "Samsun",
      "Samsun-Çarşamba Airport",
      "TR",
      41.254,
      36.568
    ],
    [
      "SZG",
      "Salzburg",
      "Salzburg Airport",
      "AT",
      47.793,
      13.004
    ],
    [
      "SZH",
      "Shuozhou",
      "Shuozhou Zirun Airport",
      "CN",
      39.273,
      112.692
    ],
    [
      "SZK",
      "Skukuza",
      "Skukuza Airport",
      "ZA",
      -24.961,
      31.589
    ],
    [
      "SZX",
      "Shenzhen",
      "Shenzhen Bao'an International Airport",
      "CN",
      22.639,
      113.803
    ],
    [
      "SZY",
      "Szymany",
      "Olsztyn-Mazury Airport",
      "PL",
      53.482,
      20.938
    ],
    [
      "SZZ",
      "Szczecin(Glewice)",
      "Solidarity Szczecin–Goleniów Airport",
      "PL",
      53.585,
      14.902
    ],
    [
      "TAB",
      "Scarborough",
      "A.N.R. Robinson International Airport",
      "TT",
      11.15,
      -60.831
    ],
    [
      "TAC",
      "Tacloban City",
      "Daniel Z. Romualdez Airport",
      "PH",
      11.228,
      125.028
    ],
    [
      "TAE",
      "Daegu",
      "Daegu International Airport",
      "KR",
      35.894,
      128.657
    ],
    [
      "TAG",
      "Panglao",
      "Bohol-Panglao International Airport",
      "PH",
      9.573,
      123.77
    ],
    [
      "TAH",
      "Tanna Island",
      "Whitegrass Airport",
      "VU",
      -19.455,
      169.224
    ],
    [
      "TAI",
      "Taiz",
      "Taiz International Airport",
      "YE",
      13.686,
      44.139
    ],
    [
      "TAK",
      "Takamatsu",
      "Takamatsu Airport",
      "JP",
      34.215,
      134.015
    ],
    [
      "TAM",
      "Ciudad Madero",
      "General Francisco Javier Mina International Airport",
      "MX",
      22.293,
      -97.867
    ],
    [
      "TAO",
      "Qingdao (Jiaozhou)",
      "Qingdao Jiaodong International Airport",
      "CN",
      36.362,
      120.088
    ],
    [
      "TAP",
      "Tapachula",
      "Tapachula International Airport",
      "MX",
      14.795,
      -92.37
    ],
    [
      "TAS",
      "Tashkent",
      "Tashkent International Airport",
      "UZ",
      41.258,
      69.281
    ],
    [
      "TAT",
      "Poprad",
      "Poprad-Tatry Airport",
      "SK",
      49.071,
      20.241
    ],
    [
      "TAY",
      "Tartu",
      "Tartu Airport",
      "EE",
      58.307,
      26.686
    ],
    [
      "TAZ",
      "Daşoguz",
      "Dashoguz International Airport",
      "TM",
      41.76,
      59.836
    ],
    [
      "TBB",
      "Tuy Hoa",
      "Dong Tac Airport",
      "VN",
      13.05,
      109.334
    ],
    [
      "TBH",
      "Tablas Island",
      "Tugdan Airport",
      "PH",
      12.311,
      122.085
    ],
    [
      "TBI",
      "Cat Island",
      "New Bight Airport",
      "BS",
      24.315,
      -75.452
    ],
    [
      "TBJ",
      "Tabarka",
      "Tabarka-Aïn Draham International Airport",
      "TN",
      36.98,
      8.877
    ],
    [
      "TBN",
      "Fort Leonard Wood",
      "Waynesville-St. Robert Regional Airport-Forney Field",
      "US",
      37.742,
      -92.141
    ],
    [
      "TBP",
      "Tumbes",
      "Captain Pedro Canga Rodríguez International Airport",
      "PE",
      -3.552,
      -80.381
    ],
    [
      "TBS",
      "Tbilisi",
      "Tbilisi International Airport",
      "GE",
      41.669,
      44.955
    ],
    [
      "TBT",
      "Tabatinga",
      "Tabatinga International Airport",
      "BR",
      -4.256,
      -69.936
    ],
    [
      "TBU",
      "Nuku'alofa",
      "Fua'amotu International Airport",
      "TO",
      -21.241,
      -175.149
    ],
    [
      "TBZ",
      "Tabriz",
      "Tabriz International Airport",
      "IR",
      38.134,
      46.235
    ],
    [
      "TCA",
      "Tennant Creek",
      "Tennant Creek Airport",
      "AU",
      -19.634,
      134.183
    ],
    [
      "TCB",
      "Treasure Cay",
      "Treasure Cay Airport",
      "BS",
      26.745,
      -77.391
    ],
    [
      "TCO",
      "Tumaco",
      "La Florida Airport",
      "CO",
      1.814,
      -78.749
    ],
    [
      "TCP",
      "Taba",
      "Taba International Airport",
      "EG",
      29.594,
      34.776
    ],
    [
      "TCQ",
      "Tacna",
      "Coronel FAP Carlos Ciriani Santa Rosa International Airport",
      "PE",
      -18.053,
      -70.276
    ],
    [
      "TCZ",
      "Baoshan (Tengchong)",
      "Tengchong Tuofeng Airport",
      "CN",
      24.938,
      98.486
    ],
    [
      "TDD",
      "Trinidad",
      "Teniente Av. Jorge Henrich Arauz Airport",
      "BO",
      -14.819,
      -64.918
    ],
    [
      "TDK",
      "Taldykorgan",
      "Taldykorgan Airport",
      "KZ",
      45.123,
      78.443
    ],
    [
      "TDX",
      "Laem Ngop",
      "Trat Airport",
      "TH",
      12.275,
      102.319
    ],
    [
      "TEB",
      "Teterboro",
      "Teterboro Airport",
      "US",
      40.85,
      -74.061
    ],
    [
      "TEE",
      "Tébessi",
      "Cheikh Larbi Tébessi Airport",
      "DZ",
      35.432,
      8.121
    ],
    [
      "TEN",
      "Tongren (Daxing)",
      "Tongren Fenghuang Airport",
      "CN",
      27.883,
      109.309
    ],
    [
      "TEQ",
      "Çorlu",
      "Tekirdağ Çorlu Airport",
      "TR",
      41.138,
      27.919
    ],
    [
      "TER",
      "Praia da Vitória",
      "Lajes Airport",
      "PT",
      38.762,
      -27.091
    ],
    [
      "TET",
      "Tete",
      "Tete Airport",
      "MZ",
      -16.105,
      33.64
    ],
    [
      "TEX",
      "Telluride",
      "Telluride Regional Airport",
      "US",
      37.954,
      -107.908
    ],
    [
      "TEZ",
      "Tezpur Airport",
      "Tezpur Airport",
      "IN",
      26.709,
      92.785
    ],
    [
      "TFF",
      "Tefé",
      "Tefé Airport",
      "BR",
      -3.383,
      -64.724
    ],
    [
      "TFN",
      "Tenerife",
      "Tenerife Norte-Ciudad de La Laguna Airport",
      "ES",
      28.483,
      -16.342
    ],
    [
      "TFS",
      "Tenerife",
      "Tenerife Sur Airport",
      "ES",
      28.044,
      -16.573
    ],
    [
      "TFU",
      "Chengdu (Jianyang)",
      "Chengdu Tianfu International Airport",
      "CN",
      30.313,
      104.441
    ],
    [
      "TGD",
      "Podgorica",
      "Podgorica Airport / Podgorica Golubovci Airbase",
      "ME",
      42.359,
      19.252
    ],
    [
      "TGG",
      "Kuala Terengganu",
      "Sultan Mahmud Airport",
      "MY",
      5.383,
      103.103
    ],
    [
      "TGJ",
      "Tiga",
      "Tiga Airport",
      "NC",
      -21.096,
      167.804
    ],
    [
      "TGM",
      "Recea",
      "Târgu Mureş Transilvania International Airport",
      "RO",
      46.468,
      24.413
    ],
    [
      "TGO",
      "Tongliao",
      "Tongliao Airport",
      "CN",
      43.557,
      122.2
    ],
    [
      "TGR",
      "Touggourt",
      "Touggourt Sidi Madhi Airport",
      "DZ",
      33.068,
      6.089
    ],
    [
      "TGT",
      "Tanga",
      "Tanga Airport",
      "TZ",
      -5.092,
      39.071
    ],
    [
      "TGU",
      "Tegucigalpa",
      "Toncontín Airport",
      "HN",
      14.061,
      -87.217
    ],
    [
      "TGZ",
      "Tuxtla Gutiérrez",
      "Angel Albino Corzo International Airport",
      "MX",
      16.562,
      -93.026
    ],
    [
      "THE",
      "Teresina",
      "Senador Petrônio Portela Airport",
      "BR",
      -5.06,
      -42.824
    ],
    [
      "THG",
      "Biloela",
      "Thangool Airport",
      "AU",
      -24.495,
      150.578
    ],
    [
      "THL",
      "Tachileik",
      "Tachileik Airport",
      "MM",
      20.484,
      99.935
    ],
    [
      "THN",
      "Trollhättan",
      "Trollhättan-Vänersborg Airport",
      "SE",
      58.318,
      12.345
    ],
    [
      "THQ",
      "Tianshui (Maiji)",
      "Tianshui Maijishan Airport",
      "CN",
      34.56,
      105.86
    ],
    [
      "THR",
      "Tehran",
      "Mehrabad International Airport",
      "IR",
      35.689,
      51.314
    ],
    [
      "THS",
      "Sukhothai Airport",
      "Sukhothai Airport",
      "TH",
      17.238,
      99.818
    ],
    [
      "TIA",
      "Rinas",
      "Tirana International Airport Mother Teresa",
      "AL",
      41.415,
      19.721
    ],
    [
      "TIF",
      "Taif",
      "Taif International Airport",
      "SA",
      21.485,
      40.544
    ],
    [
      "TIH",
      "Tuherahera",
      "Tikehau Airport",
      "PF",
      -15.12,
      -148.231
    ],
    [
      "TIJ",
      "Tijuana",
      "General Abelardo L. Rodriguez International Airport",
      "MX",
      32.541,
      -116.97
    ],
    [
      "TIM",
      "Timika",
      "Mozes Kilangin Airport",
      "ID",
      -4.53,
      136.887
    ],
    [
      "TIN",
      "Tindouf",
      "Tindouf Airport",
      "DZ",
      27.7,
      -8.167
    ],
    [
      "TIQ",
      "Tinian Island",
      "Francisco Manglona Borja / Tinian International Airport",
      "MP",
      14.999,
      145.619
    ],
    [
      "TIR",
      "Tirupati",
      "Tirupati International Airport",
      "IN",
      13.632,
      79.54
    ],
    [
      "TIU",
      "Timaru Airport",
      "Timaru Airport",
      "NZ",
      -44.303,
      171.225
    ],
    [
      "TIV",
      "Tivat",
      "Tivat Airport",
      "ME",
      42.405,
      18.723
    ],
    [
      "TIW",
      "Tacoma",
      "Tacoma Narrows Airport",
      "US",
      47.267,
      -122.577
    ],
    [
      "TJA",
      "Tarija",
      "Capitan Oriel Lea Plaza Airport",
      "BO",
      -21.556,
      -64.701
    ],
    [
      "TJG",
      "Tanta-Tabalong",
      "Warukin Airport",
      "ID",
      -2.217,
      115.436
    ],
    [
      "TJH",
      "Toyooka",
      "Konotori Tajima Airport",
      "JP",
      35.513,
      134.787
    ],
    [
      "TJK",
      "Tokat",
      "Tokat Airport",
      "TR",
      40.325,
      36.391
    ],
    [
      "TJM",
      "Tyumen",
      "Roshchino International Airport",
      "RU",
      57.179,
      65.328
    ],
    [
      "TJU",
      "Kulob",
      "Kulob International Airport",
      "TJ",
      37.988,
      69.805
    ],
    [
      "TKD",
      "Sekondi-Takoradi",
      "Takoradi Airport",
      "GH",
      4.896,
      -1.775
    ],
    [
      "TKF",
      "Truckee",
      "Truckee Tahoe Airport",
      "US",
      39.319,
      -120.141
    ],
    [
      "TKG",
      "Bandar Lampung",
      "Radin Inten II International Airport",
      "ID",
      -5.247,
      105.183
    ],
    [
      "TKK",
      "Weno Island",
      "Chuuk International Airport",
      "FM",
      7.462,
      151.843
    ],
    [
      "TKN",
      "Amagi",
      "Tokunoshima Airport",
      "JP",
      27.836,
      128.881
    ],
    [
      "TKP",
      "Takapoto Airport",
      "Takapoto Airport",
      "PF",
      -14.71,
      -145.246
    ],
    [
      "TKS",
      "Tokushima",
      "Tokushima Awaodori Airport / JMSDF Tokushima Air Base",
      "JP",
      34.133,
      134.608
    ],
    [
      "TKU",
      "Turku",
      "Turku Airport",
      "FI",
      60.514,
      22.263
    ],
    [
      "TKX",
      "Takaroa Airport",
      "Takaroa Airport",
      "PF",
      -14.456,
      -145.025
    ],
    [
      "TLC",
      "Toluca",
      "Adolfo López Mateos International Airport",
      "MX",
      19.337,
      -99.566
    ],
    [
      "TLE",
      "Toliara",
      "Toliara Airport",
      "MG",
      -23.383,
      43.728
    ],
    [
      "TLH",
      "Tallahassee",
      "Tallahassee International Airport",
      "US",
      30.401,
      -84.354
    ],
    [
      "TLL",
      "Tallinn",
      "Lennart Meri Tallinn Airport",
      "EE",
      59.413,
      24.833
    ],
    [
      "TLM",
      "Zenata",
      "Zenata – Messali El Hadj Airport",
      "DZ",
      35.013,
      -1.457
    ],
    [
      "TLN",
      "Hyères, Var",
      "Toulon-Hyères Airport",
      "FR",
      43.097,
      6.146
    ],
    [
      "TLQ",
      "Turpan",
      "Turpan Jiaohe Airport",
      "CN",
      43.031,
      89.099
    ],
    [
      "TLS",
      "Toulouse/Blagnac",
      "Toulouse-Blagnac Airport",
      "FR",
      43.629,
      1.364
    ],
    [
      "TLV",
      "Tel Aviv",
      "Ben Gurion International Airport",
      "IL",
      32.011,
      34.887
    ],
    [
      "TME",
      "Tame",
      "Gustavo Vargas Airport",
      "CO",
      6.451,
      -71.76
    ],
    [
      "TMH",
      "Tanah Merah",
      "Tanah Merah Airport",
      "ID",
      -6.097,
      140.304
    ],
    [
      "TMJ",
      "Termez",
      "Termez Airport",
      "UZ",
      37.287,
      67.312
    ],
    [
      "TML",
      "Tamale",
      "Yakubu Tali International Airport",
      "GH",
      9.554,
      -0.866
    ],
    [
      "TMM",
      "Toamasina",
      "Toamasina Ambalamanasy Airport",
      "MG",
      -18.114,
      49.392
    ],
    [
      "TMP",
      "Tampere / Pirkkala",
      "Tampere-Pirkkala Airport",
      "FI",
      61.414,
      23.604
    ],
    [
      "TMR",
      "Tamanrasset",
      "Aguenar – Hadj Bey Akhamok Airport",
      "DZ",
      22.811,
      5.451
    ],
    [
      "TMS",
      "São Tomé",
      "São Tomé International Airport",
      "ST",
      0.378,
      6.712
    ],
    [
      "TMT",
      "Oriximiná",
      "Trombetas Airport",
      "BR",
      -1.49,
      -56.397
    ],
    [
      "TMW",
      "Tamworth",
      "Tamworth Airport",
      "AU",
      -31.078,
      150.845
    ],
    [
      "TMX",
      "Timimoun",
      "Timimoun Airport",
      "DZ",
      29.237,
      0.276
    ],
    [
      "TNA",
      "Jinan (Licheng)",
      "Jinan Yaoqiang International Airport",
      "CN",
      36.857,
      117.216
    ],
    [
      "TND",
      "Trinidad",
      "Alberto Delgado Airport",
      "CU",
      21.788,
      -79.997
    ],
    [
      "TNE",
      "Tanegashima",
      "New Tanegashima Airport",
      "JP",
      30.605,
      130.991
    ],
    [
      "TNG",
      "Tangier",
      "Tangier Ibn Battuta Airport",
      "MA",
      35.732,
      -5.921
    ],
    [
      "TNH",
      "Tonghua",
      "Tonghua Sanyuanpu Airport",
      "CN",
      42.048,
      125.734
    ],
    [
      "TNJ",
      "Tanjung Pinang-Bintan Island",
      "Raja Haji Fisabilillah International Airport",
      "ID",
      0.924,
      104.533
    ],
    [
      "TNN",
      "Tainan (Rende)",
      "Tainan International Airport / Tainan Air Base",
      "TW",
      22.95,
      120.206
    ],
    [
      "TNR",
      "Antananarivo",
      "Ivato International Airport",
      "MG",
      -18.797,
      47.479
    ],
    [
      "TOD",
      "Tioman Island",
      "Tioman Airport",
      "MY",
      2.818,
      104.16
    ],
    [
      "TOE",
      "Tozeur",
      "Tozeur Nefta International Airport",
      "TN",
      33.94,
      8.111
    ],
    [
      "TOF",
      "Tomsk",
      "Tomsk Kamov Airport",
      "RU",
      56.38,
      85.208
    ],
    [
      "TOL",
      "Toledo",
      "Eugene F. Kranz Toledo Express Airport",
      "US",
      41.587,
      -83.808
    ],
    [
      "TOM",
      "Timbuktu",
      "Tombouktou Airport",
      "ML",
      16.73,
      -3.008
    ],
    [
      "TOS",
      "Tromsø",
      "Tromsø Airport",
      "NO",
      69.683,
      18.919
    ],
    [
      "TOU",
      "Touho",
      "Touho Airport",
      "NC",
      -20.79,
      165.26
    ],
    [
      "TOY",
      "Toyama",
      "Toyama Kitokito Airport",
      "JP",
      36.648,
      137.187
    ],
    [
      "TPA",
      "Tampa",
      "Tampa International Airport",
      "US",
      27.976,
      -82.533
    ],
    [
      "TPE",
      "Taoyuan",
      "Taiwan Taoyuan International Airport",
      "TW",
      25.078,
      121.233
    ],
    [
      "TPJ",
      "Taplejung",
      "Taplejung Airport",
      "NP",
      27.351,
      87.695
    ],
    [
      "TPP",
      "Tarapoto",
      "Cadete FAP Guillermo Del Castillo Paredes Airport",
      "PE",
      -6.509,
      -76.373
    ],
    [
      "TPQ",
      "Tepic",
      "Amado Nervo National Airport",
      "MX",
      21.42,
      -104.842
    ],
    [
      "TPS",
      "Trapani (TP)",
      "Vincenzo Florio Airport Trapani-Birgi",
      "IT",
      37.911,
      12.488
    ],
    [
      "TQO",
      "Tulum",
      "Felipe Carrillo Puerto International Airport Tulum",
      "MX",
      20.172,
      -87.66
    ],
    [
      "TRA",
      "Tarama",
      "Tarama Airport",
      "JP",
      24.654,
      124.675
    ],
    [
      "TRC",
      "Torreón",
      "Francisco Sarabia Tinoco International Airport",
      "MX",
      25.562,
      -103.405
    ],
    [
      "TRD",
      "Trondheim",
      "Trondheim Airport, Værnes",
      "NO",
      63.458,
      10.924
    ],
    [
      "TRE",
      "Balemartine, Argyll and Bute",
      "Tiree Airport",
      "GB",
      56.499,
      -6.869
    ],
    [
      "TRF",
      "Sandefjord(Torp)",
      "Sandefjord Airport, Torp",
      "NO",
      59.187,
      10.259
    ],
    [
      "TRG",
      "Tauranga",
      "Tauranga Airport",
      "NZ",
      -37.672,
      176.196
    ],
    [
      "TRI",
      "Blountville",
      "Tri-Cities Regional TN/VA Airport",
      "US",
      36.475,
      -82.407
    ],
    [
      "TRK",
      "Tarakan",
      "Juwata International Airport / Suharnoko Harbani AFB",
      "ID",
      3.325,
      117.564
    ],
    [
      "TRN",
      "Caselle Torinese (TO)",
      "Turin Airport",
      "IT",
      45.201,
      7.65
    ],
    [
      "TRR",
      "Trincomalee",
      "China Bay Airport",
      "LK",
      8.539,
      81.181
    ],
    [
      "TRS",
      "Ronchi dei Legionari/Trieste",
      "Trieste Airport",
      "IT",
      45.828,
      13.467
    ],
    [
      "TRT",
      "Toraja",
      "Toraja Airport",
      "ID",
      -3.184,
      119.919
    ],
    [
      "TRU",
      "Trujillo",
      "Capitán FAP Carlos Martínez de Pinillos International Airport",
      "PE",
      -8.082,
      -79.109
    ],
    [
      "TRV",
      "Thiruvananthapuram",
      "Thiruvananthapuram International Airport",
      "IN",
      8.482,
      76.92
    ],
    [
      "TRW",
      "South Tarawa",
      "Bonriki International Airport",
      "KI",
      1.382,
      173.147
    ],
    [
      "TRZ",
      "Tiruchirappalli",
      "Tiruchirappalli International Airport",
      "IN",
      10.763,
      78.718
    ],
    [
      "TSA",
      "Taipei (Songshan)",
      "Taipei Songshan International Airport",
      "TW",
      25.067,
      121.553
    ],
    [
      "TSF",
      "Treviso (TV)",
      "Treviso Airport",
      "IT",
      45.648,
      12.194
    ],
    [
      "TSJ",
      "Tsushima",
      "Tsushima Airport",
      "JP",
      34.285,
      129.331
    ],
    [
      "TSM",
      "Taos",
      "Taos Regional Airport",
      "US",
      36.452,
      -105.677
    ],
    [
      "TSN",
      "Tianjin",
      "Tianjin Binhai International Airport",
      "CN",
      39.124,
      117.346
    ],
    [
      "TSR",
      "Timişoara",
      "Timișoara Traian Vuia International Airport",
      "RO",
      45.81,
      21.338
    ],
    [
      "TST",
      "Trang",
      "Trang Airport",
      "TH",
      7.509,
      99.617
    ],
    [
      "TSV",
      "Townsville",
      "Townsville Airport / RAAF Base Townsville",
      "AU",
      -19.253,
      146.767
    ],
    [
      "TTA",
      "Tan Tan",
      "Tan Tan Airport",
      "MA",
      28.448,
      -11.162
    ],
    [
      "TTE",
      "Ternate",
      "Sultan Babullah Airport",
      "ID",
      0.831,
      127.382
    ],
    [
      "TTJ",
      "Tottori",
      "Tottori Sand Dunes Conan Airport",
      "JP",
      35.53,
      134.165
    ],
    [
      "TTN",
      "Ewing Township",
      "Trenton Mercer Airport",
      "US",
      40.277,
      -74.813
    ],
    [
      "TTT",
      "Taitung City",
      "Taitung Airport",
      "TW",
      22.755,
      121.102
    ],
    [
      "TTU",
      "Tétouan",
      "Sania Ramel Airport",
      "MA",
      35.594,
      -5.32
    ],
    [
      "TUA",
      "Tulcán",
      "Lieutenant Colonel Luis A. Mantilla International Airport",
      "EC",
      0.81,
      -77.708
    ],
    [
      "TUB",
      "Tubuai Airport",
      "Tubuai Airport",
      "PF",
      -23.365,
      -149.524
    ],
    [
      "TUC",
      "San Miguel de Tucumán",
      "Teniente Benjamín Matienzo International Airport",
      "AR",
      -26.837,
      -65.104
    ],
    [
      "TUF",
      "Tours, Indre-et-Loire",
      "Tours Val de Loire Airport",
      "FR",
      47.432,
      0.728
    ],
    [
      "TUG",
      "Tuguegarao City",
      "Tuguegarao Airport",
      "PH",
      17.643,
      121.733
    ],
    [
      "TUI",
      "Turaif",
      "Turaif Domestic Airport",
      "SA",
      31.692,
      38.732
    ],
    [
      "TUK",
      "Turbat",
      "Turbat International Airport",
      "PK",
      25.985,
      63.029
    ],
    [
      "TUL",
      "Tulsa",
      "Tulsa International Airport",
      "US",
      36.197,
      -95.886
    ],
    [
      "TUN",
      "Tunis",
      "Tunis Carthage International Airport",
      "TN",
      36.851,
      10.227
    ],
    [
      "TUO",
      "Taupo",
      "Taupo Airport",
      "NZ",
      -38.74,
      176.084
    ],
    [
      "TUP",
      "Tupelo",
      "Tupelo Regional Airport",
      "US",
      34.268,
      -88.77
    ],
    [
      "TUR",
      "Tucuruí",
      "Tucuruí Airport",
      "BR",
      -3.786,
      -49.72
    ],
    [
      "TUS",
      "Tucson",
      "Tucson International Airport",
      "US",
      32.115,
      -110.938
    ],
    [
      "TUU",
      "Tabuk",
      "Prince Sultan bin Abdulaziz International Airport",
      "SA",
      28.371,
      36.625
    ],
    [
      "TVC",
      "Traverse City",
      "Cherry Capital Airport",
      "US",
      44.741,
      -85.582
    ],
    [
      "TVF",
      "Thief River Falls",
      "Thief River Falls Regional Airport",
      "US",
      48.066,
      -96.185
    ],
    [
      "TVY",
      "Dawei",
      "Dawei Airport",
      "MM",
      14.104,
      98.204
    ],
    [
      "TWF",
      "Twin Falls",
      "Joslin Field Magic Valley Regional Airport",
      "US",
      42.482,
      -114.488
    ],
    [
      "TWT",
      "Bongao",
      "Sanga Sanga Airport",
      "PH",
      5.048,
      119.743
    ],
    [
      "TWU",
      "Tawau",
      "Tawau Airport",
      "MY",
      4.313,
      118.122
    ],
    [
      "TXE",
      "Takengon",
      "Rembele Airport",
      "ID",
      4.721,
      96.852
    ],
    [
      "TXK",
      "Texarkana",
      "Texarkana Regional Airport (Webb Field)",
      "US",
      33.454,
      -93.991
    ],
    [
      "TXN",
      "Huangshan",
      "Huangshan Tunxi International Airport",
      "CN",
      29.733,
      118.256
    ],
    [
      "TYF",
      "Torsby",
      "Torsby Airport",
      "SE",
      60.158,
      12.991
    ],
    [
      "TYL",
      "Talara",
      "Captain Victor Montes Arias International Airport",
      "PE",
      -4.577,
      -81.254
    ],
    [
      "TYN",
      "Taiyuan",
      "Taiyuan Wusu International Airport",
      "CN",
      37.747,
      112.628
    ],
    [
      "TYR",
      "Tyler",
      "Tyler Pounds Regional Airport",
      "US",
      32.354,
      -95.402
    ],
    [
      "TYS",
      "Knoxville/Maryville",
      "McGhee Tyson Airport",
      "US",
      35.811,
      -83.994
    ],
    [
      "TZA",
      "Belize City",
      "Sir Barry Bowen Municipal Airport",
      "BZ",
      17.517,
      -88.196
    ],
    [
      "TZL",
      "Dubrave Gornje",
      "Tuzla International Airport",
      "BA",
      44.46,
      18.724
    ],
    [
      "TZN",
      "Andros",
      "Congo Town Airport",
      "BS",
      24.159,
      -77.59
    ],
    [
      "TZX",
      "Trabzon",
      "Trabzon International Airport",
      "TR",
      40.995,
      39.79
    ],
    [
      "UAI",
      "Suai",
      "Commander in Chief of FALINTIL, Kay Rala Xanana Gusmão, International Airport",
      "TL",
      -9.302,
      125.286
    ],
    [
      "UAQ",
      "San Juan",
      "Domingo Faustino Sarmiento Airport",
      "AR",
      -31.572,
      -68.418
    ],
    [
      "UAR",
      "Bouarfa",
      "Bouarfa Airport",
      "MA",
      32.514,
      -1.983
    ],
    [
      "UBA",
      "Uberaba",
      "Mário de Almeida Franco Airport",
      "BR",
      -19.765,
      -47.965
    ],
    [
      "UBJ",
      "Ube",
      "Yamaguchi Ube Airport",
      "JP",
      33.93,
      131.279
    ],
    [
      "UBN",
      "Ulaanbaatar (Sergelen)",
      "Ulaanbaatar Chinggis Khaan International Airport",
      "MN",
      47.647,
      106.82
    ],
    [
      "UBP",
      "Ubon Ratchathani",
      "Ubon Ratchathani Airport",
      "TH",
      15.251,
      104.87
    ],
    [
      "UCB",
      "Ulanqab",
      "Ulanqab Jining Airport",
      "CN",
      41.13,
      113.107
    ],
    [
      "UCT",
      "Ukhta",
      "Ukhta Airport",
      "RU",
      63.567,
      53.805
    ],
    [
      "UDI",
      "Uberlândia",
      "Ten. Cel. Aviador César Bombonato Airport",
      "BR",
      -18.884,
      -48.226
    ],
    [
      "UDR",
      "Udaipur",
      "Maharana Pratap Airport",
      "IN",
      24.618,
      73.896
    ],
    [
      "UEL",
      "Quelimane",
      "Quelimane Airport",
      "MZ",
      -17.855,
      36.869
    ],
    [
      "UEO",
      "Kumejima",
      "Kumejima Airport",
      "JP",
      26.363,
      126.714
    ],
    [
      "UET",
      "Quetta",
      "Quetta International Airport",
      "PK",
      30.251,
      66.938
    ],
    [
      "UFA",
      "Ufa",
      "Ufa International Airport",
      "RU",
      54.557,
      55.874
    ],
    [
      "UGA",
      "Bulgan",
      "Bulgan Airport",
      "MN",
      48.855,
      103.476
    ],
    [
      "UGC",
      "Urgench",
      "Urgench International Airport",
      "UZ",
      41.583,
      60.643
    ],
    [
      "UGU",
      "Bilogai",
      "Bilorai Airport",
      "ID",
      -3.74,
      137.031
    ],
    [
      "UIB",
      "Quibdó",
      "El Caraño Airport",
      "CO",
      5.691,
      -76.641
    ],
    [
      "UIH",
      "Quy Nohn",
      "Phu Cat Airport",
      "VN",
      13.955,
      109.042
    ],
    [
      "UIN",
      "Quincy",
      "Quincy Regional Airport Baldwin Field",
      "US",
      39.943,
      -91.195
    ],
    [
      "UIO",
      "Quito",
      "Mariscal Sucre International Airport",
      "EC",
      -0.125,
      -78.354
    ],
    [
      "UKB",
      "Kobe",
      "Kobe Airport",
      "JP",
      34.633,
      135.224
    ],
    [
      "UKE",
      "Bhawanipatna",
      "Utkela Airport",
      "IN",
      20.098,
      83.183
    ],
    [
      "UKK",
      "Ust-Kamenogorsk (Oskemen)",
      "Oskemen International Airport",
      "KZ",
      50.035,
      82.496
    ],
    [
      "UKX",
      "Ust-Kut",
      "Ust-Kut Airport",
      "RU",
      56.857,
      105.73
    ],
    [
      "ULG",
      "Ölgii",
      "Ölgii Mongolei International Airport",
      "MN",
      48.993,
      89.923
    ],
    [
      "ULH",
      "Al-Ula",
      "Al-Ula International Airport",
      "SA",
      26.484,
      38.117
    ],
    [
      "ULK",
      "Lensk",
      "Lensk Airport",
      "RU",
      60.724,
      114.825
    ],
    [
      "ULO",
      "Ulaangom",
      "Ulaangom Airport",
      "MN",
      50.067,
      91.938
    ],
    [
      "ULP",
      "Quilpie Airport",
      "Quilpie Airport",
      "AU",
      -26.609,
      144.254
    ],
    [
      "ULU",
      "Gulu",
      "Gulu Airport",
      "UG",
      2.806,
      32.272
    ],
    [
      "ULV",
      "Ulyanovsk",
      "Ulyanovsk Baratayevka Airport",
      "RU",
      54.27,
      48.226
    ],
    [
      "ULY",
      "Cherdakly",
      "Ulyanovsk Vostochny Airport",
      "RU",
      54.401,
      48.803
    ],
    [
      "UME",
      "Umeå",
      "Umeå Airport",
      "SE",
      63.792,
      20.283
    ],
    [
      "UNI",
      "Union Island",
      "Union Island International Airport",
      "VC",
      12.6,
      -61.412
    ],
    [
      "UNK",
      "Unalakleet",
      "Unalakleet Airport",
      "US",
      63.888,
      -160.799
    ],
    [
      "UNN",
      "Ranong",
      "Ranong Airport",
      "TH",
      9.778,
      98.586
    ],
    [
      "UPG",
      "Makassar",
      "Sultan Hasanuddin International Airport",
      "ID",
      -5.076,
      119.554
    ],
    [
      "UPN",
      "Uruapan",
      "Uruapan - Licenciado y General Ignacio Lopez Rayon International Airport",
      "MX",
      19.397,
      -102.039
    ],
    [
      "URA",
      "Uralsk",
      "Manshuk Mametova International Airport",
      "KZ",
      51.152,
      51.544
    ],
    [
      "URC",
      "Ürümqi",
      "Ürümqi Tianshan International Airport",
      "CN",
      43.914,
      87.479
    ],
    [
      "URE",
      "Kuressaare",
      "Kuressaare Airport",
      "EE",
      58.23,
      22.51
    ],
    [
      "URG",
      "Uruguaiana",
      "Rubem Berta Airport",
      "BR",
      -29.782,
      -57.038
    ],
    [
      "URJ",
      "Uray",
      "Uray Airport",
      "RU",
      60.103,
      64.827
    ],
    [
      "URT",
      "Surat Thani",
      "Surat Thani Airport",
      "TH",
      9.133,
      99.136
    ],
    [
      "URY",
      "Gurayat",
      "Gurayat Domestic Airport",
      "SA",
      31.412,
      37.279
    ],
    [
      "USA",
      "Concord",
      "Concord-Padgett Regional Airport",
      "US",
      35.388,
      -80.709
    ],
    [
      "USH",
      "Ushuaia",
      "Ushuaia - Malvinas Argentinas International Airport",
      "AR",
      -54.843,
      -68.296
    ],
    [
      "USK",
      "Usinsk",
      "Usinsk Airport",
      "RU",
      66.005,
      57.367
    ],
    [
      "USM",
      "Na Thon (Ko Samui Island)",
      "Samui International Airport",
      "TH",
      9.548,
      100.062
    ],
    [
      "USN",
      "Ulsan",
      "Ulsan Airport",
      "KR",
      35.593,
      129.352
    ],
    [
      "USR",
      "Ust-Nera",
      "Ust-Nera Airport",
      "RU",
      64.55,
      143.115
    ],
    [
      "UST",
      "St Augustine",
      "Northeast Florida Regional Airport",
      "US",
      29.959,
      -81.34
    ],
    [
      "USU",
      "Coron",
      "Francisco B. Reyes (Busuanga) Airport",
      "PH",
      12.122,
      120.101
    ],
    [
      "UTH",
      "Udon Thani",
      "Udon Thani International Airport",
      "TH",
      17.386,
      102.789
    ],
    [
      "UTN",
      "Upington",
      "Upington Airport",
      "ZA",
      -28.4,
      21.264
    ],
    [
      "UTO",
      "Utopia Creek",
      "Indian Mountain LRRS Airport",
      "US",
      65.993,
      -153.704
    ],
    [
      "UTP",
      "Rayong",
      "U-Tapao–Rayong–Pattaya International Airport",
      "TH",
      12.68,
      101.005
    ],
    [
      "UTT",
      "Mthatha",
      "K. D. Matanzima Airport",
      "ZA",
      -31.546,
      28.673
    ],
    [
      "UUA",
      "Bugulma",
      "Bugulma Airport",
      "RU",
      54.641,
      52.8
    ],
    [
      "UUD",
      "Ulan Ude",
      "Baikal International Airport",
      "RU",
      51.809,
      107.44
    ],
    [
      "UUS",
      "Yuzhno-Sakhalinsk",
      "Yuzhno-Sakhalinsk International Airport",
      "RU",
      46.885,
      142.717
    ],
    [
      "UVE",
      "Ouvéa",
      "Ouvéa Airport",
      "NC",
      -20.641,
      166.573
    ],
    [
      "UVF",
      "Vieux Fort",
      "Hewanorra International Airport",
      "LC",
      13.733,
      -60.953
    ],
    [
      "UYL",
      "Nyala",
      "Nyala Airport",
      "SD",
      12.053,
      24.956
    ],
    [
      "UYN",
      "Yulin",
      "Yulin Yuyang Airport",
      "CN",
      38.36,
      109.591
    ],
    [
      "UYU",
      "Quijarro",
      "Joya Andina International Airport",
      "BO",
      -20.441,
      -66.858
    ],
    [
      "VAA",
      "Vaasa",
      "Vaasa Airport",
      "FI",
      63.05,
      21.763
    ],
    [
      "VAI",
      "Vanimo",
      "Vanimo Airport",
      "PG",
      -2.693,
      141.303
    ],
    [
      "VAM",
      "Maamigili",
      "Villa International Airport Maamigili",
      "MV",
      3.472,
      72.833
    ],
    [
      "VAN",
      "Van",
      "Van Ferit Melen Airport",
      "TR",
      38.468,
      43.332
    ],
    [
      "VAQ",
      "Vanavara",
      "Vanavara Airport",
      "RU",
      60.356,
      102.31
    ],
    [
      "VAR",
      "Varna",
      "Varna Airport",
      "BG",
      43.232,
      27.825
    ],
    [
      "VAS",
      "Sivas",
      "Sivas Nuri Demirağ Airport",
      "TR",
      39.814,
      36.904
    ],
    [
      "VAV",
      "Vava'u Island",
      "Vava'u International Airport",
      "TO",
      -18.585,
      -173.962
    ],
    [
      "VAW",
      "Vardø",
      "Vardø Airport, Svartnes",
      "NO",
      70.355,
      31.045
    ],
    [
      "VBS",
      "Montichiari (BS)",
      "Brescia Gabriele d'Annunzio Airport",
      "IT",
      45.429,
      10.331
    ],
    [
      "VBY",
      "Visby",
      "Visby Airport",
      "SE",
      57.663,
      18.346
    ],
    [
      "VCA",
      "Can Tho",
      "Can Tho International Airport",
      "VN",
      10.083,
      105.709
    ],
    [
      "VCE",
      "Venezia (VE)",
      "Venice Marco Polo Airport",
      "IT",
      45.505,
      12.352
    ],
    [
      "VCP",
      "Campinas",
      "Viracopos International Airport",
      "BR",
      -23.007,
      -47.135
    ],
    [
      "VCS",
      "Con Dao",
      "Con Dao Airport",
      "VN",
      8.732,
      106.633
    ],
    [
      "VCT",
      "Victoria",
      "Victoria Regional Airport",
      "US",
      28.853,
      -96.919
    ],
    [
      "VDC",
      "Vitória da Conquista",
      "Glauber de Andrade Rocha Airport",
      "BR",
      -14.908,
      -40.915
    ],
    [
      "VDE",
      "El Hierro Island",
      "El Hierro Airport",
      "ES",
      27.815,
      -17.887
    ],
    [
      "VDH",
      "Dong Hoi",
      "Dong Hoi Airport",
      "VN",
      17.515,
      106.591
    ],
    [
      "VDM",
      "Viedma / Carmen de Patagones",
      "Gobernador Castello Airport",
      "AR",
      -40.869,
      -63
    ],
    [
      "VDO",
      "Van Don",
      "Van Don International Airport",
      "VN",
      21.121,
      107.415
    ],
    [
      "VDS",
      "Vadsø",
      "Vadsø Airport",
      "NO",
      70.065,
      29.845
    ],
    [
      "VDZ",
      "Valdez",
      "Valdez Pioneer Field",
      "US",
      61.133,
      -146.247
    ],
    [
      "VEL",
      "Vernal",
      "Vernal Regional Airport",
      "US",
      40.436,
      -109.512
    ],
    [
      "VEO",
      "Severo-Yeniseysk",
      "Severo-Yeniseysk Airport",
      "RU",
      60.373,
      93.012
    ],
    [
      "VER",
      "Veracruz",
      "General Heriberto Jara International Airport",
      "MX",
      19.14,
      -96.189
    ],
    [
      "VFA",
      "Victoria Falls",
      "Victoria Falls International Airport",
      "ZW",
      -18.097,
      25.837
    ],
    [
      "VGA",
      "Vijayawada",
      "Vijayawada International Airport",
      "IN",
      16.53,
      80.805
    ],
    [
      "VGO",
      "Vigo",
      "Vigo Airport",
      "ES",
      42.232,
      -8.627
    ],
    [
      "VHM",
      "Vilhelmina",
      "Vilhelmina South Lapland Airport",
      "SE",
      64.579,
      16.834
    ],
    [
      "VIE",
      "Vienna",
      "Vienna International Airport",
      "AT",
      48.11,
      16.57
    ],
    [
      "VIG",
      "El Vigía",
      "Juan Pablo Pérez Alfonso Airport",
      "VE",
      8.624,
      -71.673
    ],
    [
      "VII",
      "Vinh",
      "Vinh Airport",
      "VN",
      18.738,
      105.671
    ],
    [
      "VIJ",
      "Spanish Town",
      "Virgin Gorda Airport",
      "VG",
      18.447,
      -64.428
    ],
    [
      "VIL",
      "Dakhla",
      "Dakhla Airport",
      "EH",
      23.718,
      -15.932
    ],
    [
      "VIT",
      "Alava",
      "Vitoria Airport",
      "ES",
      42.883,
      -2.724
    ],
    [
      "VIX",
      "Vitória",
      "Eurico de Aguiar Salles International Airport",
      "BR",
      -20.258,
      -40.285
    ],
    [
      "VKG",
      "Rach Gia",
      "Rach Gia Airport",
      "VN",
      9.958,
      105.132
    ],
    [
      "VKO",
      "Moscow",
      "Vnukovo International Airport",
      "RU",
      55.591,
      37.262
    ],
    [
      "VKT",
      "Vorkuta",
      "Vorkuta Airport",
      "RU",
      67.489,
      63.993
    ],
    [
      "VLC",
      "Valencia",
      "Valencia Airport",
      "ES",
      39.489,
      -0.481
    ],
    [
      "VLD",
      "Valdosta",
      "Valdosta Regional Airport",
      "US",
      30.782,
      -83.277
    ],
    [
      "VLI",
      "Port Vila",
      "Bauerfield International Airport",
      "VU",
      -17.699,
      168.32
    ],
    [
      "VLL",
      "Valladolid",
      "Valladolid Airport",
      "ES",
      41.706,
      -4.852
    ],
    [
      "VLN",
      "Valencia",
      "Arturo Michelena International Airport",
      "VE",
      10.15,
      -67.928
    ],
    [
      "VLV",
      "Valera",
      "Dr. Antonio Nicolás Briceño Airport",
      "VE",
      9.34,
      -70.584
    ],
    [
      "VMU",
      "Baimuru",
      "Baimuru Airport",
      "PG",
      -7.497,
      144.822
    ],
    [
      "VNO",
      "Vilnius",
      "Vilnius International Airport",
      "LT",
      54.634,
      25.286
    ],
    [
      "VNS",
      "Varanasi",
      "Lal Bahadur Shastri International Airport",
      "IN",
      25.452,
      82.863
    ],
    [
      "VNX",
      "Vilanculo",
      "Vilankulo Airport",
      "MZ",
      -22.018,
      35.313
    ],
    [
      "VOG",
      "Volgograd",
      "Volgograd International Airport",
      "RU",
      48.781,
      44.339
    ],
    [
      "VOL",
      "Nea Anchialos",
      "Nea Anchialos National Airport",
      "GR",
      39.22,
      22.794
    ],
    [
      "VOZ",
      "Voronezh",
      "Voronezh International Airport",
      "RU",
      51.814,
      39.231
    ],
    [
      "VPE",
      "Ngiva",
      "Ngjiva Pereira Airport",
      "AO",
      -17.044,
      15.684
    ],
    [
      "VPN",
      "Vopnafjörður",
      "Vopnafjörður Airport",
      "IS",
      65.721,
      -14.851
    ],
    [
      "VPS",
      "Valparaiso",
      "Destin-Fort Walton Beach Airport",
      "US",
      30.481,
      -86.516
    ],
    [
      "VPY",
      "Chimoio",
      "Chimoio Airport",
      "MZ",
      -19.151,
      33.429
    ],
    [
      "VQS",
      "Vieques",
      "Antonio Rivera Rodriguez Airport",
      "PR",
      18.135,
      -65.494
    ],
    [
      "VRA",
      "Matanzas",
      "Juan Gualberto Gomez International Airport",
      "CU",
      23.034,
      -81.435
    ],
    [
      "VRB",
      "Vero Beach",
      "Vero Beach Regional Airport",
      "US",
      27.656,
      -80.418
    ],
    [
      "VRC",
      "Virac",
      "Virac Airport",
      "PH",
      13.576,
      124.206
    ],
    [
      "VRL",
      "Vila Real",
      "Vila Real Airport",
      "PT",
      41.274,
      -7.72
    ],
    [
      "VRN",
      "Caselle (VR)",
      "Verona Villafranca Valerio Catullo Airport",
      "IT",
      45.395,
      10.887
    ],
    [
      "VSA",
      "Villahermosa",
      "Carlos Rovirosa Pérez International Airport",
      "MX",
      17.994,
      -92.818
    ],
    [
      "VSE",
      "Viseu",
      "Aerodromo Goncalves Lobato (Viseu Airport)",
      "PT",
      40.725,
      -7.889
    ],
    [
      "VST",
      "Stockholm / Västerås",
      "Stockholm Västerås Airport",
      "SE",
      59.589,
      16.634
    ],
    [
      "VTE",
      "Vientiane",
      "Wattay International Airport",
      "LA",
      17.985,
      102.567
    ],
    [
      "VTU",
      "Las Tunas",
      "Hermanos Ameijeiras Airport",
      "CU",
      20.988,
      -76.936
    ],
    [
      "VTZ",
      "Visakhapatnam",
      "Alluri Sitarama Raju International Airport (Vizag)",
      "IN",
      17.972,
      83.504
    ],
    [
      "VUP",
      "Valledupar",
      "Alfonso López Pumarejo Airport",
      "CO",
      10.435,
      -73.249
    ],
    [
      "VUS",
      "Velikiy Ustyug",
      "Velikiy Ustyug Airport",
      "RU",
      60.788,
      46.26
    ],
    [
      "VVC",
      "Villavicencio",
      "Vanguardia Airport",
      "CO",
      4.168,
      -73.614
    ],
    [
      "VVI",
      "Santa Cruz",
      "Viru Viru International Airport",
      "BO",
      -17.645,
      -63.135
    ],
    [
      "VVO",
      "Artyom",
      "Vladivostok International Airport",
      "RU",
      43.396,
      132.148
    ],
    [
      "VVZ",
      "Illizi",
      "Illizi Takhamalt Airport",
      "DZ",
      26.723,
      8.623
    ],
    [
      "VXC",
      "Lichinga",
      "Lichinga Airport",
      "MZ",
      -13.274,
      35.266
    ],
    [
      "VXE",
      "São Pedro",
      "Cesaria Evora International Airport",
      "CV",
      16.833,
      -25.055
    ],
    [
      "VXO",
      "Växjö",
      "Växjö Kronoberg Airport",
      "SE",
      56.929,
      14.728
    ],
    [
      "VYI",
      "Vilyuisk",
      "Vilyuisk Airport",
      "RU",
      63.757,
      121.693
    ],
    [
      "WAE",
      "Wadi Al Dawasir",
      "Wadi Al Dawasir Domestic Airport",
      "SA",
      20.504,
      45.2
    ],
    [
      "WAG",
      "Wanganui",
      "Wanganui Airport",
      "NZ",
      -39.963,
      175.024
    ],
    [
      "WAW",
      "Warsaw",
      "Warsaw Chopin Airport",
      "PL",
      52.166,
      20.967
    ],
    [
      "WBM",
      "Wapenamanda",
      "Wapenamanda Airport",
      "PG",
      -5.635,
      143.892
    ],
    [
      "WDH",
      "Windhoek",
      "Hosea Kutako International Airport",
      "NA",
      -22.48,
      17.471
    ],
    [
      "WDS",
      "Shiyan (Maojian)",
      "Shiyan Wudangshan Airport",
      "CN",
      32.593,
      110.906
    ],
    [
      "WEF",
      "Weifang (Kuiwen)",
      "Weifang Nanyuan Airport",
      "CN",
      36.647,
      119.119
    ],
    [
      "WEH",
      "Weihai",
      "Weihai Dashuibo Airport",
      "CN",
      37.187,
      122.229
    ],
    [
      "WEI",
      "Weipa",
      "Weipa Airport",
      "AU",
      -12.677,
      141.923
    ],
    [
      "WGA",
      "Forest Hill",
      "Wagga Wagga Airport",
      "AU",
      -35.163,
      147.468
    ],
    [
      "WGE",
      "Walgett Airport",
      "Walgett Airport",
      "AU",
      -30.033,
      148.126
    ],
    [
      "WGN",
      "Shaoyang (Wugang)",
      "Shaoyang Wugang Airport",
      "CN",
      26.806,
      110.641
    ],
    [
      "WHA",
      "Wuhu",
      "Wuhu Xuanzhou Airport",
      "CN",
      31.105,
      118.667
    ],
    [
      "WHK",
      "Whakatāne",
      "Whakatāne Airport",
      "NZ",
      -37.922,
      176.917
    ],
    [
      "WIC",
      "Wick",
      "Wick John O'Groats Airport",
      "GB",
      58.459,
      -3.093
    ],
    [
      "WIL",
      "Nairobi",
      "Nairobi Wilson Airport",
      "KE",
      -1.322,
      36.815
    ],
    [
      "WIN",
      "Winton Airport",
      "Winton Airport",
      "AU",
      -22.364,
      143.086
    ],
    [
      "WJR",
      "Wajir",
      "Wajir Airport",
      "KE",
      1.733,
      40.092
    ],
    [
      "WJU",
      "Wonju",
      "Wonju Airport / Hoengseong Air Base (K-38/K-46)",
      "KR",
      37.437,
      127.96
    ],
    [
      "WKA",
      "Wanaka",
      "Wanaka Airport",
      "NZ",
      -44.722,
      169.246
    ],
    [
      "WKJ",
      "Wakkanai",
      "Wakkanai Airport",
      "JP",
      45.404,
      141.801
    ],
    [
      "WKK",
      "Aleknagik",
      "Aleknagik / New Airport",
      "US",
      59.283,
      -158.618
    ],
    [
      "WLG",
      "Wellington",
      "Wellington International Airport",
      "NZ",
      -41.327,
      174.807
    ],
    [
      "WLS",
      "Wallis Island",
      "Hihifo Airport",
      "WF",
      -13.239,
      -176.199
    ],
    [
      "WMI",
      "Nowy Dwór Mazowiecki",
      "Warsaw Modlin Airport",
      "PL",
      52.451,
      20.652
    ],
    [
      "WMN",
      "Maroantsetra",
      "Maroantsetra Airport",
      "MG",
      -15.438,
      49.689
    ],
    [
      "WMT",
      "Zunyi",
      "Zunyi Maotai Airport",
      "CN",
      27.962,
      106.435
    ],
    [
      "WMX",
      "Wamena",
      "Wamena Airport",
      "ID",
      -4.097,
      138.952
    ],
    [
      "WNI",
      "Wangi-wangi Island",
      "Matahora Airport",
      "ID",
      -5.292,
      123.636
    ],
    [
      "WNP",
      "Naga",
      "Naga Airport",
      "PH",
      13.585,
      123.27
    ],
    [
      "WNR",
      "Windorah",
      "Windorah Airport",
      "AU",
      -25.411,
      142.668
    ],
    [
      "WNS",
      "Nawabashah",
      "Shaheed Benazirabad Airport",
      "PK",
      26.219,
      68.39
    ],
    [
      "WNZ",
      "Wenzhou (Longwan)",
      "Wenzhou Longwan International Airport",
      "CN",
      27.911,
      120.853
    ],
    [
      "WOS",
      "Wonsan",
      "Wonsan Kalma Airport",
      "KP",
      39.165,
      127.488
    ],
    [
      "WRE",
      "Whangarei",
      "Whangarei Airport",
      "NZ",
      -35.769,
      174.364
    ],
    [
      "WRG",
      "Wrangell",
      "Wrangell Airport",
      "US",
      56.484,
      -132.37
    ],
    [
      "WRO",
      "Wrocław",
      "Copernicus Wrocław Airport",
      "PL",
      51.104,
      16.882
    ],
    [
      "WSI",
      "Sydney",
      "Western Sydney International (Nancy-Bird Walton) Airport",
      "AU",
      -33.883,
      150.713
    ],
    [
      "WST",
      "Westerly",
      "Westerly State Airport",
      "US",
      41.35,
      -71.803
    ],
    [
      "WSZ",
      "Westport",
      "Westport Airport",
      "NZ",
      -41.737,
      171.579
    ],
    [
      "WTB",
      "Toowoomba",
      "Toowoomba Wellcamp Airport",
      "AU",
      -27.558,
      151.793
    ],
    [
      "WUA",
      "Wuhai",
      "Wuhai Airport",
      "CN",
      39.793,
      106.799
    ],
    [
      "WUH",
      "Wuhan (Huangpi)",
      "Wuhan Tianhe International Airport",
      "CN",
      30.775,
      114.214
    ],
    [
      "WUN",
      "Wiluna Airport",
      "Wiluna Airport",
      "AU",
      -26.633,
      120.222
    ],
    [
      "WUS",
      "Wuyishan",
      "Nanping Wuyishan Airport",
      "CN",
      27.702,
      118.001
    ],
    [
      "WUU",
      "Wau",
      "Wau Airport",
      "SS",
      7.726,
      27.975
    ],
    [
      "WUX",
      "Wuxi",
      "Sunan Shuofang International Airport",
      "CN",
      31.497,
      120.43
    ],
    [
      "WUZ",
      "Tangbu",
      "Wuzhou Xijiang Airport",
      "CN",
      23.403,
      111.093
    ],
    [
      "WVB",
      "Walvis Bay(Rooikop)",
      "Walvis Bay International Airport",
      "NA",
      -22.979,
      14.647
    ],
    [
      "WWK",
      "Wewak",
      "Wewak International Airport",
      "PG",
      -3.584,
      143.669
    ],
    [
      "WYA",
      "Whyalla",
      "Whyalla Airport",
      "AU",
      -33.059,
      137.514
    ],
    [
      "WYS",
      "West Yellowstone",
      "Yellowstone Airport",
      "US",
      44.688,
      -111.118
    ],
    [
      "XAI",
      "Xinyang",
      "Xinyang Minggang Airport",
      "CN",
      32.541,
      114.079
    ],
    [
      "XAP",
      "Chapecó",
      "Serafin Enoss Bertaso Airport",
      "BR",
      -27.134,
      -52.657
    ],
    [
      "XBJ",
      "Birjand",
      "Birjand International Airport",
      "IR",
      32.897,
      59.281
    ],
    [
      "XCH",
      "Flying Fish Cove",
      "Christmas Island International Airport",
      "CX",
      -10.45,
      105.691
    ],
    [
      "XCR",
      "Chalons en Champagne",
      "Chalons Vatry airport",
      "FR",
      48.773,
      4.206
    ],
    [
      "XFN",
      "Xiangyang (Xiangzhou)",
      "Xiangyang Liuji Airport",
      "CN",
      32.152,
      112.292
    ],
    [
      "XIC",
      "Liangshan (Xichang)",
      "Xichang Qingshan Airport",
      "CN",
      27.989,
      102.184
    ],
    [
      "XIL",
      "Xilinhot",
      "Xilinhot Airport",
      "CN",
      43.916,
      115.964
    ],
    [
      "XIY",
      "Xi'an",
      "Xi'an Xianyang International Airport",
      "CN",
      34.442,
      108.762
    ],
    [
      "XKS",
      "Kasabonika",
      "Kasabonika Airport",
      "CA",
      53.525,
      -88.643
    ],
    [
      "XMH",
      "Manihi Airport",
      "Manihi Airport",
      "PF",
      -14.435,
      -146.068
    ],
    [
      "XMN",
      "Xiamen",
      "Xiamen Gaoqi International Airport",
      "CN",
      24.544,
      118.127
    ],
    [
      "XMS",
      "Macas",
      "Coronel E Carvajal Airport",
      "EC",
      -2.299,
      -78.121
    ],
    [
      "XNA",
      "Fayetteville/Springdale/Rogers",
      "Northwest Arkansas National Airport",
      "US",
      36.282,
      -94.307
    ],
    [
      "XNN",
      "Haidong (Huzhu Tu Autonomous County)",
      "Xining Caojiabao International Airport",
      "CN",
      36.528,
      102.04
    ],
    [
      "XPL",
      "Palmerola",
      "Palmerola International Airport",
      "HN",
      14.382,
      -87.621
    ],
    [
      "XQP",
      "Quepos",
      "Quepos Managua Airport",
      "CR",
      9.443,
      -84.13
    ],
    [
      "XQU",
      "Qualicum Beach",
      "Qualicum Beach Airport",
      "CA",
      49.337,
      -124.393
    ],
    [
      "XRY",
      "Jerez de la Frontera",
      "Jerez Airport",
      "ES",
      36.745,
      -6.06
    ],
    [
      "XSC",
      "South Caicos",
      "South Caicos Airport",
      "TC",
      21.516,
      -71.529
    ],
    [
      "XSP",
      "Seletar",
      "Seletar Airport",
      "SG",
      1.416,
      103.867
    ],
    [
      "XTG",
      "Thargomindah",
      "Thargomindah Airport",
      "AU",
      -27.986,
      143.812
    ],
    [
      "XUZ",
      "Xuzhou",
      "Xuzhou Guanyin International Airport",
      "CN",
      34.059,
      117.555
    ],
    [
      "XWA",
      "Williston",
      "Williston Basin International Airport",
      "US",
      48.261,
      -103.751
    ],
    [
      "YAA",
      "Anahim Lake",
      "Anahim Lake Airport",
      "CA",
      52.452,
      -125.304
    ],
    [
      "YAG",
      "Fort Frances",
      "Fort Frances Municipal Airport",
      "CA",
      48.656,
      -93.443
    ],
    [
      "YAK",
      "Yakutat",
      "Yakutat Airport",
      "US",
      59.509,
      -139.66
    ],
    [
      "YAM",
      "Sault Ste Marie",
      "Sault Ste Marie Airport",
      "CA",
      46.483,
      -84.508
    ],
    [
      "YAP",
      "Yap Island",
      "Yap International Airport",
      "FM",
      9.499,
      138.083
    ],
    [
      "YAY",
      "St. Anthony",
      "St. Anthony Airport",
      "CA",
      51.392,
      -56.083
    ],
    [
      "YAZ",
      "Tofino",
      "Tofino / Long Beach Airport",
      "CA",
      49.08,
      -125.776
    ],
    [
      "YBC",
      "Baie-Comeau",
      "Baie-Comeau Airport",
      "CA",
      49.133,
      -68.204
    ],
    [
      "YBG",
      "Saguenay",
      "Saguenay-Bagotville Airport",
      "CA",
      48.33,
      -70.992
    ],
    [
      "YBK",
      "Baker Lake",
      "Baker Lake Airport",
      "CA",
      64.299,
      -96.078
    ],
    [
      "YBL",
      "Campbell River",
      "Campbell River Airport",
      "CA",
      49.951,
      -125.271
    ],
    [
      "YBP",
      "Yibin (Cuiping)",
      "Yibin Wuliangye Airport",
      "CN",
      28.858,
      104.526
    ],
    [
      "YBR",
      "Brandon",
      "Brandon Municipal Airport",
      "CA",
      49.91,
      -99.952
    ],
    [
      "YBX",
      "Blanc-Sablon",
      "Lourdes-de-Blanc-Sablon Airport",
      "CA",
      51.444,
      -57.185
    ],
    [
      "YBY",
      "Bonnyville",
      "Bonnyville Airport",
      "CA",
      54.304,
      -110.744
    ],
    [
      "YCB",
      "Cambridge Bay",
      "Cambridge Bay Airport",
      "CA",
      69.108,
      -105.138
    ],
    [
      "YCD",
      "Nanaimo",
      "Nanaimo Airport",
      "CA",
      49.055,
      -123.87
    ],
    [
      "YCG",
      "Castlegar",
      "Castlegar/West Kootenay Regional Airport",
      "CA",
      49.296,
      -117.632
    ],
    [
      "YCM",
      "Niagara-on-the-Lake",
      "Niagara District Airport",
      "CA",
      43.192,
      -79.172
    ],
    [
      "YCU",
      "Yuncheng (Yanhu)",
      "Yuncheng Yanhu International Airport",
      "CN",
      35.118,
      111.034
    ],
    [
      "YDA",
      "Dawson City",
      "Dawson City Airport",
      "CA",
      64.043,
      -139.128
    ],
    [
      "YDF",
      "Deer Lake",
      "Deer Lake Airport",
      "CA",
      49.208,
      -57.396
    ],
    [
      "YDN",
      "Dauphin",
      "Dauphin Barker Airport",
      "CA",
      51.101,
      -100.052
    ],
    [
      "YEG",
      "Edmonton",
      "Edmonton International Airport",
      "CA",
      53.31,
      -113.58
    ],
    [
      "YEI",
      "Yenişehir",
      "Bursa Yenişehir Airport",
      "TR",
      40.255,
      29.563
    ],
    [
      "YEV",
      "Inuvik",
      "Inuvik Mike Zubko Airport",
      "CA",
      68.304,
      -133.483
    ],
    [
      "YFB",
      "Iqaluit",
      "Iqaluit Airport",
      "CA",
      63.756,
      -68.556
    ],
    [
      "YFC",
      "Fredericton",
      "Fredericton International Airport",
      "CA",
      45.869,
      -66.53
    ],
    [
      "YFS",
      "Fort Simpson",
      "Fort Simpson Airport",
      "CA",
      61.76,
      -121.237
    ],
    [
      "YGJ",
      "Yonago",
      "Yonago Kitaro Airport / JASDF Miho Air Base",
      "JP",
      35.492,
      133.236
    ],
    [
      "YGL",
      "La Grande Rivière",
      "La Grande Rivière Airport",
      "CA",
      53.625,
      -77.704
    ],
    [
      "YGP",
      "Gaspé",
      "Michel-Pouliot Gaspé Airport",
      "CA",
      48.775,
      -64.482
    ],
    [
      "YGR",
      "Les Îles-de-la-Madeleine",
      "Îles-de-la-Madeleine Airport",
      "CA",
      47.425,
      -61.779
    ],
    [
      "YGV",
      "Havre-Saint-Pierre",
      "Havre-Saint-Pierre Airport",
      "CA",
      50.282,
      -63.611
    ],
    [
      "YGW",
      "Kuujjuarapik",
      "Kuujjuarapik Airport",
      "CA",
      55.282,
      -77.765
    ],
    [
      "YHM",
      "Hamilton",
      "John C. Munro Hamilton International Airport",
      "CA",
      43.171,
      -79.929
    ],
    [
      "YHU",
      "Montréal",
      "Montréal / Saint-Hubert Metropolitan Airport",
      "CA",
      45.518,
      -73.417
    ],
    [
      "YHY",
      "Hay River",
      "Hay River / Merlyn Carter Airport",
      "CA",
      60.84,
      -115.783
    ],
    [
      "YHZ",
      "Halifax",
      "Halifax / Stanfield International Airport",
      "CA",
      44.881,
      -63.509
    ],
    [
      "YIA",
      "Yogyakarta",
      "Yogyakarta International Airport",
      "ID",
      -7.905,
      110.057
    ],
    [
      "YIC",
      "Yichun",
      "Yichun Mingyueshan Airport",
      "CN",
      27.802,
      114.306
    ],
    [
      "YIE",
      "Arxan",
      "Arxan Yi'ershi Airport",
      "CN",
      47.311,
      119.912
    ],
    [
      "YIF",
      "St-Augustin",
      "St Augustin Airport",
      "CA",
      51.212,
      -58.658
    ],
    [
      "YIH",
      "Yichang (Xiaoting)",
      "Yichang Sanxia Airport",
      "CN",
      30.554,
      111.483
    ],
    [
      "YIN",
      "Ili (Yining / Ghulja)",
      "Ili Yining International Airport",
      "CN",
      43.956,
      81.33
    ],
    [
      "YIV",
      "Island Lake",
      "Island Lake Airport",
      "CA",
      53.857,
      -94.654
    ],
    [
      "YIW",
      "Yiwu/Jinhua",
      "Yiwu Airport",
      "CN",
      29.342,
      120.031
    ],
    [
      "YKA",
      "Kamloops",
      "Kamloops John Moose Fulton Field Regional Airport",
      "CA",
      50.703,
      -120.449
    ],
    [
      "YKF",
      "Breslau",
      "Region of Waterloo International Airport",
      "CA",
      43.461,
      -80.379
    ],
    [
      "YKH",
      "Yingkou (Laobian)",
      "Yingkou Lanqi Airport",
      "CN",
      40.543,
      122.359
    ],
    [
      "YKL",
      "Schefferville",
      "Schefferville Airport",
      "CA",
      54.805,
      -66.805
    ],
    [
      "YKM",
      "Yakima",
      "Yakima Air Terminal McAllister Field",
      "US",
      46.568,
      -120.544
    ],
    [
      "YKO",
      "Hakkari",
      "Hakkari Yüksekova Airport",
      "TR",
      37.55,
      44.238
    ],
    [
      "YKS",
      "Yakutsk",
      "Platon Oyunsky Yakutsk International Airport",
      "RU",
      62.093,
      129.771
    ],
    [
      "YLK",
      "Barrie",
      "Barrie-Lake Simcoe Regional Airport",
      "CA",
      44.485,
      -79.555
    ],
    [
      "YLL",
      "Lloydminster",
      "Lloydminster Airport",
      "CA",
      53.309,
      -110.073
    ],
    [
      "YLW",
      "Kelowna",
      "Kelowna International Airport",
      "CA",
      49.956,
      -119.378
    ],
    [
      "YLX",
      "Yulin",
      "Yulin Fumian Airport",
      "CN",
      22.433,
      110.12
    ],
    [
      "YMM",
      "Fort McMurray",
      "Fort McMurray International Airport",
      "CA",
      56.653,
      -111.222
    ],
    [
      "YMO",
      "Moosonee",
      "Moosonee Airport",
      "CA",
      51.291,
      -80.608
    ],
    [
      "YMS",
      "Yurimaguas",
      "Moises Benzaquen Rengifo Airport",
      "PE",
      -5.894,
      -76.118
    ],
    [
      "YMT",
      "Chibougamau",
      "Chapais Airport",
      "CA",
      49.772,
      -74.528
    ],
    [
      "YMX",
      "Montréal",
      "Montreal Mirabel International Airport",
      "CA",
      45.68,
      -74.039
    ],
    [
      "YNA",
      "Natashquan",
      "Natashquan Airport",
      "CA",
      50.19,
      -61.789
    ],
    [
      "YNB",
      "Yanbu",
      "Prince Abdulmohsen Bin Abdulaziz International Airport",
      "SA",
      24.144,
      38.063
    ],
    [
      "YND",
      "Gatineau",
      "Ottawa / Gatineau Airport",
      "CA",
      45.522,
      -75.564
    ],
    [
      "YNJ",
      "Yanji",
      "Yanji Chaoyangchuan Airport",
      "CN",
      42.883,
      129.451
    ],
    [
      "YNL",
      "Points North Landing",
      "Points North Landing Airport",
      "CA",
      58.277,
      -104.082
    ],
    [
      "YNT",
      "Yantai",
      "Yantai Penglai International Airport",
      "CN",
      37.66,
      120.978
    ],
    [
      "YNY",
      "Gonghang-ro",
      "Yangyang International Airport",
      "KR",
      38.06,
      128.67
    ],
    [
      "YNZ",
      "Yancheng (Tinghu)",
      "Yancheng Nanyang International Airport",
      "CN",
      33.428,
      120.205
    ],
    [
      "YOJ",
      "High Level",
      "High Level Airport",
      "CA",
      58.621,
      -117.165
    ],
    [
      "YOL",
      "Yola",
      "Yola Airport",
      "NG",
      9.258,
      12.43
    ],
    [
      "YOW",
      "Ottawa",
      "Ottawa Macdonald-Cartier International Airport",
      "CA",
      45.322,
      -75.669
    ],
    [
      "YPA",
      "Prince Albert",
      "Prince Albert Glass Field",
      "CA",
      53.214,
      -105.673
    ],
    [
      "YPE",
      "Peace River",
      "Peace River Airport",
      "CA",
      56.227,
      -117.447
    ],
    [
      "YPL",
      "Pickle Lake",
      "Pickle Lake Airport",
      "CA",
      51.446,
      -90.214
    ],
    [
      "YPN",
      "Port-Menier",
      "Port-Menier Airport",
      "CA",
      49.836,
      -64.289
    ],
    [
      "YPQ",
      "Peterborough",
      "Peterborough Regional Airport",
      "CA",
      44.232,
      -78.362
    ],
    [
      "YPR",
      "Prince Rupert",
      "Prince Rupert Airport",
      "CA",
      54.286,
      -130.445
    ],
    [
      "YPW",
      "Powell River",
      "Powell River Airport",
      "CA",
      49.834,
      -124.5
    ],
    [
      "YPX",
      "Puvirnituq",
      "Puvirnituq Airport",
      "CA",
      60.051,
      -77.287
    ],
    [
      "YPY",
      "Fort Chipewyan",
      "Fort Chipewyan Airport",
      "CA",
      58.767,
      -111.117
    ],
    [
      "YPZ",
      "Burns Lake",
      "Burns Lake Airport",
      "CA",
      54.376,
      -125.951
    ],
    [
      "YQA",
      "Gravenhurst",
      "Muskoka Airport",
      "CA",
      44.975,
      -79.307
    ],
    [
      "YQB",
      "Quebec",
      "Quebec Jean Lesage International Airport",
      "CA",
      46.791,
      -71.393
    ],
    [
      "YQD",
      "The Pas",
      "The Pas Airport",
      "CA",
      53.971,
      -101.091
    ],
    [
      "YQG",
      "Windsor",
      "Windsor International Airport",
      "CA",
      42.276,
      -82.956
    ],
    [
      "YQH",
      "Watson Lake",
      "Watson Lake Airport",
      "CA",
      60.117,
      -128.822
    ],
    [
      "YQK",
      "Kenora",
      "Kenora Airport",
      "CA",
      49.788,
      -94.363
    ],
    [
      "YQL",
      "Lethbridge",
      "Lethbridge County Airport",
      "CA",
      49.63,
      -112.8
    ],
    [
      "YQM",
      "Moncton",
      "Greater Moncton Roméo LeBlanc International Airport",
      "CA",
      46.113,
      -64.677
    ],
    [
      "YQN",
      "Nakina",
      "Nakina Airport",
      "CA",
      50.183,
      -86.696
    ],
    [
      "YQQ",
      "Comox",
      "Comox Valley International Airport / CFB Comox",
      "CA",
      49.711,
      -124.887
    ],
    [
      "YQR",
      "Regina",
      "Regina International Airport",
      "CA",
      50.432,
      -104.661
    ],
    [
      "YQT",
      "Thunder Bay",
      "Thunder Bay International Airport",
      "CA",
      48.372,
      -89.324
    ],
    [
      "YQU",
      "Grande Prairie",
      "Grande Prairie Airport",
      "CA",
      55.18,
      -118.885
    ],
    [
      "YQX",
      "Gander",
      "Gander International Airport",
      "CA",
      48.936,
      -54.568
    ],
    [
      "YQY",
      "Sydney",
      "Sydney / J.A. Douglas McCurdy Airport",
      "CA",
      46.161,
      -60.05
    ],
    [
      "YQZ",
      "Quesnel",
      "Quesnel Airport",
      "CA",
      53.026,
      -122.51
    ],
    [
      "YRB",
      "Resolute Bay",
      "Resolute Bay Airport",
      "CA",
      74.717,
      -94.969
    ],
    [
      "YRJ",
      "Roberval",
      "Roberval Airport",
      "CA",
      48.52,
      -72.266
    ],
    [
      "YRL",
      "Red Lake",
      "Red Lake Airport",
      "CA",
      51.067,
      -93.793
    ],
    [
      "YRT",
      "Rankin Inlet",
      "Rankin Inlet Airport",
      "CA",
      62.811,
      -92.116
    ],
    [
      "YSB",
      "Sudbury",
      "Sudbury Airport",
      "CA",
      46.625,
      -80.799
    ],
    [
      "YSF",
      "Stony Rapids",
      "Stony Rapids Airport",
      "CA",
      59.25,
      -105.841
    ],
    [
      "YSJ",
      "Saint John",
      "Saint John Airport",
      "CA",
      45.316,
      -65.89
    ],
    [
      "YSM",
      "Fort Smith",
      "Fort Smith Airport",
      "CA",
      60.02,
      -111.962
    ],
    [
      "YSQ",
      "Qian Gorlos Mongol Autonomous County",
      "Songyuan Chaganhu Airport",
      "CN",
      44.931,
      124.552
    ],
    [
      "YTH",
      "Thompson",
      "Thompson Airport",
      "CA",
      55.801,
      -97.864
    ],
    [
      "YTS",
      "Timmins",
      "Timmins/Victor M. Power",
      "CA",
      48.57,
      -81.377
    ],
    [
      "YTY",
      "Yangzhou",
      "Yangzhou Taizhou Airport",
      "CN",
      32.563,
      119.72
    ],
    [
      "YTZ",
      "Toronto",
      "Billy Bishop Toronto City Airport",
      "CA",
      43.628,
      -79.396
    ],
    [
      "YUL",
      "Montréal",
      "Montreal / Pierre Elliott Trudeau International Airport",
      "CA",
      45.468,
      -73.742
    ],
    [
      "YUM",
      "Yuma",
      "Yuma International Airport / Marine Corps Air Station Yuma",
      "US",
      32.651,
      -114.609
    ],
    [
      "YUS",
      "Yushu (Batang)",
      "Yushu Batang Airport",
      "CN",
      32.836,
      97.036
    ],
    [
      "YUX",
      "Sanirajak",
      "Hall Beach Airport",
      "CA",
      68.776,
      -81.243
    ],
    [
      "YUY",
      "Rouyn-Noranda",
      "Rouyn Noranda Airport",
      "CA",
      48.206,
      -78.836
    ],
    [
      "YVB",
      "Bonaventure",
      "Bonaventure Airport",
      "CA",
      48.071,
      -65.46
    ],
    [
      "YVC",
      "La Ronge",
      "La Ronge Airport",
      "CA",
      55.151,
      -105.262
    ],
    [
      "YVO",
      "Val-d'Or",
      "Val-d'Or Airport",
      "CA",
      48.053,
      -77.783
    ],
    [
      "YVP",
      "Kuujjuaq",
      "Kuujjuaq Airport",
      "CA",
      58.096,
      -68.427
    ],
    [
      "YVQ",
      "Norman Wells",
      "Norman Wells Airport",
      "CA",
      65.282,
      -126.798
    ],
    [
      "YVR",
      "Vancouver",
      "Vancouver International Airport",
      "CA",
      49.194,
      -123.184
    ],
    [
      "YVV",
      "Wiarton",
      "Wiarton Airport",
      "CA",
      44.746,
      -81.107
    ],
    [
      "YWG",
      "Winnipeg",
      "Winnipeg / James Armstrong Richardson International Airport",
      "CA",
      49.91,
      -97.24
    ],
    [
      "YWK",
      "Wabush",
      "Wabush Airport",
      "CA",
      52.922,
      -66.864
    ],
    [
      "YWL",
      "Williams Lake",
      "Williams Lake Airport",
      "CA",
      52.183,
      -122.054
    ],
    [
      "YXC",
      "Cranbrook",
      "Cranbrook/Canadian Rockies International Airport",
      "CA",
      49.611,
      -115.782
    ],
    [
      "YXE",
      "Saskatoon",
      "Saskatoon John G. Diefenbaker International Airport",
      "CA",
      52.171,
      -106.701
    ],
    [
      "YXH",
      "Medicine Hat",
      "Medicine Hat Regional Airport",
      "CA",
      50.019,
      -110.721
    ],
    [
      "YXJ",
      "Fort Saint John",
      "Fort St John / North Peace Regional Airport",
      "CA",
      56.238,
      -120.74
    ],
    [
      "YXL",
      "Sioux Lookout",
      "Sioux Lookout Airport",
      "CA",
      50.114,
      -91.905
    ],
    [
      "YXS",
      "Prince George",
      "Prince George (International) Airport",
      "CA",
      53.884,
      -122.667
    ],
    [
      "YXT",
      "Terrace",
      "Northwest Regional Airport Terrace-Kitimat",
      "CA",
      54.468,
      -128.576
    ],
    [
      "YXU",
      "London",
      "London International Airport",
      "CA",
      43.033,
      -81.149
    ],
    [
      "YXX",
      "Abbotsford",
      "Abbotsford International Airport",
      "CA",
      49.025,
      -122.361
    ],
    [
      "YXY",
      "Whitehorse",
      "Whitehorse / Erik Nielsen International Airport",
      "CA",
      60.709,
      -135.066
    ],
    [
      "YYA",
      "Yueyang (Yueyanglou)",
      "Yueyang Sanhe Airport",
      "CN",
      29.312,
      113.282
    ],
    [
      "YYB",
      "North Bay",
      "North Bay Jack Garland Airport",
      "CA",
      46.364,
      -79.423
    ],
    [
      "YYC",
      "Calgary",
      "Calgary International Airport",
      "CA",
      51.119,
      -114.01
    ],
    [
      "YYD",
      "Smithers",
      "Smithers Airport",
      "CA",
      54.825,
      -127.183
    ],
    [
      "YYE",
      "Fort Nelson",
      "Fort Nelson Airport",
      "CA",
      58.836,
      -122.597
    ],
    [
      "YYF",
      "Penticton",
      "Penticton Regional Airport",
      "CA",
      49.463,
      -119.602
    ],
    [
      "YYG",
      "Charlottetown",
      "Charlottetown Airport",
      "CA",
      46.289,
      -63.125
    ],
    [
      "YYJ",
      "Victoria",
      "Victoria International Airport",
      "CA",
      48.647,
      -123.428
    ],
    [
      "YYL",
      "Lynn Lake",
      "Lynn Lake Airport",
      "CA",
      56.864,
      -101.076
    ],
    [
      "YYQ",
      "Churchill",
      "Churchill Airport",
      "CA",
      58.739,
      -94.065
    ],
    [
      "YYR",
      "Goose Bay",
      "Goose Bay Airport",
      "CA",
      53.319,
      -60.426
    ],
    [
      "YYT",
      "St. John's",
      "St. John's International Airport",
      "CA",
      47.619,
      -52.752
    ],
    [
      "YYY",
      "Mont-Joli",
      "Mont Joli Airport",
      "CA",
      48.609,
      -68.208
    ],
    [
      "YYZ",
      "Toronto",
      "Toronto Pearson International Airport",
      "CA",
      43.676,
      -79.629
    ],
    [
      "YZF",
      "Yellowknife",
      "Yellowknife International Airport",
      "CA",
      62.463,
      -114.44
    ],
    [
      "YZP",
      "Sandspit",
      "Sandspit Airport",
      "CA",
      53.254,
      -131.814
    ],
    [
      "YZS",
      "Coral Harbour",
      "Coral Harbour Airport",
      "CA",
      64.193,
      -83.359
    ],
    [
      "YZT",
      "Port Hardy",
      "Port Hardy Airport",
      "CA",
      50.681,
      -127.367
    ],
    [
      "YZU",
      "Whitecourt",
      "Whitecourt Airport",
      "CA",
      54.144,
      -115.787
    ],
    [
      "YZV",
      "Sept-Îles",
      "Sept-Îles Airport",
      "CA",
      50.223,
      -66.266
    ],
    [
      "YZY",
      "Zhangye (Ganzhou)",
      "Zhangye Ganzhou Airport",
      "CN",
      38.802,
      100.675
    ],
    [
      "ZAD",
      "Zadar",
      "Zadar Airport",
      "HR",
      44.097,
      15.354
    ],
    [
      "ZAG",
      "Velika Gorica",
      "Zagreb Franjo Tuđman International Airport",
      "HR",
      45.743,
      16.069
    ],
    [
      "ZAH",
      "Zahedan",
      "Zahedan International Airport",
      "IR",
      29.476,
      60.906
    ],
    [
      "ZAL",
      "Valdivia",
      "Pichoy Airport",
      "CL",
      -39.65,
      -73.086
    ],
    [
      "ZAM",
      "Zamboanga",
      "Zamboanga International Airport",
      "PH",
      6.922,
      122.06
    ],
    [
      "ZAT",
      "Zhaotong",
      "Zhaotong Zhaoyang Airport",
      "CN",
      27.206,
      103.692
    ],
    [
      "ZAZ",
      "Zaragoza",
      "Zaragoza Airport",
      "ES",
      41.666,
      -1.042
    ],
    [
      "ZBF",
      "South Tetagouche",
      "Bathurst Airport",
      "CA",
      47.63,
      -65.739
    ],
    [
      "ZBR",
      "Konarak",
      "Chabahar Konarak International Airport",
      "IR",
      25.443,
      60.382
    ],
    [
      "ZCL",
      "Zacatecas",
      "General Leobardo C. Ruiz International Airport",
      "MX",
      22.895,
      -102.687
    ],
    [
      "ZCO",
      "Temuco",
      "La Araucanía International Airport",
      "CL",
      -38.926,
      -72.651
    ],
    [
      "ZEL",
      "Bella Bella",
      "Bella Bella (Campbell Island) Airport",
      "CA",
      52.185,
      -128.157
    ],
    [
      "ZHA",
      "Zhanjiang",
      "Zhanjiang Wuchuan International Airport",
      "CN",
      21.482,
      110.59
    ],
    [
      "ZHY",
      "Zhongwei (Shapotou)",
      "Zhongwei Shapotou Airport",
      "CN",
      37.573,
      105.154
    ],
    [
      "ZIA",
      "Moscow",
      "Zhukovsky International Airport",
      "RU",
      55.553,
      38.15
    ],
    [
      "ZIG",
      "Ziguinchor",
      "Ziguinchor Airport",
      "SN",
      12.556,
      -16.283
    ],
    [
      "ZIH",
      "Ixtapa",
      "Ixtapa-Zihuatanejo International Airport",
      "MX",
      17.602,
      -101.461
    ],
    [
      "ZIX",
      "Zhigansk",
      "Zhigansk Airport",
      "RU",
      66.797,
      123.361
    ],
    [
      "ZKP",
      "Zyryanka",
      "Zyryanka Airport",
      "RU",
      65.749,
      150.889
    ],
    [
      "ZLO",
      "Manzanillo",
      "Playa de Oro International Airport",
      "MX",
      19.145,
      -104.559
    ],
    [
      "ZMT",
      "Masset",
      "Masset Airport",
      "CA",
      54.028,
      -132.125
    ],
    [
      "ZND",
      "Zinder",
      "Zinder Airport",
      "NE",
      13.779,
      8.984
    ],
    [
      "ZNE",
      "Newman",
      "Newman Airport",
      "AU",
      -23.418,
      119.803
    ],
    [
      "ZNZ",
      "Zanzibar",
      "Abeid Amani Karume International Airport",
      "TZ",
      -6.222,
      39.225
    ],
    [
      "ZOS",
      "Osorno",
      "Cañal Bajo Carlos Hott Siebert Airport",
      "CL",
      -40.611,
      -73.061
    ],
    [
      "ZQN",
      "Queenstown",
      "Queenstown Airport",
      "NZ",
      -45.019,
      168.746
    ],
    [
      "ZQZ",
      "Zhangjiakou",
      "Zhangjiakou Ningyuan Airport",
      "CN",
      40.739,
      114.933
    ],
    [
      "ZRH",
      "Zurich",
      "Zürich Airport",
      "CH",
      47.458,
      8.548
    ],
    [
      "ZSA",
      "San Salvador",
      "San Salvador International Airport",
      "BS",
      24.063,
      -74.523
    ],
    [
      "ZSE",
      "Saint-Pierre",
      "Saint-Pierre Pierrefonds Airport",
      "RE",
      -21.319,
      55.423
    ],
    [
      "ZSJ",
      "Sandy Lake",
      "Sandy Lake Airport",
      "CA",
      53.064,
      -93.344
    ],
    [
      "ZTH",
      "Zakynthos",
      'Zakynthos International Airport "Dionysios Solomos"',
      "GR",
      37.751,
      20.884
    ],
    [
      "ZUH",
      "Zhuhai (Jinwan)",
      "Zhuhai Jinwan Airport",
      "CN",
      22.006,
      113.376
    ],
    [
      "ZYI",
      "Zunyi",
      "Zunyi Xinzhou Airport",
      "CN",
      27.811,
      107.247
    ],
    [
      "ZYL",
      "Sylhet",
      "Osmany International Airport",
      "BD",
      24.964,
      91.865
    ]
  ];
  const AIRPORTS = rows.map((r) => ({ iata: r[0], city: r[1], name: r[2], country: r[3], lat: r[4], lon: r[5] }));
  function searchAirports(q) {
    const s = (q || "").trim().toLowerCase();
    if (!s)
      return AIRPORTS.filter((a) => ["JFK", "LAX", "LHR", "ORD", "ATL", "SFO", "MIA", "DFW"].includes(a.iata));
    return AIRPORTS.filter((a) => a.iata.toLowerCase().startsWith(s) || a.city.toLowerCase().includes(s) || a.name.toLowerCase().includes(s)).slice(0, 30);
  }
  const PRODUCT_IDS = {
    single: "askpilot.briefing.credit",
    // consumable $4.99, buy once use once, repeatable
    weekly: "askpilot.pro.weekly",
    // auto-renewable $6.99/week, no trial
    yearly: "askpilot.pro.yearly"
    // auto-renewable $19.99/year, Best Value
  };
  const API_BASE = "https://ykp.yuchetech.com/askpilot/api";
  const TERMS_URL = "https://ykp.yuchetech.com/askpilot/terms.html";
  const PRIVACY_URL = "https://ykp.yuchetech.com/askpilot/privacy.html";
  const SUPPORT_URL = "https://ykp.yuchetech.com/askpilot/support.html";
  const K = {
    pro: "ap_pro",
    proExpiry: "ap_pro_expiry",
    proPlan: "ap_pro_plan",
    unlockedTrips: "ap_unlocked_trips",
    freeUsed: "ap_free_conclusion_used",
    trips: "ap_trips",
    singleCredits: "ap_single_credits",
    processedTxns: "ap_processed_single_txns"
  };
  const PERIOD_DAYS = { weekly: 7, yearly: 365 };
  const isPro = () => {
    if (!uni.getStorageSync(K.pro))
      return false;
    const exp = Number(uni.getStorageSync(K.proExpiry) || 0);
    return exp > Date.now();
  };
  const setPro = (v, plan, fromTs) => {
    if (!v) {
      uni.setStorageSync(K.pro, "");
      uni.setStorageSync(K.proExpiry, "");
      uni.setStorageSync(K.proPlan, "");
      return;
    }
    uni.setStorageSync(K.pro, 1);
    if (plan)
      uni.setStorageSync(K.proPlan, plan);
    if (PERIOD_DAYS[plan]) {
      const cur = Number(uni.getStorageSync(K.proExpiry) || 0);
      const next = (fromTs || Date.now()) + PERIOD_DAYS[plan] * 864e5;
      uni.setStorageSync(K.proExpiry, Math.max(cur, next));
    }
  };
  const getProState = () => ({
    hasProMarker: !!uni.getStorageSync(K.pro),
    plan: uni.getStorageSync(K.proPlan) || "",
    expiry: Number(uni.getStorageSync(K.proExpiry) || 0)
  });
  const clearExpiredPro = () => {
    const s = getProState();
    if (!s.hasProMarker || s.expiry > Date.now())
      return false;
    setPro(false);
    return true;
  };
  const asArray = (v) => Array.isArray(v) ? v : [];
  const unlockTrip = (key) => {
    const list = asArray(uni.getStorageSync(K.unlockedTrips));
    if (!list.includes(key)) {
      list.push(key);
      uni.setStorageSync(K.unlockedTrips, list);
    }
  };
  const addSingleCredit = () => uni.setStorageSync(K.singleCredits, (Number(uni.getStorageSync(K.singleCredits)) || 0) + 1);
  const grantSingleOnce = (txnId, tripKey) => {
    const done = asArray(uni.getStorageSync(K.processedTxns));
    if (txnId && done.includes(txnId))
      return false;
    if (tripKey)
      unlockTrip(tripKey);
    else
      addSingleCredit();
    if (txnId) {
      done.push(txnId);
      uni.setStorageSync(K.processedTxns, done.slice(-200));
    }
    return true;
  };
  const consumeSingleCredit = (key) => {
    const n = Number(uni.getStorageSync(K.singleCredits)) || 0;
    if (n <= 0)
      return false;
    uni.setStorageSync(K.singleCredits, n - 1);
    unlockTrip(key);
    return true;
  };
  const isTripUnlocked = (key) => isPro() || asArray(uni.getStorageSync(K.unlockedTrips)).includes(key);
  const freeConclusionUsed = () => !!uni.getStorageSync(K.freeUsed);
  const freeConclusionKey = () => {
    const v = uni.getStorageSync(K.freeUsed);
    return typeof v === "string" && v !== "1" ? v : "";
  };
  const markFreeConclusionUsed = (key) => uni.setStorageSync(K.freeUsed, key || 1);
  const listTrips = () => asArray(uni.getStorageSync(K.trips)).filter((t) => t && t.key && t.briefing && t.briefing.overall);
  const saveTrip = (trip) => {
    const trips = listTrips().filter((t) => t.key !== trip.key);
    trips.unshift(trip);
    uni.setStorageSync(K.trips, trips.slice(0, 30));
  };
  const removeTrip = (key) => uni.setStorageSync(K.trips, listTrips().filter((t) => t.key !== key));
  function fetchBriefing(origin, dest, departureISO) {
    return new Promise((resolve, reject) => {
      uni.request({
        url: `${API_BASE}/briefing?origin=${encodeURIComponent(origin)}&dest=${encodeURIComponent(dest)}&departure=${encodeURIComponent(departureISO)}`,
        timeout: 6e4,
        success: (res) => {
          const d = res.data;
          const num = (v) => typeof v === "number" && isFinite(v);
          const ok = res.statusCode === 200 && d && Array.isArray(d.segments) && d.segments.length && d.segments.every((s) => s && num(s.lat) && num(s.lon) && ["smooth", "light", "moderate", "unknown"].includes(s.level)) && d.overall && d.overall.level && d.overall.conclusion && d.overall.bumpiestWindow && d.origin && d.destination && num(d.origin.lat) && num(d.origin.lon) && num(d.destination.lat) && num(d.destination.lon);
          if (ok) {
            if (!Array.isArray(d.sources))
              d.sources = [];
            resolve(d);
          } else
            reject(new Error(d && d.error || "Could not load your briefing. Please retry."));
        },
        fail: () => reject(new Error("Network problem. Check your connection and retry."))
      });
    });
  }
  async function ensureFullBriefing(trip) {
    if (!trip || trip.briefing.segments && trip.briefing.segments.length)
      return trip;
    const briefing = await fetchBriefing(trip.origin, trip.dest, trip.departure);
    const updated = { ...trip, briefing };
    saveTrip(updated);
    return updated;
  }
  const tripKeyOf = (origin, dest, dateStr) => `${origin}-${dest}-${dateStr}`;
  const _imports_0 = "/static/icon-1024.png";
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _sfc_main$9 = {
    data() {
      const d = new Date(Date.now() + 864e5);
      const pad = (n) => String(n).padStart(2, "0");
      const fmt = (x) => x.getFullYear() + "-" + pad(x.getMonth() + 1) + "-" + pad(x.getDate());
      const maxDate = fmt(new Date(Date.now() + 5 * 864e5));
      return {
        fromQ: "",
        toQ: "",
        from: null,
        to: null,
        fromList: [],
        toList: [],
        date: fmt(d),
        maxDate,
        time: "09:00",
        loading: false,
        error: ""
      };
    },
    methods: {
      search(q) {
        return searchAirports(q);
      },
      pick(which, a) {
        if (which === "from") {
          this.from = a;
          this.fromQ = a.iata + " · " + a.city;
          this.fromList = [];
        } else {
          this.to = a;
          this.toQ = a.iata + " · " + a.city;
          this.toList = [];
        }
      },
      async check() {
        if (this.loading)
          return;
        this.error = "";
        if (!this.from || !this.to) {
          this.error = "Please choose both airports from the list.";
          return;
        }
        if (this.from.iata === this.to.iata) {
          this.error = "Departure and arrival airports must differ.";
          return;
        }
        const dep = /* @__PURE__ */ new Date(this.date + "T" + this.time + ":00");
        if (isNaN(dep.getTime())) {
          this.error = "Please pick a valid departure date and time.";
          return;
        }
        if (dep < new Date(Date.now() - 36e5)) {
          this.error = "Departure time is in the past.";
          return;
        }
        if (dep > new Date(Date.now() + 120 * 36e5)) {
          this.error = "Forecasts open 5 days before departure. Please check back closer to your flight.";
          return;
        }
        this.loading = true;
        try {
          const briefing = await fetchBriefing(this.from.iata, this.to.iata, dep.toISOString());
          const key = tripKeyOf(this.from.iata, this.to.iata, this.date);
          if (!isTripUnlocked(key))
            consumeSingleCredit(key);
          const toSave = isTripUnlocked(key) ? briefing : { ...briefing, segments: [] };
          try {
            saveTrip({
              key,
              origin: this.from.iata,
              dest: this.to.iata,
              date: this.date,
              time: this.time,
              departure: dep.toISOString(),
              briefing: toSave,
              savedAt: Date.now()
            });
          } catch (e) {
            this.error = "Your outlook loaded but could not be saved on this device. Free up space and retry.";
            return;
          }
          if (freeConclusionUsed() && !isTripUnlocked(key)) {
            uni.navigateTo({
              url: "/pages/paywall/paywall?key=" + encodeURIComponent(key),
              fail: () => {
                this.error = "Could not open the unlock page. Please retry.";
              }
            });
            return;
          }
          if (!isTripUnlocked(key))
            markFreeConclusionUsed(key);
          uni.navigateTo({
            url: "/pages/conclusion/conclusion?key=" + encodeURIComponent(key),
            fail: () => {
              this.error = "Could not open your outlook. Find it under My Trips.";
            }
          });
        } catch (e) {
          this.error = e.message || "Something went wrong. Please retry.";
        } finally {
          this.loading = false;
        }
      }
    }
  };
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", null, [
      vue.createElementVNode("view", { class: "card hero" }, [
        vue.createElementVNode("image", {
          class: "logo",
          src: _imports_0,
          mode: "aspectFit"
        }),
        vue.createElementVNode("view", { class: "h1" }, "Will your flight be bumpy?"),
        vue.createElementVNode("view", { class: "muted" }, "A calm, pilot-style briefing for your exact route — before you fly."),
        vue.createElementVNode("view", { class: "badge" }, "Global Forecast")
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "label" }, "From"),
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            class: "input",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $data.fromQ = $event),
            placeholder: "City or airport code",
            onInput: _cache[1] || (_cache[1] = ($event) => {
              $data.from = null;
              $data.fromList = $options.search($data.fromQ);
            })
          },
          null,
          544
          /* NEED_HYDRATION, NEED_PATCH */
        ), [
          [vue.vModelText, $data.fromQ]
        ]),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.fromList, (a) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: "f" + a.iata,
              class: "airport",
              onClick: ($event) => $options.pick("from", a)
            }, [
              vue.createElementVNode(
                "text",
                { class: "code" },
                vue.toDisplayString(a.iata),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString(a.city) + " · " + vue.toDisplayString(a.name),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        vue.createElementVNode("view", { class: "label" }, "To"),
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            class: "input",
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $data.toQ = $event),
            placeholder: "City or airport code",
            onInput: _cache[3] || (_cache[3] = ($event) => {
              $data.to = null;
              $data.toList = $options.search($data.toQ);
            })
          },
          null,
          544
          /* NEED_HYDRATION, NEED_PATCH */
        ), [
          [vue.vModelText, $data.toQ]
        ]),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($data.toList, (a) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: "t" + a.iata,
              class: "airport",
              onClick: ($event) => $options.pick("to", a)
            }, [
              vue.createElementVNode(
                "text",
                { class: "code" },
                vue.toDisplayString(a.iata),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString(a.city) + " · " + vue.toDisplayString(a.name),
                1
                /* TEXT */
              )
            ], 8, ["onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        vue.createElementVNode("view", { class: "label" }, "Departure date"),
        vue.createElementVNode("picker", {
          mode: "date",
          value: $data.date,
          end: $data.maxDate,
          onChange: _cache[4] || (_cache[4] = ($event) => $data.date = $event.detail.value)
        }, [
          vue.createElementVNode(
            "view",
            { class: "input" },
            vue.toDisplayString($data.date),
            1
            /* TEXT */
          )
        ], 40, ["value", "end"]),
        vue.createElementVNode("view", { class: "label" }, "Departure time"),
        vue.createElementVNode("picker", {
          mode: "time",
          value: $data.time,
          onChange: _cache[5] || (_cache[5] = ($event) => $data.time = $event.detail.value)
        }, [
          vue.createElementVNode(
            "view",
            { class: "input" },
            vue.toDisplayString($data.time),
            1
            /* TEXT */
          )
        ], 40, ["value"]),
        $data.error ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: "error"
          },
          vue.toDisplayString($data.error),
          1
          /* TEXT */
        )) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode(
          "view",
          {
            class: "btn-primary",
            onClick: _cache[6] || (_cache[6] = (...args) => $options.check && $options.check(...args))
          },
          vue.toDisplayString($data.loading ? "Checking…" : "Check Turbulence"),
          1
          /* TEXT */
        ),
        vue.createElementVNode("view", { class: "muted center" }, "First flight outlook is free. Forecast guidance, not a guarantee.")
      ])
    ]);
  }
  const PagesHomeHome = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/home/home.vue"]]);
  const _sfc_main$8 = {
    data() {
      return { trip: null, key: "", unlocked: false, allowed: false };
    },
    computed: {
      b() {
        return this.trip.briefing;
      },
      levelLabel() {
        return { smooth: "Mostly Smooth", light: "Light Bumpiness Possible", moderate: "A Bumpier Stretch Expected" }[this.b.overall.level];
      },
      windowText() {
        const w = this.b.overall.bumpiestWindow;
        return Math.round(w.fromMinute / 6) / 10 + "–" + Math.round(w.toMinute / 6) / 10 + " hours into the flight";
      },
      updatedText() {
        return new Date(this.b.updatedAt).toLocaleString();
      }
    },
    onLoad(q) {
      this.key = q.key || "";
      this.refresh();
    },
    // Entitlement lives in storage (not reactive): refresh on every show so
    // returning from the paywall reflects a just-completed purchase.
    onShow() {
      this.refresh();
    },
    methods: {
      refresh() {
        if (!this.key)
          return;
        this.trip = listTrips().find((t) => t.key === this.key) || this.trip;
        this.unlocked = isTripUnlocked(this.key);
        this.allowed = this.unlocked || !freeConclusionUsed() || freeConclusionKey() === this.key;
      },
      go(p) {
        uni.navigateTo({
          url: p + "?key=" + encodeURIComponent(this.key),
          fail: () => uni.showToast({ title: "Could not open page", icon: "none" })
        });
      },
      share() {
        uni.shareWithSystem({
          type: "text",
          summary: this.b.route + ": " + this.b.overall.conclusion + " — via AskPilot",
          fail: () => uni.showToast({ title: "Sharing unavailable", icon: "none" })
        });
      }
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    return $data.trip && $data.allowed ? (vue.openBlock(), vue.createElementBlock("view", { key: 0 }, [
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode(
          "view",
          { class: "route" },
          vue.toDisplayString($options.b.route),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["level", $options.b.overall.level])
          },
          vue.toDisplayString($options.levelLabel),
          3
          /* TEXT, CLASS */
        ),
        vue.createElementVNode(
          "view",
          { class: "h1" },
          vue.toDisplayString($options.b.overall.conclusion),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "view",
          { class: "muted" },
          "Bumpiest window: " + vue.toDisplayString($options.windowText),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "view",
          { class: "muted" },
          "Updated " + vue.toDisplayString($options.updatedText) + " · " + vue.toDisplayString($options.b.estimateNote),
          1
          /* TEXT */
        )
      ]),
      $data.unlocked ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "card"
      }, [
        vue.createElementVNode("view", {
          class: "btn-primary",
          onClick: _cache[0] || (_cache[0] = ($event) => $options.go("/pages/briefing/briefing"))
        }, "See Pilot Briefing"),
        vue.createElementVNode("view", {
          class: "btn-ghost",
          style: { "margin-top": "10px" },
          onClick: _cache[1] || (_cache[1] = ($event) => $options.go("/pages/routemap/routemap"))
        }, "Route Map")
      ])) : (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "card"
      }, [
        vue.createElementVNode("view", {
          class: "h1",
          style: { "font-size": "20px" }
        }, "Want the full pilot briefing?"),
        vue.createElementVNode("view", { class: "muted" }, "Segment-by-segment timeline, why it may bump, what pilots do, route map and offline access."),
        vue.createElementVNode("view", {
          class: "btn-primary",
          style: { "margin-top": "14px" },
          onClick: _cache[2] || (_cache[2] = ($event) => $options.go("/pages/paywall/paywall"))
        }, "Unlock Briefing")
      ])),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", {
          class: "btn-ghost",
          onClick: _cache[3] || (_cache[3] = (...args) => $options.share && $options.share(...args))
        }, "Share Outlook")
      ])
    ])) : $data.trip ? (vue.openBlock(), vue.createElementBlock("view", {
      key: 1,
      class: "card"
    }, [
      vue.createElementVNode("view", {
        class: "h1",
        style: { "font-size": "20px" }
      }, "This outlook is locked"),
      vue.createElementVNode("view", { class: "muted" }, "Your free first conclusion was already used. Unlock this flight to see its outlook and full briefing."),
      vue.createElementVNode("view", {
        class: "btn-primary",
        style: { "margin-top": "14px" },
        onClick: _cache[4] || (_cache[4] = ($event) => $options.go("/pages/paywall/paywall"))
      }, "Unlock")
    ])) : (vue.openBlock(), vue.createElementBlock("view", {
      key: 2,
      class: "card"
    }, [
      vue.createElementVNode("view", { class: "muted" }, "Trip not found. Go back and check a flight first.")
    ]));
  }
  const PagesConclusionConclusion = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/conclusion/conclusion.vue"]]);
  const _sfc_main$7 = {
    data() {
      return { trip: null, key: "", unlocked: false };
    },
    computed: {
      b() {
        return this.trip.briefing;
      },
      updatedText() {
        return new Date(this.b.updatedAt).toLocaleString();
      },
      sourceNames() {
        return this.b.sources.map((s) => s.name).join(" · ");
      }
    },
    onLoad(q) {
      this.key = q.key || "";
      this.refresh();
    },
    onShow() {
      this.refresh();
    },
    methods: {
      async refresh() {
        if (!this.key)
          return;
        this.trip = listTrips().find((t) => t.key === this.key) || this.trip;
        this.unlocked = isTripUnlocked(this.key);
        if (this.trip && this.unlocked && !(this.trip.briefing.segments || []).length) {
          try {
            this.trip = await ensureFullBriefing(this.trip);
          } catch (e) {
            uni.showToast({ title: "Could not load full briefing — check connection", icon: "none", duration: 3e3 });
          }
        }
      },
      go(p) {
        uni.navigateTo({
          url: p + "?key=" + encodeURIComponent(this.key),
          fail: () => uni.showToast({ title: "Could not open page", icon: "none" })
        });
      },
      phaseLabel(s) {
        return s.phase === "climb" ? "Climb" : s.phase === "descent" ? "Descent" : "Cruise " + s.index;
      },
      timeLabel(s) {
        return Math.round(s.fromMinute / 6) / 10 + "–" + Math.round(s.toMinute / 6) / 10 + "h";
      }
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return $data.trip && $data.unlocked ? (vue.openBlock(), vue.createElementBlock("view", { key: 0 }, [
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode(
          "view",
          {
            class: "h1",
            style: { "font-size": "21px" }
          },
          vue.toDisplayString($options.b.overall.conclusion),
          1
          /* TEXT */
        ),
        vue.createElementVNode("view", { class: "band" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($options.b.segments, (s) => {
              return vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: s.index,
                  class: vue.normalizeClass(["seg", s.level])
                },
                null,
                2
                /* CLASS */
              );
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createElementVNode(
          "view",
          { class: "muted" },
          "Updated " + vue.toDisplayString($options.updatedText) + " · " + vue.toDisplayString($options.b.estimateNote),
          1
          /* TEXT */
        )
      ]),
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($options.b.segments, (s) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            class: "card",
            key: "d" + s.index
          }, [
            vue.createElementVNode("view", { class: "seghead" }, [
              vue.createElementVNode(
                "text",
                {
                  class: vue.normalizeClass(["dot", s.level])
                },
                null,
                2
                /* CLASS */
              ),
              vue.createElementVNode(
                "text",
                { class: "segtitle" },
                vue.toDisplayString($options.phaseLabel(s)) + " · " + vue.toDisplayString($options.timeLabel(s)),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "text",
                { class: "seglevel" },
                vue.toDisplayString(s.level),
                1
                /* TEXT */
              )
            ]),
            s.advisory && s.advisory.length ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "advisory"
            }, "Official advisory covers this stretch.")) : vue.createCommentVNode("v-if", true),
            vue.createElementVNode("view", { class: "para" }, [
              vue.createElementVNode("text", { class: "k" }, "Why: "),
              vue.createTextVNode(
                vue.toDisplayString(s.why),
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode("view", { class: "para" }, [
              vue.createElementVNode("text", { class: "k" }, "Pilots: "),
              vue.createTextVNode(
                vue.toDisplayString(s.pilotHandling),
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode("view", { class: "para" }, [
              vue.createElementVNode("text", { class: "k" }, "You: "),
              vue.createTextVNode(
                vue.toDisplayString(s.passengerTips),
                1
                /* TEXT */
              )
            ])
          ]);
        }),
        128
        /* KEYED_FRAGMENT */
      )),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", {
          class: "btn-ghost",
          onClick: _cache[0] || (_cache[0] = ($event) => $options.go("/pages/routemap/routemap"))
        }, "Route Map"),
        vue.createElementVNode(
          "view",
          {
            class: "muted",
            style: { "margin-top": "10px" }
          },
          "Saved on this device — available offline. Sources: " + vue.toDisplayString($options.sourceNames),
          1
          /* TEXT */
        )
      ])
    ])) : (vue.openBlock(), vue.createElementBlock("view", {
      key: 1,
      class: "card"
    }, [
      vue.createElementVNode("view", {
        class: "h1",
        style: { "font-size": "20px" }
      }, "This briefing is locked"),
      vue.createElementVNode("view", {
        class: "btn-primary",
        style: { "margin-top": "14px" },
        onClick: _cache[1] || (_cache[1] = ($event) => $options.go("/pages/paywall/paywall"))
      }, "Unlock")
    ]));
  }
  const PagesBriefingBriefing = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/briefing/briefing.vue"]]);
  const _sfc_main$6 = {
    data() {
      return { trip: null, key: "", unlocked: false, mapError: "" };
    },
    computed: { b() {
      return this.trip.briefing;
    } },
    onLoad(q) {
      this.key = q.key || "";
      this.refresh();
    },
    onReady() {
      if (this.trip && this.unlocked && this.b && Array.isArray(this.b.segments) && this.b.segments.length)
        this.draw();
    },
    // Returning from the paywall after unlocking: refresh entitlement and
    // draw (canvas was not mounted while locked).
    onShow() {
      const was = this.unlocked;
      this.refresh();
      if (this.trip && this.unlocked && !was)
        this.$nextTick(() => this.draw());
    },
    methods: {
      async refresh() {
        if (!this.key)
          return;
        this.trip = listTrips().find((t) => t.key === this.key) || this.trip;
        this.unlocked = isTripUnlocked(this.key);
        if (this.trip && this.unlocked && !(this.trip.briefing.segments || []).length) {
          try {
            this.trip = await ensureFullBriefing(this.trip);
            this.mapError = "";
            this.$nextTick(() => this.draw());
          } catch (e) {
            this.mapError = "Could not load route data. Check your connection and retry.";
            uni.showToast({ title: "Could not load full briefing — check connection", icon: "none", duration: 3e3 });
          }
        } else if (this.trip && this.unlocked) {
          this.mapError = "";
          this.$nextTick(() => this.draw());
        }
      },
      goPaywall() {
        uni.navigateTo({
          url: "/pages/paywall/paywall?key=" + encodeURIComponent(this.key),
          fail: () => uni.showToast({ title: "Could not open page", icon: "none" })
        });
      },
      draw() {
        const briefing = this.b;
        if (!briefing || !briefing.origin || !briefing.destination) {
          this.mapError = "Route data is incomplete.";
          return;
        }
        const segments = Array.isArray(briefing.segments) ? briefing.segments : [];
        if (!segments.length) {
          this.mapError = "Route segments are not available yet.";
          return;
        }
        const ctx = uni.createCanvasContext("routeCanvas", this);
        const W = 320, H = 220, pad = 26;
        const pts = segments.filter((s) => Number.isFinite(Number(s.lat)) && Number.isFinite(Number(s.lon))).map((s) => ({ lat: Number(s.lat), lon: Number(s.lon), level: s.level }));
        const origin = { lat: Number(briefing.origin.lat), lon: Number(briefing.origin.lon) };
        const destination = { lat: Number(briefing.destination.lat), lon: Number(briefing.destination.lon) };
        if (!Number.isFinite(origin.lat) || !Number.isFinite(origin.lon) || !Number.isFinite(destination.lat) || !Number.isFinite(destination.lon)) {
          this.mapError = "Route coordinates are not available.";
          return;
        }
        const all = [origin, ...pts, destination];
        if (all.length < 2) {
          this.mapError = "Route coordinates are not available.";
          return;
        }
        this.mapError = "";
        const base = all[0].lon;
        all.forEach((p) => {
          while (p.lon - base > 180)
            p.lon -= 360;
          while (p.lon - base < -180)
            p.lon += 360;
        });
        const lats = all.map((p) => p.lat), lons = all.map((p) => p.lon);
        const minLa = Math.min(...lats), maxLa = Math.max(...lats);
        const minLo = Math.min(...lons), maxLo = Math.max(...lons);
        const X = (lon) => pad + (lon - minLo) / Math.max(1, maxLo - minLo) * (W - 2 * pad);
        const Y = (lat) => H - pad - (lat - minLa) / Math.max(1, maxLa - minLa) * (H - 2 * pad);
        ctx.setFillStyle("#EEF2F7");
        ctx.fillRect(0, 0, W, H);
        const colors = { smooth: "#22C55E", light: "#EAB308", moderate: "#F97316" };
        for (let i = 0; i < all.length - 1; i++) {
          const segment = pts.length ? pts[Math.min(Math.max(i, 0), pts.length - 1)] : null;
          ctx.beginPath();
          ctx.setStrokeStyle(segment && colors[segment.level] || "#94A3B8");
          ctx.setLineWidth(5);
          ctx.setLineCap("round");
          ctx.moveTo(X(all[i].lon), Y(all[i].lat));
          ctx.lineTo(X(all[i + 1].lon), Y(all[i + 1].lat));
          ctx.stroke();
        }
        ctx.setFillStyle("#0B1324");
        ctx.setFontSize(13);
        ctx.fillText(briefing.origin.iata || "", X(all[0].lon) - 12, Y(all[0].lat) - 10);
        ctx.fillText(briefing.destination.iata || "", X(all[all.length - 1].lon) - 12, Y(all[all.length - 1].lat) - 10);
        ctx.draw();
      }
    }
  };
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return $data.trip && $data.unlocked ? (vue.openBlock(), vue.createElementBlock("view", { key: 0 }, [
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode(
          "view",
          {
            class: "h1",
            style: { "font-size": "21px" }
          },
          vue.toDisplayString($options.b.route),
          1
          /* TEXT */
        ),
        vue.createElementVNode("view", { class: "muted" }, "Route map with turbulence segments. Guidance only — not live flight tracking."),
        $data.mapError ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: "muted map-error"
          },
          vue.toDisplayString($data.mapError),
          1
          /* TEXT */
        )) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode("canvas", {
          "canvas-id": "routeCanvas",
          class: "map"
        }),
        vue.createElementVNode("view", { class: "legend" }, [
          vue.createElementVNode("text", { class: "dot smooth" }),
          vue.createElementVNode("text", null, "Smooth"),
          vue.createElementVNode("text", { class: "dot light" }),
          vue.createElementVNode("text", null, "Light"),
          vue.createElementVNode("text", { class: "dot moderate" }),
          vue.createElementVNode("text", null, "Moderate")
        ])
      ])
    ])) : (vue.openBlock(), vue.createElementBlock("view", {
      key: 1,
      class: "card"
    }, [
      vue.createElementVNode("view", { class: "muted" }, "Unlock the briefing to see the route map."),
      vue.createElementVNode("view", {
        class: "btn-primary",
        style: { "margin-top": "14px" },
        onClick: _cache[0] || (_cache[0] = (...args) => $options.goPaywall && $options.goPaywall(...args))
      }, "Unlock")
    ]));
  }
  const PagesRoutemapRoutemap = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/routemap/routemap.vue"]]);
  const _sfc_main$5 = {
    data() {
      return { trips: [] };
    },
    onShow() {
      this.trips = listTrips();
    },
    methods: {
      open(t) {
        if (!isTripUnlocked(t.key) && freeConclusionUsed() && freeConclusionKey() !== t.key) {
          uni.navigateTo({
            url: "/pages/paywall/paywall?key=" + encodeURIComponent(t.key),
            fail: () => uni.showToast({ title: "Could not open unlock page", icon: "none" })
          });
          return;
        }
        uni.navigateTo({
          url: "/pages/conclusion/conclusion?key=" + encodeURIComponent(t.key),
          fail: () => uni.showToast({ title: "Could not open trip", icon: "none" })
        });
      },
      remove(t) {
        uni.showModal({
          title: "Delete this trip?",
          content: "The saved briefing will be removed from this device.",
          success: (r) => {
            if (r.confirm) {
              removeTrip(t.key);
              this.trips = listTrips();
            }
          }
        });
      }
    }
  };
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", null, [
      !$data.trips.length ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "card"
      }, [
        vue.createElementVNode("view", {
          class: "h1",
          style: { "font-size": "20px" }
        }, "No saved trips yet"),
        vue.createElementVNode("view", { class: "muted" }, "Check a flight and it will be saved here for offline viewing.")
      ])) : vue.createCommentVNode("v-if", true),
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($data.trips, (t) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            class: "card pass",
            key: t.key,
            onClick: ($event) => $options.open(t)
          }, [
            vue.createElementVNode("view", { class: "passhead" }, [
              vue.createElementVNode(
                "text",
                { class: "code" },
                vue.toDisplayString(t.origin),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "arrow" }, "→"),
              vue.createElementVNode(
                "text",
                { class: "code" },
                vue.toDisplayString(t.dest),
                1
                /* TEXT */
              ),
              vue.createElementVNode(
                "text",
                {
                  class: vue.normalizeClass(["dot", t.briefing.overall.level])
                },
                null,
                2
                /* CLASS */
              )
            ]),
            vue.createElementVNode(
              "view",
              { class: "muted" },
              vue.toDisplayString(t.date) + " · " + vue.toDisplayString(t.time) + " · " + vue.toDisplayString(t.briefing.overall.level) + " overall",
              1
              /* TEXT */
            ),
            vue.createElementVNode("view", { class: "row" }, [
              vue.createElementVNode("view", {
                class: "mini danger",
                onClick: vue.withModifiers(($event) => $options.remove(t), ["stop"])
              }, "Delete", 8, ["onClick"])
            ])
          ], 8, ["onClick"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))
    ]);
  }
  const PagesTripsTrips = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/trips/trips.vue"]]);
  const CARDS = [
    {
      id: "why-safe",
      title: "Why turbulence is not dangerous",
      body: "Turbulence is moving air, like waves under a boat. Airliners are tested to withstand forces far stronger than any turbulence you will feel, and wings are designed to flex. In decades of modern aviation, turbulence has not brought down a commercial airliner. It feels dramatic because your body senses motion, not because the aircraft is in danger."
    },
    {
      id: "sounds",
      title: "Strange sounds, explained",
      body: "Bumps after takeoff: landing gear retracting. Whirring before landing: flaps extending. A change in engine pitch: normal power adjustments. A chime: crew communication. Almost every sound has a routine mechanical explanation."
    },
    {
      id: "body",
      title: "Why it feels worse than it is",
      body: "Your inner ear exaggerates vertical movement, and without a horizon reference your brain fills in the worst case. Pilots see the same bumps as small altitude changes of a few feet. Watching the horizon or the wing helps your brain calibrate."
    },
    {
      id: "seat",
      title: "Seat and belt tips",
      body: "Seats over the wing move the least. Keep your belt fastened whenever seated — most turbulence injuries happen to people standing or unbelted. A snug belt also makes the motion feel smaller."
    },
    {
      id: "pilots",
      title: "What pilots actually do",
      body: "Crews get turbulence forecasts before departure, receive reports from aircraft ahead, and simply change altitude or route to find smoother air. Slowing down slightly is also standard. The seatbelt sign is a comfort and precaution tool, not an alarm."
    },
    {
      id: "cope",
      title: "Calming your body in bumps",
      body: 'Plant your feet, relax your shoulders, breathe out slowly longer than you breathe in, and name what you feel: "light chop, like a rough road." Lifting your feet slightly off the floor reduces the vibration you feel.'
    }
  ];
  const _sfc_main$4 = {
    data() {
      return { cards: CARDS, openId: "" };
    },
    methods: { toggle(id) {
      this.openId = this.openId === id ? "" : id;
    } }
  };
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", null, [
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", {
          class: "h1",
          style: { "font-size": "22px" }
        }, "Calm Flying Guide"),
        vue.createElementVNode("view", { class: "muted" }, "Short, honest answers for nervous flyers. Free, always.")
      ]),
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($data.cards, (c) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            class: "card",
            key: c.id,
            onClick: ($event) => $options.toggle(c.id)
          }, [
            vue.createElementVNode(
              "view",
              { class: "title" },
              vue.toDisplayString(c.title),
              1
              /* TEXT */
            ),
            $data.openId === c.id ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 0,
                class: "body"
              },
              vue.toDisplayString(c.body),
              1
              /* TEXT */
            )) : (vue.openBlock(), vue.createElementBlock("view", {
              key: 1,
              class: "muted"
            }, "Tap to read"))
          ], 8, ["onClick"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))
    ]);
  }
  const PagesKnowledgeKnowledge = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/knowledge/knowledge.vue"]]);
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const DAY_MS = 864e5;
  const AUTO_RESTORE_INTERVAL_MS = 6 * 60 * 60 * 1e3;
  const AUTO_RESTORE_KEY = "ap_last_auto_restore_at";
  let channel = null;
  let restorePromise = null;
  let purchasePromise = null;
  function errorText(err) {
    if (err == null)
      return "unknown error";
    if (typeof err === "string")
      return err;
    const code = err.code || err.errCode || "";
    const message = err.errMsg || err.message || "";
    if (code || message)
      return [code && `code=${code}`, message].filter(Boolean).join(" ");
    try {
      return JSON.stringify(err);
    } catch (e) {
      return String(err);
    }
  }
  function getChannel() {
    return new Promise((resolve) => {
      if (channel)
        return resolve(channel);
      uni.getProvider({
        service: "payment",
        success: (res) => {
          formatAppLog("info", "at common/iap.js:37", "[AskPilot IAP] payment providers", (res.providers || []).map((p) => p.id));
          channel = (res.providers || []).find((p) => p.id === "appleiap") || null;
          if (!channel)
            formatAppLog("warn", "at common/iap.js:39", "[AskPilot IAP] appleiap provider is missing from this base");
          resolve(channel);
        },
        fail: (err) => {
          formatAppLog("warn", "at common/iap.js:43", "[AskPilot IAP] getProvider failed:", errorText(err));
          resolve(null);
        }
      });
    });
  }
  function formatPrice(product) {
    if (!product || product.price === void 0 || product.price === null || product.price === "")
      return "";
    if (typeof product.price === "string" && /\d/.test(product.price) && /[$€£¥₹₽₩]|\b[A-Z]{3}\b/.test(product.price))
      return product.price;
    const amount = Number(product.price);
    if (!isFinite(amount))
      return "";
    const local = String(product.pricelocal || "");
    const currencyMatch = local.match(/currency=([A-Z]{3})/i);
    if (!currencyMatch)
      return "";
    const currency = currencyMatch[1].toUpperCase();
    const localeMatch = local.match(/^([a-z]{2,3})[_-]([A-Z]{2})/);
    if (!localeMatch)
      return `${currency} ${amount.toFixed(2)}`;
    const locale = `${localeMatch[1]}-${localeMatch[2]}`;
    try {
      return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount);
    } catch (e) {
      return `${currency} ${amount.toFixed(2)}`;
    }
  }
  async function loadProducts() {
    const prices = { single: "—", weekly: "—", yearly: "—" };
    const ch = await getChannel();
    if (!ch)
      return { prices, ready: false, missing: Object.keys(PRODUCT_IDS), diagnostic: "appleiap provider unavailable" };
    if (!ch.requestProduct) {
      formatAppLog("warn", "at common/iap.js:84", "[AskPilot IAP] appleiap provider has no requestProduct method");
      return { prices, ready: false, missing: Object.keys(PRODUCT_IDS), diagnostic: "requestProduct method unavailable" };
    }
    return new Promise((resolve) => {
      let settled = false;
      const finish = (result) => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        resolve(result);
      };
      const timer = setTimeout(() => {
        const missing = Object.keys(PRODUCT_IDS).filter((k) => prices[k] === "—");
        const diagnostic = `requestProduct timed out; missing=${missing.map((k) => PRODUCT_IDS[k]).join(",")}`;
        formatAppLog("warn", "at common/iap.js:99", "[AskPilot IAP]", diagnostic);
        finish({ prices, ready: false, missing, diagnostic });
      }, 5e3);
      try {
        ch.requestProduct(Object.values(PRODUCT_IDS), (res) => {
          formatAppLog("info", "at common/iap.js:105", "[AskPilot IAP] requestProduct returned", JSON.stringify(res || []));
          (res || []).forEach((p) => {
            const key = Object.keys(PRODUCT_IDS).find((k) => PRODUCT_IDS[k] === p.productid);
            const formatted = formatPrice(p);
            if (key && formatted)
              prices[key] = formatted;
          });
          const missing = Object.keys(PRODUCT_IDS).filter((k) => prices[k] === "—");
          formatAppLog("info", "at common/iap.js:112", "[AskPilot IAP] products", (res || []).map((p) => ({
            productid: p.productid,
            price: p.price,
            pricelocal: p.pricelocal
          })));
          const diagnostic = missing.length ? `products missing or price unavailable: ${missing.map((k) => PRODUCT_IDS[k]).join(",")}` : "";
          if (diagnostic)
            formatAppLog("warn", "at common/iap.js:120", "[AskPilot IAP]", diagnostic);
          finish({ prices, ready: missing.length === 0, missing, diagnostic });
        }, (err) => {
          const diagnostic = `requestProduct failed: ${errorText(err)}`;
          formatAppLog("warn", "at common/iap.js:124", "[AskPilot IAP]", diagnostic);
          finish({ prices, ready: false, missing: Object.keys(PRODUCT_IDS), diagnostic });
        });
      } catch (e) {
        const diagnostic = `requestProduct threw: ${errorText(e)}`;
        formatAppLog("warn", "at common/iap.js:129", "[AskPilot IAP]", diagnostic);
        finish({ prices, ready: false, missing: Object.keys(PRODUCT_IDS), diagnostic });
      }
    });
  }
  function productIdOf(transaction) {
    if (!transaction)
      return "";
    const payment = transaction.payment || {};
    return payment.productid || payment.productId || transaction.productid || transaction.productId || "";
  }
  function transactionIdSuffix(transaction) {
    return String(transaction && transaction.transactionIdentifier || "").slice(-6);
  }
  function parseTransactionDate(value) {
    if (value instanceof Date)
      return value.getTime();
    if (typeof value === "number")
      return value < 1e11 ? value * 1e3 : value;
    if (!value)
      return NaN;
    const text = String(value).trim();
    const match = text.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
    if (match) {
      return new Date(
        Number(match[1]),
        Number(match[2]) - 1,
        Number(match[3]),
        Number(match[4]),
        Number(match[5]),
        Number(match[6])
      ).getTime();
    }
    return new Date(text).getTime();
  }
  function expiryFor(plan, transactionTs) {
    if (plan === "single")
      return Infinity;
    if (plan === "yearly")
      return transactionTs + 365 * DAY_MS;
    return transactionTs + 7 * DAY_MS;
  }
  function validateTransaction(transaction, expectedPlan, allowRestoredState) {
    const productId = productIdOf(transaction);
    const plan = Object.keys(PRODUCT_IDS).find((k) => PRODUCT_IDS[k] === productId);
    const state = transaction && transaction.transactionState;
    const validStates = allowRestoredState ? ["1", "3"] : ["1"];
    const ts = parseTransactionDate(transaction && transaction.transactionDate);
    const now = Date.now();
    const parsed = {
      transaction,
      productId,
      plan,
      state,
      ts,
      exp: plan ? expiryFor(plan, ts) : NaN,
      valid: false,
      reason: ""
    };
    if (!plan)
      parsed.reason = "unknown-product";
    else if (expectedPlan && plan !== expectedPlan)
      parsed.reason = "product-mismatch";
    else if (state !== void 0 && state !== null && state !== "" && !validStates.includes(String(state)))
      parsed.reason = "invalid-state";
    else if (!transaction.transactionIdentifier)
      parsed.reason = "missing-transaction-id";
    else if (!transaction.transactionReceipt)
      parsed.reason = "missing-receipt";
    else if (plan !== "single" && !isFinite(ts))
      parsed.reason = "missing-transaction-date";
    else if (plan !== "single" && ts > now + DAY_MS)
      parsed.reason = "future-transaction-date";
    else
      parsed.valid = true;
    formatAppLog("info", "at common/iap.js:201", "[AskPilot IAP] transaction", {
      productId,
      plan: plan || "",
      transactionState: state,
      transactionDate: transaction && transaction.transactionDate,
      transactionIdSuffix: transactionIdSuffix(transaction),
      hasReceipt: !!(transaction && transaction.transactionReceipt),
      valid: parsed.valid,
      reason: parsed.reason
    });
    return parsed;
  }
  function finishTransaction(ch, transaction, source) {
    const context = {
      source,
      productId: productIdOf(transaction),
      transactionIdSuffix: transactionIdSuffix(transaction)
    };
    const logFailure = (reason, err) => {
      const code = err && (err.errCode ?? err.code);
      const message = typeof err === "string" ? err : err && (err.errMsg || err.message);
      formatAppLog("warn", "at common/iap.js:227", "[AskPilot IAP] finishTransaction failed " + JSON.stringify({
        ...context,
        reason,
        errCode: typeof code === "number" || typeof code === "string" ? code : null,
        errMsg: typeof message === "string" ? message.slice(0, 300) : ""
      }));
    };
    if (!ch || !ch.finishTransaction) {
      logFailure("channel-unavailable");
      return Promise.resolve(false);
    }
    return new Promise((resolve) => {
      let settled = false;
      const done = (ok, reason, err) => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        if (ok)
          formatAppLog("info", "at common/iap.js:244", "[AskPilot IAP] finishTransaction succeeded " + JSON.stringify(context));
        else
          logFailure(reason, err);
        resolve(ok);
      };
      const timer = setTimeout(() => done(false, "timeout"), 3e3);
      try {
        ch.finishTransaction(transaction, () => done(true), (err) => done(false, "channel-error", err));
      } catch (e) {
        done(false, "exception", e);
      }
    });
  }
  function purchase(plan, tripKey) {
    if (purchasePromise)
      return purchasePromise;
    if (!PRODUCT_IDS[plan])
      return Promise.reject(new Error("Unknown product."));
    purchasePromise = (async () => {
      const ch = await getChannel();
      if (!ch)
        throw new Error("Payments unavailable on this device.");
      return new Promise((resolve, reject) => {
        uni.requestPayment({
          provider: "appleiap",
          orderInfo: {
            productid: PRODUCT_IDS[plan],
            // Required so the transaction is not auto-finished before the
            // client has validated it and written the entitlement.
            manualFinishTransaction: true
          },
          success: async (res) => {
            try {
              const parsed = validateTransaction(res, plan, false);
              if (!parsed.valid) {
                const err = new Error("Purchase verification failed. Please use Restore Purchases.");
                err.code = parsed.reason;
                return reject(err);
              }
              if (plan === "single")
                grantSingleOnce(res.transactionIdentifier, tripKey);
              else
                setPro(true, plan, parsed.ts);
              await finishTransaction(ch, res, "purchase");
              resolve(res);
            } catch (e) {
              reject(e);
            }
          },
          fail: (err) => reject(err)
        });
      });
    })();
    return purchasePromise.finally(() => {
      purchasePromise = null;
    });
  }
  async function restoreOnce() {
    const ch = await getChannel();
    if (!ch || !ch.restoreCompletedTransactions) {
      const err = new Error("Restore unavailable on this device.");
      err.code = "restore-unavailable";
      throw err;
    }
    const transactions = await new Promise((resolve, reject) => {
      ch.restoreCompletedTransactions({ manualFinishTransaction: true }, resolve, reject);
    });
    const parsedTransactions = (transactions || []).map((t) => validateTransaction(t, null, true));
    const processed = parsedTransactions.filter((t) => t.valid);
    const ownedTransactions = processed.filter((t) => t.plan !== "single" && t.exp > Date.now());
    const best = ownedTransactions.reduce((winner, item) => !winner || item.exp > winner.exp ? item : winner, null);
    const restoredSingles = processed.filter((t) => t.plan === "single" && grantSingleOnce(t.transaction.transactionIdentifier, null));
    if (best) {
      setPro(true, best.plan, best.ts);
    } else {
      clearExpiredPro();
    }
    await Promise.all(processed.map((t) => finishTransaction(ch, t.transaction, "restore")));
    return {
      status: best || restoredSingles.length ? "owned" : "none",
      owned: !!best || restoredSingles.length > 0,
      singleCredits: restoredSingles.length,
      plan: best ? best.plan : "",
      transactionCount: parsedTransactions.length,
      processedCount: processed.length,
      invalidCount: parsedTransactions.length - processed.length
    };
  }
  function restoreDetailed() {
    if (restorePromise)
      return restorePromise;
    restorePromise = restoreOnce().finally(() => {
      restorePromise = null;
    });
    return restorePromise;
  }
  async function restoreAuto() {
    if (purchasePromise || restorePromise)
      return { status: "skipped", owned: isPro() };
    const state = getProState();
    if (!state.hasProMarker || isPro())
      return { status: "skipped", owned: isPro() };
    const now = Date.now();
    const lastAttempt = Number(uni.getStorageSync(AUTO_RESTORE_KEY) || 0);
    const expiryCrossedSinceLastAttempt = state.expiry > lastAttempt && state.expiry <= now;
    if (lastAttempt && now - lastAttempt < AUTO_RESTORE_INTERVAL_MS && !expiryCrossedSinceLastAttempt) {
      return { status: "throttled", owned: false };
    }
    uni.setStorageSync(AUTO_RESTORE_KEY, now);
    try {
      return await restoreDetailed();
    } catch (e) {
      return { status: "error", owned: false, error: e };
    }
  }
  const _sfc_main$3 = {
    data() {
      return {
        selected: "yearly",
        prices: { single: "—", weekly: "—", yearly: "—" },
        ready: false,
        busy: false,
        error: "",
        key: "",
        terms: TERMS_URL,
        privacy: PRIVACY_URL
      };
    },
    async onLoad(q) {
      this.key = q.key || "";
      try {
        const r = await loadProducts();
        this.prices = r.prices;
        this.ready = r.ready;
        if (!r.ready)
          this.error = "Prices could not be loaded from the App Store. Check your connection and reopen this page.";
      } catch (e) {
        this.ready = false;
        this.error = "Prices could not be loaded from the App Store. Check your connection and reopen this page.";
      }
    },
    methods: {
      back() {
        uni.navigateBack({ fail: () => uni.switchTab({ url: "/pages/home/home" }) });
      },
      // Settings is a tabBar page (navigateTo to it fails); use the webview page.
      openUrl(u) {
        uni.navigateTo({
          url: "/pages/webview/webview?url=" + encodeURIComponent(u),
          fail: () => {
            this.error = "Could not open the page. Please retry.";
          }
        });
      },
      async buy() {
        if (!this.ready || this.busy)
          return;
        this.busy = true;
        this.error = "";
        try {
          await purchase(this.selected, this.key);
          uni.showToast({ title: this.selected === "single" && !this.key ? "Saved for your next flight" : "Unlocked", icon: "success" });
          setTimeout(() => this.back(), 600);
        } catch (e) {
          this.error = e && e.errMsg && /cancel/i.test(e.errMsg) ? "Purchase cancelled." : "Purchase could not be confirmed. If Apple charged you, tap Restore Purchases to recover it, or check your App Store purchase history.";
        } finally {
          this.busy = false;
        }
      },
      async restore() {
        this.busy = true;
        this.error = "";
        try {
          const r = await restoreDetailed();
          if (r.singleCredits && !r.plan) {
            uni.showToast({ title: "Single Flight credit recovered — saved on this device for your next flight", icon: "none", duration: 3e3 });
          } else if (r.owned) {
            uni.showToast({ title: "Restored", icon: "success" });
            setTimeout(() => this.back(), 600);
          } else
            this.error = "No subscription found for this Apple ID. Restore recovers subscriptions only; Single Flight credits are stored on this device.";
        } catch (e) {
          this.error = "Restore is unavailable right now. Please retry.";
        } finally {
          this.busy = false;
        }
      }
    }
  };
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "wrap" }, [
      vue.createElementVNode("view", {
        class: "close",
        onClick: _cache[0] || (_cache[0] = (...args) => $options.back && $options.back(...args))
      }, "✕"),
      vue.createElementVNode("image", {
        class: "logo",
        src: _imports_0,
        mode: "aspectFit"
      }),
      vue.createElementVNode("view", { class: "h1" }, "Fly calmer, with a pilot-style briefing"),
      vue.createElementVNode("view", { class: "muted" }, "Segment timeline · why it bumps · what pilots do · route map · offline"),
      vue.createElementVNode(
        "view",
        {
          class: vue.normalizeClass(["plan", { sel: $data.selected === "yearly" }]),
          onClick: _cache[1] || (_cache[1] = ($event) => $data.selected = "yearly")
        },
        [
          vue.createElementVNode("view", { class: "tag" }, "BEST VALUE"),
          vue.createElementVNode("view", { class: "planrow" }, [
            vue.createElementVNode("text", { class: "planname" }, "Yearly"),
            vue.createElementVNode(
              "text",
              { class: "price" },
              vue.toDisplayString($data.prices.yearly) + "/year",
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "muted" }, "Unlimited briefings all year. Auto-renews yearly until cancelled.")
        ],
        2
        /* CLASS */
      ),
      vue.createElementVNode(
        "view",
        {
          class: vue.normalizeClass(["plan", { sel: $data.selected === "weekly" }]),
          onClick: _cache[2] || (_cache[2] = ($event) => $data.selected = "weekly")
        },
        [
          vue.createElementVNode("view", { class: "planrow" }, [
            vue.createElementVNode("text", { class: "planname" }, "Weekly"),
            vue.createElementVNode(
              "text",
              { class: "price" },
              vue.toDisplayString($data.prices.weekly) + "/week",
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "muted" }, "Unlimited briefings for 7 days — covers round trips. Auto-renews weekly until cancelled.")
        ],
        2
        /* CLASS */
      ),
      vue.createElementVNode(
        "view",
        {
          class: vue.normalizeClass(["plan", { sel: $data.selected === "single" }]),
          onClick: _cache[3] || (_cache[3] = ($event) => $data.selected = "single")
        },
        [
          vue.createElementVNode("view", { class: "planrow" }, [
            vue.createElementVNode("text", { class: "planname" }, "Single Flight"),
            vue.createElementVNode(
              "text",
              { class: "price" },
              vue.toDisplayString($data.prices.single) + " once",
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "muted" }, "Full briefing for one flight — buy now, use it on any trip, anytime. One-time payment, no subscription, never renews.")
        ],
        2
        /* CLASS */
      ),
      $data.error ? (vue.openBlock(), vue.createElementBlock(
        "view",
        {
          key: 0,
          class: "error"
        },
        vue.toDisplayString($data.error),
        1
        /* TEXT */
      )) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode(
        "view",
        {
          class: vue.normalizeClass(["btn-primary", { disabled: !$data.ready || $data.busy }]),
          onClick: _cache[4] || (_cache[4] = (...args) => $options.buy && $options.buy(...args))
        },
        vue.toDisplayString($data.busy ? "Processing…" : $data.ready ? "Continue" : "Loading prices…"),
        3
        /* TEXT, CLASS */
      ),
      vue.createElementVNode("view", { class: "links" }, [
        vue.createElementVNode("text", {
          onClick: _cache[5] || (_cache[5] = (...args) => $options.restore && $options.restore(...args))
        }, "Restore Purchases"),
        vue.createElementVNode("text", null, " · "),
        vue.createElementVNode("text", {
          onClick: _cache[6] || (_cache[6] = ($event) => $options.openUrl($data.terms))
        }, "Terms"),
        vue.createElementVNode("text", null, " · "),
        vue.createElementVNode("text", {
          onClick: _cache[7] || (_cache[7] = ($event) => $options.openUrl($data.privacy))
        }, "Privacy")
      ]),
      vue.createElementVNode("view", { class: "muted small" }, "Subscriptions auto-renew until cancelled. Manage or cancel anytime in your App Store account settings; cancel before the renewal date to avoid the next charge. Single Flight is a one-time purchase for one flight briefing, usable anytime, and does not renew.")
    ]);
  }
  const PagesPaywallPaywall = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/paywall/paywall.vue"]]);
  const _sfc_main$2 = {
    data() {
      return { terms: TERMS_URL, privacy: PRIVACY_URL, support: SUPPORT_URL };
    },
    methods: {
      openUrl(u) {
        uni.navigateTo({
          url: "/pages/webview/webview?url=" + encodeURIComponent(u),
          fail: () => uni.showToast({ title: "Could not open page", icon: "none" })
        });
      },
      async restore() {
        try {
          const r = await restoreDetailed();
          uni.showToast({ title: r.owned ? "Restored" : "Nothing to restore", icon: "none" });
        } catch (e) {
          uni.showToast({ title: "Restore unavailable", icon: "none" });
        }
      }
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", null, [
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", {
          class: "row",
          onClick: _cache[0] || (_cache[0] = (...args) => $options.restore && $options.restore(...args))
        }, [
          vue.createElementVNode("text", null, "Restore Purchases"),
          vue.createElementVNode("text", null, "›")
        ]),
        vue.createElementVNode("view", {
          class: "row",
          onClick: _cache[1] || (_cache[1] = ($event) => $options.openUrl($data.terms))
        }, [
          vue.createElementVNode("text", null, "Terms of Use"),
          vue.createElementVNode("text", null, "›")
        ]),
        vue.createElementVNode("view", {
          class: "row",
          onClick: _cache[2] || (_cache[2] = ($event) => $options.openUrl($data.privacy))
        }, [
          vue.createElementVNode("text", null, "Privacy Policy"),
          vue.createElementVNode("text", null, "›")
        ]),
        vue.createElementVNode("view", {
          class: "row",
          onClick: _cache[3] || (_cache[3] = ($event) => $options.openUrl($data.support))
        }, [
          vue.createElementVNode("text", null, "Support"),
          vue.createElementVNode("text", null, "›")
        ])
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "title" }, "Data & honesty"),
        vue.createElementVNode("view", { class: "muted" }, "US flights use NOAA official turbulence guidance; other routes use a model estimate from global weather data, always labelled. Official aviation advisories are overlaid. A forecast is guidance, not a guarantee, and never a promise about flight safety."),
        vue.createElementVNode("view", {
          class: "muted",
          style: { "margin-top": "8px" }
        }, "Version 1.0.0")
      ])
    ]);
  }
  const PagesSettingsSettings = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/settings/settings.vue"]]);
  const _sfc_main$1 = {
    data() {
      return { url: "" };
    },
    onLoad(q) {
      if (q.url) {
        try {
          this.url = decodeURIComponent(q.url);
        } catch (e) {
          this.url = "";
        }
      }
    },
    methods: {
      onError() {
        uni.showToast({ title: "Could not load page", icon: "none" });
      }
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", null, [
      $data.url ? (vue.openBlock(), vue.createElementBlock("web-view", {
        key: 0,
        src: $data.url,
        onError: _cache[0] || (_cache[0] = (...args) => $options.onError && $options.onError(...args))
      }, null, 40, ["src"])) : (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "card"
      }, [
        vue.createElementVNode("view", { class: "muted" }, "Page unavailable. Go back and try again.")
      ]))
    ]);
  }
  const PagesWebviewWebview = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/pages/webview/webview.vue"]]);
  __definePage("pages/home/home", PagesHomeHome);
  __definePage("pages/conclusion/conclusion", PagesConclusionConclusion);
  __definePage("pages/briefing/briefing", PagesBriefingBriefing);
  __definePage("pages/routemap/routemap", PagesRoutemapRoutemap);
  __definePage("pages/trips/trips", PagesTripsTrips);
  __definePage("pages/knowledge/knowledge", PagesKnowledgeKnowledge);
  __definePage("pages/paywall/paywall", PagesPaywallPaywall);
  __definePage("pages/settings/settings", PagesSettingsSettings);
  __definePage("pages/webview/webview", PagesWebviewWebview);
  const _sfc_main = { onShow() {
    restoreAuto();
  } };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "/Users/fanzhang/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return { app };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
