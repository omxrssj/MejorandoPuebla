import type { Incident } from "../types/incident";

export const incidents: Incident[] = [

{
    id:1,

    title:"Bache sobre Av. Juárez",

    description:"Gran bache frente a la universidad.",

    category:"Bache",

    priority:"Alta",

    status:"Pendiente",

    municipality:"Puebla",

    dependency:"Obras Públicas",

    reports:18,

    confidence:0.98,

    latitude:19.043,

    longitude:-98.198,

    createdAt:"2026-07-02"
},

{
    id:2,

    title:"Luminaria apagada",

    description:"No funciona desde hace una semana.",

    category:"Alumbrado",

    priority:"Media",

    status:"Asignado",

    municipality:"Puebla",

    dependency:"Alumbrado",

    reports:5,

    confidence:0.96,

    latitude:19.05,

    longitude:-98.21,

    createdAt:"2026-07-01"
},

{
    id:3,

    title:"Fuga de agua",

    description:"Fuga constante en la calle.",

    category:"Fuga de agua",

    priority:"Alta",

    status:"Pendiente",

    municipality:"Atlixco",

    dependency:"SOAPAP",

    reports:12,

    confidence:0.94,

    latitude:18.91,

    longitude:-98.43,

    createdAt:"2026-06-30"
},

{
    id:4,

    title:"Basura acumulada",

    description:"Basura desde hace varios días.",

    category:"Basura",

    priority:"Baja",

    status:"Atendido",

    municipality:"Cholula",

    dependency:"Servicios Públicos",

    reports:4,

    confidence:0.99,

    latitude:19.06,

    longitude:-98.30,

    createdAt:"2026-06-29"
}

];