const moviesData = {
  1: { // brandId 1
    brandName: "Cinema XXI",
    branches: {
      1: { // branchId 1
        branchName: "Ambon",
        nowPlaying: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA-THE MOVIE: INFINITY CASTLE" , duration: "2h 35m", poster: "/DEMON.jpg", synopsis: "Demon Cinema XXI Cabang Ambon"},
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg", synopsis: " Lyora Cinema XXI Cabang Ambon" },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg", },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" , },
        ],
        comingSoon: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA", duration: "2h 35m", poster: "/DEMON.jpg" },
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg" },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg" },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" },
        ]
      },
      2: { // branchId 2
        branchName: "Bandung",
        nowPlaying: [
          { id: 1, title: "BAD CRAZY", duration: "2h 35m", poster: "/BADCRAZY.jpg", synopsis : "Bad Crazy Cinema XXI cabang Bandung" },
          { id: 2, title: "BIG MOUTH", duration: "1h 54m",  poster: "/BIGMOUTH.jpg", synopsis: " Big Mouth Cinema XXI Cabang Bandung" },
          { id: 3, title: "BLOODHOUNS", duration: "2h 35m", poster: "/BLOOD.jpg" },
          { id: 4, title: "BURIED HEARTS", duration: "1h 54m", poster: "/BURIED.jpg" },
          { id: 5, title: "ESCAPE", duration: "2h 35m", poster: "/ESCAPE.jpg" },
          { id: 6, title: "GOODBOY", duration: "1h 54m", poster: "/GOODBOY.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "ISLAND", duration: "1h 54m", poster: "/ISLAND.jpg" },
        ],
        comingSoon: [
          { id: 1, title: "MERCY FOR NONE", duration: "2h 35m", poster: "/MERCY.jpg" },
          { id: 2, title: "MOUSE", duration: "1h 54m",  poster: "/MOUSE.jpg" },
          { id: 3, title: "MOVING", duration: "2h 35m", poster: "/MOVING.jpg" },
          { id: 4, title: "MY NAME", duration: "1h 54m", poster: "/MYNAME.jpg" },
          { id: 5, title: "ONE HIGH SCHOOL HEROES", duration: "2h 35m", poster: "/ONE.jpg" },
          { id: 6, title: "PROJECT WOLF HUNTING", duration: "1h 54m", poster: "/PROJECT.jpg" },
          { id: 7, title: "RUGAL", duration: "2h 35m", poster: "/RUGAL.jpg" },
          { id: 8, title: "STUDY GROUP", duration: "1h 54m", poster: "/STUDY.jpg" },
        ]
      },
    }
  },
  2: { // brandId 2
    brandName: "CGV",
    branches: {
      1: {
        branchName: "Medan",
        nowPlaying: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA-THE MOVIE: INFINITY CASTLE" , duration: "2h 35m", poster: "/DEMON.jpg", synopsis: "Demon Slayer CGV Cabang Medan"},
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg", synopsis: " Lyora CGV Cabang Medan" },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg", },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" , },
        ],
        comingSoon: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA", duration: "2h 35m", poster: "/DEMON.jpg" },
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg" },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg" },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" },
        ]
      },
      2: { // branchId 2
        branchName: "Makasar",
        nowPlaying: [
          { id: 1, title: "BAD CRAZY", duration: "2h 35m", poster: "/BADCRAZY.jpg" },
          { id: 2, title: "BIG MOUTH", duration: "1h 54m",  poster: "/BIGMOUTH.jpg" },
          { id: 3, title: "BLOODHOUNS", duration: "2h 35m", poster: "/BLOOD.jpg" },
          { id: 4, title: "BURIED HEARTS", duration: "1h 54m", poster: "/BURIED.jpg" },
          { id: 5, title: "ESCAPE", duration: "2h 35m", poster: "/ESCAPE.jpg" },
          { id: 6, title: "GOODBOY", duration: "1h 54m", poster: "/GOODBOY.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "ISLAND", duration: "1h 54m", poster: "/ISLAND.jpg" },
        ],
        comingSoon: [
          { id: 1, title: "MERCY FOR NONE", duration: "2h 35m", poster: "/MERCY.jpg" },
          { id: 2, title: "MOUSE", duration: "1h 54m",  poster: "/MOUSE.jpg" },
          { id: 3, title: "MOVING", duration: "2h 35m", poster: "/MOVING.jpg" },
          { id: 4, title: "MY NAME", duration: "1h 54m", poster: "/MYNAME.jpg" },
          { id: 5, title: "ONE HIGH SCHOOL HEROES", duration: "2h 35m", poster: "/ONE.jpg" },
          { id: 6, title: "PROJECT WOLF HUNTING", duration: "1h 54m", poster: "/PROJECT.jpg" },
          { id: 7, title: "RUGAL", duration: "2h 35m", poster: "/RUGAL.jpg" },
          { id: 8, title: "STUDY GROUP", duration: "1h 54m", poster: "/STUDY.jpg" },
        ]
      },
    }
  },
  3: { // brandId 1
    brandName: "CinePolis",
    branches: {
      1: { // branchId 1
        branchName: "Surabaya",
        nowPlaying: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA-THE MOVIE: INFINITY CASTLE" , duration: "2h 35m", poster: "/DEMON.jpg", synopsis: "Korps pembasmi iblis dijebak menuju 'Infinity Castle' oleh Muzan. Di markas besar para iblis itu, Tanjiro, Nezuko dan para Hashira akan menghadapi iblis-iblis bulan atas yang sangat mengerikan.."},
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg", synopsis: " 'Lyora: Penantian Buah Hati' mengisahkan perjalanan emosional pasangan Meutya Hafid dan suaminya, Fajrie, yang berjuang untuk memiliki anak. Dikenal sebagai kisah nyata, film ini menggambarkan tantangan dan harapan mereka dalam menghadapi isu infertilitas di tengah kesibukan karier." },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg", },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" , },
        ],
        comingSoon: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA", duration: "2h 35m", poster: "/DEMON.jpg" },
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg" },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg" },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" },
        ]
      },
      2: { // branchId 2
        branchName: "Sukabumi",
        nowPlaying: [
          { id: 1, title: "BAD CRAZY", duration: "2h 35m", poster: "/BADCRAZY.jpg" },
          { id: 2, title: "BIG MOUTH", duration: "1h 54m",  poster: "/BIGMOUTH.jpg" },
          { id: 3, title: "BLOODHOUNS", duration: "2h 35m", poster: "/BLOOD.jpg" },
          { id: 4, title: "BURIED HEARTS", duration: "1h 54m", poster: "/BURIED.jpg" },
          { id: 5, title: "ESCAPE", duration: "2h 35m", poster: "/ESCAPE.jpg" },
          { id: 6, title: "GOODBOY", duration: "1h 54m", poster: "/GOODBOY.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "ISLAND", duration: "1h 54m", poster: "/ISLAND.jpg" },
        ],
        comingSoon: [
          { id: 1, title: "MERCY FOR NONE", duration: "2h 35m", poster: "/MERCY.jpg" },
          { id: 2, title: "MOUSE", duration: "1h 54m",  poster: "/MOUSE.jpg" },
          { id: 3, title: "MOVING", duration: "2h 35m", poster: "/MOVING.jpg" },
          { id: 4, title: "MY NAME", duration: "1h 54m", poster: "/MYNAME.jpg" },
          { id: 5, title: "ONE HIGH SCHOOL HEROES", duration: "2h 35m", poster: "/ONE.jpg" },
          { id: 6, title: "PROJECT WOLF HUNTING", duration: "1h 54m", poster: "/PROJECT.jpg" },
          { id: 7, title: "RUGAL", duration: "2h 35m", poster: "/RUGAL.jpg" },
          { id: 8, title: "STUDY GROUP", duration: "1h 54m", poster: "/STUDY.jpg" },
        ]
      },
    }
  },
  4: { // brandId 1
    brandName: "IMAX",
    branches: {
      1: { // branchId 1
        branchName: "Aceh",
        nowPlaying: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA-THE MOVIE: INFINITY CASTLE" , duration: "2h 35m", poster: "/DEMON.jpg", synopsis: "Korps pembasmi iblis dijebak menuju 'Infinity Castle' oleh Muzan. Di markas besar para iblis itu, Tanjiro, Nezuko dan para Hashira akan menghadapi iblis-iblis bulan atas yang sangat mengerikan.."},
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg", synopsis: " 'Lyora: Penantian Buah Hati' mengisahkan perjalanan emosional pasangan Meutya Hafid dan suaminya, Fajrie, yang berjuang untuk memiliki anak. Dikenal sebagai kisah nyata, film ini menggambarkan tantangan dan harapan mereka dalam menghadapi isu infertilitas di tengah kesibukan karier." },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg", },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" , },
        ],
        comingSoon: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA", duration: "2h 35m", poster: "/DEMON.jpg" },
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg" },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg" },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" },
        ]
      },
      2: { // branchId 2
        branchName: "Papua",
        nowPlaying: [
          { id: 1, title: "BAD CRAZY", duration: "2h 35m", poster: "/BADCRAZY.jpg" },
          { id: 2, title: "BIG MOUTH", duration: "1h 54m",  poster: "/BIGMOUTH.jpg" },
          { id: 3, title: "BLOODHOUNS", duration: "2h 35m", poster: "/BLOOD.jpg" },
          { id: 4, title: "BURIED HEARTS", duration: "1h 54m", poster: "/BURIED.jpg" },
          { id: 5, title: "ESCAPE", duration: "2h 35m", poster: "/ESCAPE.jpg" },
          { id: 6, title: "GOODBOY", duration: "1h 54m", poster: "/GOODBOY.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "ISLAND", duration: "1h 54m", poster: "/ISLAND.jpg" },
        ],
        comingSoon: [
          { id: 1, title: "MERCY FOR NONE", duration: "2h 35m", poster: "/MERCY.jpg" },
          { id: 2, title: "MOUSE", duration: "1h 54m",  poster: "/MOUSE.jpg" },
          { id: 3, title: "MOVING", duration: "2h 35m", poster: "/MOVING.jpg" },
          { id: 4, title: "MY NAME", duration: "1h 54m", poster: "/MYNAME.jpg" },
          { id: 5, title: "ONE HIGH SCHOOL HEROES", duration: "2h 35m", poster: "/ONE.jpg" },
          { id: 6, title: "PROJECT WOLF HUNTING", duration: "1h 54m", poster: "/PROJECT.jpg" },
          { id: 7, title: "RUGAL", duration: "2h 35m", poster: "/RUGAL.jpg" },
          { id: 8, title: "STUDY GROUP", duration: "1h 54m", poster: "/STUDY.jpg" },
        ]
      },
    }
  },
  5: { // brandId 1
    brandName: "MOVIMAX",
    branches: {
      1: { // branchId 1
        branchName: "Yogyakarta",
        nowPlaying: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA-THE MOVIE: INFINITY CASTLE" , duration: "2h 35m", poster: "/DEMON.jpg", synopsis: "Korps pembasmi iblis dijebak menuju 'Infinity Castle' oleh Muzan. Di markas besar para iblis itu, Tanjiro, Nezuko dan para Hashira akan menghadapi iblis-iblis bulan atas yang sangat mengerikan.."},
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg", synopsis: " 'Lyora: Penantian Buah Hati' mengisahkan perjalanan emosional pasangan Meutya Hafid dan suaminya, Fajrie, yang berjuang untuk memiliki anak. Dikenal sebagai kisah nyata, film ini menggambarkan tantangan dan harapan mereka dalam menghadapi isu infertilitas di tengah kesibukan karier." },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg", },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" , },
        ],
        comingSoon: [
          { id: 1, title: "DEMON SLAYER - KIMETSU NO YAIBA", duration: "2h 35m", poster: "/DEMON.jpg" },
          { id: 2, title: "LYORA", duration: "1h 54m",  poster: "/LYORA.jpg" },
          { id: 3, title: "MY DAUGHTER IS ZOMBIE", duration: "2h 35m", poster: "/MY.jpg" },
          { id: 4, title: "PAMALI", duration: "1h 54m", poster: "/PAMALI.jpg" },
          { id: 5, title: "PANGGIL AKU AYAH", duration: "2h 35m", poster: "/PANGGIL.jpg" },
          { id: 6, title: "LA TAHZAN: CINTA, DOSA, LUKA", duration: "1h 54m", poster: "/TAHZAN.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "TINGGAL MENINGGAL", duration: "1h 54m", poster: "/TINGGAL.jpg" },
        ]
      },
      2: { // branchId 2
        branchName: "Jambi",
        nowPlaying: [
          { id: 1, title: "BAD CRAZY", duration: "2h 35m", poster: "/BADCRAZY.jpg" },
          { id: 2, title: "BIG MOUTH", duration: "1h 54m",  poster: "/BIGMOUTH.jpg" },
          { id: 3, title: "BLOODHOUNS", duration: "2h 35m", poster: "/BLOOD.jpg" },
          { id: 4, title: "BURIED HEARTS", duration: "1h 54m", poster: "/BURIED.jpg" },
          { id: 5, title: "ESCAPE", duration: "2h 35m", poster: "/ESCAPE.jpg" },
          { id: 6, title: "GOODBOY", duration: "1h 54m", poster: "/GOODBOY.jpg" },
          { id: 7, title: "VIGILANTE", duration: "2h 35m", poster: "/VIGILANTE.jpg" },
          { id: 8, title: "ISLAND", duration: "1h 54m", poster: "/ISLAND.jpg" },
        ],
        comingSoon: [
          { id: 1, title: "MERCY FOR NONE", duration: "2h 35m", poster: "/MERCY.jpg" },
          { id: 2, title: "MOUSE", duration: "1h 54m",  poster: "/MOUSE.jpg" },
          { id: 3, title: "MOVING", duration: "2h 35m", poster: "/MOVING.jpg" },
          { id: 4, title: "MY NAME", duration: "1h 54m", poster: "/MYNAME.jpg" },
          { id: 5, title: "ONE HIGH SCHOOL HEROES", duration: "2h 35m", poster: "/ONE.jpg" },
          { id: 6, title: "PROJECT WOLF HUNTING", duration: "1h 54m", poster: "/PROJECT.jpg" },
          { id: 7, title: "RUGAL", duration: "2h 35m", poster: "/RUGAL.jpg" },
          { id: 8, title: "STUDY GROUP", duration: "1h 54m", poster: "/STUDY.jpg" },
        ]
      },
    }
  },
};

export default moviesData;
