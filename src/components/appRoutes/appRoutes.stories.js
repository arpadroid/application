/**
 * @typedef {import('./appRoutes.js').default} AppRoutes
 * @typedef {import('./appRoutes.types').AppRoutesConfigType} AppRoutesConfigType
 * @typedef {import('@arpadroid/services').RouteType} RouteType
 * @typedef {import('@storybook/web-components-vite').Meta<AppRoutesConfigType>} Meta
 * @typedef {import('@storybook/web-components-vite').StoryObj<AppRoutesConfigType>} Story
 */
import { clearServices, getService, setService } from '@arpadroid/context';
import { APIService, Router } from '@arpadroid/services';
import { defaultParams, testParams } from '@arpadroid/module/storybook/helper';
import { expect, waitFor, userEvent } from 'storybook/test';
import { $boomerangNebula, $paleBlueDot } from '../page/stories/page.stories.content.js';
import { NEBULA_ROUTE, PBD_ROUTE } from '../page/stories/testPage.js';

const html = String.raw;
const HOME_PATH = window.location.href;

/** @param {HTMLElement} canvasElement */
const playSetup = async canvasElement => {
    const router = /** @type {Router} */ (getService('router'));
    router.setContainer(canvasElement);
};

/** @type {Meta} */
const AppRoutesStory = {
    title: 'Application/Components/App Routes',
    component: 'app-routes',
    tags: [],
    parameters: {
        layout: 'fullscreen'
    },
    play: ({ canvasElement }) => playSetup(canvasElement),
    render: () => {
        clearServices();
        setService('router', new Router({ hasDatabaseRoutes: false }));
        setService('apiService', APIService);
        return html`
            <app-routes>
                <template>
                    <test-page
                        path="${NEBULA_ROUTE}"
                        name="boomerang-nebula"
                        page-title="The Boomerang Nebula"
                    >
                        ${$boomerangNebula}
                    </test-page>
                    <test-page path="${PBD_ROUTE}" name="pale-blue-dot" page-title="Pale Blue Dot">
                        ${$paleBlueDot}
                    </test-page>
                </template>
            </app-routes>
        `;
    }
};

export const Render = {
    parameters: defaultParams
};

/** @type {Story} */
export const Test = {
    parameters: {
        ...testParams
    },
    play: async ({ canvasElement, step, canvas }) => {
        const router = /** @type {Router} */ (getService('router'));
        router.setContainer(canvasElement);

        /** @type {RouteType | undefined} */
        const homeRoute = router._findRoute(PBD_ROUTE);
        const DELAY = 50;

        await step('Renders the home page', async () => {
            expect(router.routeExists(NEBULA_ROUTE)).toBe(true);
            expect(router.routeExists(PBD_ROUTE)).toBe(true);
            expect(canvasElement.querySelectorAll(':scope > test-page')).toHaveLength(1);
            expect(homeRoute?.element).toBeInTheDocument();
        });

        await step('Opens the nav menu', async () => {
            await new Promise(resolve => setTimeout(resolve, DELAY));
            const menu = /** @type {HTMLElement} */ (canvasElement.querySelector('icon-menu'));
            menu.click();
            await waitFor(() => {
                expect(document.getElementById('navList-secondary-nav')).toBeVisible();
            });
        });

        await step('Navigates to new page', async () => {
            await new Promise(resolve => setTimeout(resolve, DELAY));
            const link = canvas.getByText('Boomerang Nebula').closest('a');
            expect(link).toBeInTheDocument();
            link && (await userEvent.click(link));
            const pageElement = /** @type {RouteType} */ (router._findRoute(NEBULA_ROUTE)).element;
            expect(pageElement).toBeInTheDocument();
            expect(pageElement).toBeVisible();
            await waitFor(() => {
                expect(canvas.getByText('Boomerang Nebula')).toBeInTheDocument();
            });
        });

        await step('Go back home', async () => {
            await new Promise(resolve => setTimeout(resolve, DELAY));
            const link = canvas.getByText('Pale Blue Dot').closest('a');
            expect(link).toBeInTheDocument();
            link && (await userEvent.click(link));
            expect(homeRoute?.element).toBeInTheDocument();
            expect(homeRoute?.element).toBeVisible();
            await waitFor(() => {
                expect(canvas.getByRole('heading', { name: 'Pale Blue Dot' })).toBeInTheDocument();
            });
        });

        await step('Restores routes from browser history', async () => {
            await new Promise(resolve => setTimeout(resolve, DELAY));
            window.history.back();
            await waitFor(() => {
                expect(canvas.getByText('Boomerang Nebula')).toBeInTheDocument();
            });
            await new Promise(resolve => setTimeout(resolve, DELAY));
            window.history.forward();
            await waitFor(() => {
                expect(canvas.getByRole('heading', { name: 'Pale Blue Dot' })).toBeInTheDocument();
            });
        });
    }
};

/** @type {Story} */
export const TestPage = {
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement);
    },
    render: () =>
        html`<app-routes>
            <template>
                <test-page path="${HOME_PATH}">${$boomerangNebula}</test-page>
            </template>
        </app-routes>`
};

export default AppRoutesStory;
