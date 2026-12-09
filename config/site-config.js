/* =========================================================
   Picantería La Campiña — Configuración central
   Modifica este archivo para personalizar la plantilla.
   ========================================================= */

window.siteConfig = {
    business: {
        name: "Picantería La Campiña",
        tagline: "Picantería",
        description: "Sabores tradicionales de Arequipa, preparados con dedicación y tradición."
    },

    contact: {
        phone: "51945625991", // Reemplazar con el número real del negocio
        whatsapp: "51945625991",
        email: "",
        address: "Plaza de Armas, Arequipa, Perú",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Plaza+de+Armas+de+Arequipa",
        mapEmbed: "https://www.google.com/maps?q=Plaza+de+Armas+de+Arequipa&output=embed"
    },

    schedule: {
        days: "Lunes a domingo",
        hours: "11:00 a.m. – 10:00 p.m."
    },

    social: {
        facebook: "",
        instagram: ""
    },

    menu: {
        title: "Nuestra carta",
        description: "Conoce algunos de los platos y preparaciones que puedes encontrar en La Campiña.",
        categories: [
            {
                name: "Platos tradicionales",
                items: [
                    { name: "Rocoto relleno", description: "Rocoto relleno acompañado de tradicionales guarniciones.", price: null },
                    { name: "Adobo arequipeño", description: "Preparación tradicional de la gastronomía arequipeña.", price: null },
                    { name: "Ocopa", description: "Preparación tradicional elaborada con ingredientes de nuestra región.", price: null },
                    { name: "Cuy chactado", description: "Plato tradicional preparado al estilo de la casa.", price: null }
                ]
            },
            {
                name: "Chupes y sopas",
                items: [
                    { name: "Chupe de camarones", description: "Preparación tradicional de la cocina arequipeña.", price: null },
                    { name: "Sopa tradicional", description: "Preparación casera de acuerdo con la propuesta de la casa.", price: null }
                ]
            },
            {
                name: "Bebidas y acompañamientos",
                items: [
                    { name: "Chicha tradicional", description: "Bebida tradicional para acompañar nuestros platos.", price: null },
                    { name: "Bebidas de la casa", description: "Diferentes opciones para acompañar tu comida.", price: null }
                ]
            }
        ]
    },

    specialties: [
        {
            name: "Rocoto relleno",
            description: "Uno de los platos más representativos de la gastronomía arequipeña.",
            image: "assets/images/platos/rocoto-relleno.webp"
        },
        {
            name: "Adobo arequipeño",
            description: "Preparación tradicional de sabor intenso y característico.",
            image: "assets/images/platos/adobo.webp"
        },
        {
            name: "Chupe de camarones",
            description: "Una preparación tradicional para disfrutar los sabores de nuestra región.",
            image: "assets/images/platos/chupe-camarones.webp"
        }
    ],

    gallery: {
        title: "Nuestro espacio",
        description: "Un vistazo a nuestra cocina y al ambiente de La Campiña.",
        images: [
            { src: "assets/images/local/local-01.webp", alt: "Interior de Picantería La Campiña" },
            { src: "assets/images/local/local-02.webp", alt: "Ambiente de Picantería La Campiña" },
            { src: "assets/images/platos/plato-01.webp", alt: "Plato tradicional de La Campiña" },
            { src: "assets/images/platos/plato-02.webp", alt: "Preparación tradicional" },
            { src: "assets/images/local/local-03.webp", alt: "Espacio de atención de La Campiña" },
            { src: "assets/images/platos/plato-03.webp", alt: "Especialidad de la casa" }
        ]
    },

    about: {
        title: "Una tradición que se comparte en la mesa",
        description: "Picantería La Campiña nace con el propósito de compartir los sabores tradicionales de Arequipa y mantener viva nuestra forma de disfrutar la comida en familia. Nuestra cocina reúne recetas tradicionales, ingredientes seleccionados y el cariño por nuestra tierra."
    },

    moreThanFood: {
        title: "Más que una comida",
        description: "Queremos que cada visita sea una oportunidad para disfrutar nuestra gastronomía y compartir un momento especial.",
        features: [
            { title: "Cocina tradicional", description: "Sabores inspirados en nuestra tradición gastronómica." },
            { title: "Ambiente familiar", description: "Un espacio pensado para compartir alrededor de la mesa." },
            { title: "Sabor de Arequipa", description: "Una propuesta inspirada en los sabores de nuestra tierra." }
        ]
    },

    location: {
        title: "Encuéntranos en Arequipa",
        description: "Estamos listos para recibirte y compartir nuestra propuesta gastronómica."
    },

    contactSection: {
        title: "¿Quieres conocer más?",
        description: "Consulta nuestra carta, disponibilidad o cualquier información directamente con nosotros."
    }
};