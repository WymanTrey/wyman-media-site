export interface IMenuItem {
    text: string;
    url: string;
}

export interface IBenefit {
    title: string;
    description: string;
    imageSrc?: string;
    bullets: IBenefitBullet[]
}

export interface IBenefitBullet {
    title: string;
    description: string;
    icon: JSX.Element;
}

export interface IPricing {
    name: string;
    price: number | string;
    features: string[];
}

export interface IPackagePricing {
    name: string;
    monthly: number;
    features: string[];
    addOns?: string[];
}

export interface IService {
    title: string;
    description: string;
    why: string;
    icon: JSX.Element;
}

export interface ILegalSection {
    heading: string;
    paragraphs?: string[];
    list?: string[];
}

export interface IFAQ {
    question: string;
    answer: string;
}

export interface IStats {
    title: string;
    icon: JSX.Element;
    description: string;
}

export interface INiche {
    label: string;
    icon: JSX.Element;
}

export interface IProblem {
    title: string;
    description: string;
    icon: JSX.Element;
}

export interface ISocials {
    facebook?: string;
    github?: string;
    instagram?: string;
    linkedin?: string;
    threads?: string;
    twitter?: string;
    youtube?: string;
    x?: string;
    [key: string]: string | undefined;
}