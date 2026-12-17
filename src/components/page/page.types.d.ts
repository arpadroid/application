import { ArpaElementConfigType } from '@arpadroid/ui';
import type { RouteTypeType } from '@arpadroid/services';

export type PageConfigType = ArpaElementConfigType & {
    id?: string;
    pageTitle?: string;
    logoLink?: string;
    logoImage?: string;
    logo?: string;
    layoutType?: 'default' | 'fullscreen' | string;
    mobileNavMax?: number;
    type?: RouteTypeType;
    name?: string;
    path?: string;
};
