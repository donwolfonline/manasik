const dictionaries = {
    en: () => import('./dictionaries/en.json').then((module) => module.default),
    ar: () => import('./dictionaries/ar.json').then((module) => module.default),
};

export const getDictionary = async (locale: 'en' | 'ar' | string) => {
    return dictionaries[locale as keyof typeof dictionaries]?.() ?? dictionaries.ar();
};
