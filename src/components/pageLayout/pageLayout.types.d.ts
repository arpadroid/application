import { ArpaElementConfigType } from '@arpadroid/ui';

export type PageLayoutConfigType = ArpaElementConfigType & {
    id?: string;
    logoLink?: string;
    logoImage?: string;
    logo?: string;
    mobileNavMax?: number;
    name?: string;
};
