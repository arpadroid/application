import { ArpaElementConfigType } from '@arpadroid/ui';
import type { RouteTypeType } from '@arpadroid/services';
import PageLayout from '../pageLayout/pageLayout.js';

export type PageConfigType = ArpaElementConfigType & {
    id?: string;
    pageTitle?: string;
    layoutType?: 'default' | 'fullscreen' | string;
    layoutClass?: typeof PageLayout;
    type?: RouteTypeType;
    name?: string;
    path?: string;
};
