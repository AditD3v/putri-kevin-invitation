export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;

    type:
        | "video"
        | "gallery"
        | "gift"
        | "rsvp";

    video?: string;
    background?: string;
    aspectRatio?: number;

    overlay?:
        | "countdown"
        | "maps";

    overlayPosition?: OverlayPosition;

    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "gallery"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

/* =====================================
   SHARED INFORMATION
===================================== */

const mapsUrl =
    "https://maps.app.goo.gl/BJRe8FMzyXi1Ymxe8";

const venue =
    "Masjid Raya Palapa Baitus Salam Pasar Minggu";

const address =
    "Pasar Minggu, Jakarta Selatan, DKI Jakarta";

const background =
    "/assets/images/background.jpeg";

/* =====================================
   WEDDING CONFIGURATION
===================================== */

export const wedding = {
    /* =====================================
       GENERAL INFORMATION
    ===================================== */

    couple: "Putri & Kevin",

    date: "Sabtu, 19 Desember 2026",

    target: "2026-12-19T11:00:00+07:00",

    background,

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE
    ===================================== */

    bride: {
        nickname: "Putri",

        name: "Khulyatin Dyah Saputri, S.Pd., Gr.",

        parents:
            "Ibu Mu'akifah & Bapak Sukarjo",

        description: "Putri pertama",
    },

    /* =====================================
       GROOM
    ===================================== */

    groom: {
        nickname: "Kevin",

        name: "Kevin Octaviano, S.Kom., M.M.S.I.",

        parents:
            "Ibu Dwi Retno Yanuarti & (Alm.) Bapak Franky Weynand Sahetapy",

        description: "Putra pertama",
    },

    /* =====================================
       THEME

       Chocolate Brown
       Olive Green
       Burgundy
       Vintage Ivory
    ===================================== */

    theme: {
        primary: "#38271C",

        secondary: "#50583A",

        background: "#38271C",

        text: "#F0E5DB",

        accent: "#D4BEA4",

        active: "#F0E5DB",

        border: "#BDA389",

        inputBackground: "#F8F2EA",

        inputText: "#38271C",

        navigation: "#38271C",

        navigationText: "#F0E5DB",

        button: "#501820",

        buttonText: "#F8F2EA",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING INVITATION
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        aspectRatio: 9 / 16,

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,

            y: 85,

            width: 90,
        },
    },

    /* =====================================
       BACKGROUND MUSIC
    ===================================== */

    music: {
        enabled: true,

        src:
            "/assets/audio/warmness-on-the-soul.mp3",

        title:
            "Warmness on the Soul - Piano Cover by Yuval Salomon",

        volume: 0.7,

        // Mulai dari 00:08.
        startAt: 0,

        loop: true,
    },

    /* =====================================
       WEDDING EVENTS

       Detail akad tidak dicantumkan
       karena tidak tersedia pada form.
    ===================================== */

    event: {
        akad: {
            enabled: false,

            date: "Sabtu, 19 Desember 2026",

            time: "",

            venue: "",

            address: "",

            mapsUrl: "",
        },

        reception: {
            enabled: true,

            date: "Sabtu, 19 Desember 2026",

            time: "11.00 - 13.00 WIB",

            venue,

            address,

            mapsUrl,
        },
    },

    /* =====================================
       DYNAMIC SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "Bride & Groom",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "event",

            label: "Wedding Event",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,

            overlay: "countdown",

            overlayPosition: {
                x: 50,

                y: 70,

                width: 65,
            },
        },

        {
            id: "location",

            label: "Lokasi Pernikahan",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,

            overlay: "maps",

            mapsUrl,

            mapsButtonText: "Lihat Lokasi",

            overlayPosition: {
                x: 50,

                y: 42,

                width: 48,
            },
        },

        /* =====================================
           WEDDING GIFT
        ===================================== */

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",

            background,
        },

        /* =====================================
           RSVP & WISHES

           Ditampilkan setelah Wedding Gift
           dan sebelum Closing.
        ===================================== */

        {
            id: "rsvp",

            label: "RSVP & Wishes",

            type: "rsvp",

            background,
        },

        /* =====================================
           CLOSING VIDEO
        ===================================== */

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       PHOTO GALLERY

       Disabled untuk client ini.
    ===================================== */

    gallery: [] as string[],

    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },

            {
                id: "rsvp",

                label: "RSVP",

                icon: "rsvp",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            reception: "event",

            closing: "rsvp",
        } as Record<string, string>,
    },

    /* =====================================
       BANK ACCOUNTS
    ===================================== */

    accounts: [
        {
            bank: "BCA",

            number: "5520525892",

            name: "Khulyatin Dyah Saputri",
        },

        {
            bank: "Mandiri",

            number: "1290014664490",

            name: "Kevin Octaviano",
        },
    ] as BankAccount[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Namun, apabila Anda ingin memberikan tanda kasih, dapat melalui rekening atau alamat berikut:",

        address:
            "Jl. Mampang Prapatan IX No. 14 RT 007/RW 003, Kel. Tegal Parang, Kec. Mampang Prapatan, Jakarta Selatan, 12790",

        recipient: "",

        showAddress: true,

        defaultExpanded: false,
    },

    /* =====================================
       RSVP & GOOGLE SPREADSHEET

       Enabled untuk Putri & Kevin.
    ===================================== */

    rsvp: {
        enabled: true,

        apiUrl: "https://script.google.com/macros/s/AKfycbxneM5L6foU22OD4ao03Nil5FBtOVp0VMGWq6DJjTeCYeVh1A9Jl7uhO7FP2dQcgLh7/exec",

        title:
            "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};