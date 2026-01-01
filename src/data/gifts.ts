import { Gift } from '@/types';

export const GIFTS: Gift[] = [
    {
        id: '1',
        name: 'Camiseta Nugget',
        rarity: 'common',
        description: 'Estilo crujiente.',
        image: '/images/rewards/nugget-camiseta.png'
    },
    {
        id: '2',
        name: 'Permiso',
        rarity: 'common',
        description: 'Permiso concedido.',
        image: '/images/rewards/permiso.png'
    },
    {
        id: '3',
        name: 'Scrolleador',
        rarity: 'rare',
        description: 'Para bajar rápido.',
        image: '/images/rewards/scrolleador.png'
    },
    {
        id: '4',
        name: 'Caja Counter',
        rarity: 'rare',
        description: 'La caja de la suerte.',
        image: '/images/rewards/caja-counter.png'
    },
    {
        id: '5',
        name: 'Colgante Rentada',
        rarity: 'epic',
        description: 'Una joya que renta.',
        image: '/images/rewards/colgante-rentada.png'
    },
    {
        id: '6',
        name: 'Un Clásico de Chuchi',
        rarity: 'epic',
        description: 'No podía faltar.',
        image: '/images/rewards/un-clasico-de-chuchi.png'
    },
    {
        id: '7',
        name: 'El Cuerpo de Cristo',
        rarity: 'legendary',
        description: 'Sagrado y legendario.',
        image: '/images/rewards/el-cuerpo-de-cristo.png'
    },
];

export const RARITY_COLORS = {
    common: 'bg-slate-600 border-slate-400',
    rare: 'bg-blue-600 border-blue-400',
    epic: 'bg-purple-600 border-purple-400',
    legendary: 'bg-yellow-600 border-yellow-400',
};

export const RARITY_TEXT_COLORS = {
    common: 'text-slate-300',
    rare: 'text-blue-300',
    epic: 'text-purple-300',
    legendary: 'text-yellow-300',
};
