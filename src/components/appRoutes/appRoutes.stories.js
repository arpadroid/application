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

/**
 * @param {HTMLElement} _canvasElement
 * @returns {Promise<{router: Router}>}
 */
const playSetup = async _canvasElement => {
    const router = /** @type {Router} */ (getService('router'));
    return { router };
};

/** @type {Meta} */
const AppRoutesStory = {
    title: 'Application/Components/App Routes',
    component: 'app-routes',
    tags: [],
    parameters: {
        layout: 'fullscreen'
    },
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement);
    },
    render: () => {
        clearServices();
        const router = /** @type {unknown} */ (new Router({ hasDatabaseRoutes: false }));
        setService('router', /** @type {import('@arpadroid/context').RouterInterface} */ (router));
        setService('apiService', APIService);
        return html`
            <app-routes route="${PBD_ROUTE}">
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
        const { router } = await playSetup(canvasElement);
        const DELAY = 70;

        /** @type {RouteType | undefined} */
        await step('Renders the app shell and registers routes', async () => {
            await waitFor(() => {
                expect(canvasElement.querySelector('app-shell')).toBeInTheDocument();
                expect(router.routeExists(NEBULA_ROUTE)).toBe(true);
                expect(router.routeExists(PBD_ROUTE)).toBe(true);
            });
        });

        const homeRoute = router._findRoute(PBD_ROUTE);

        await step('Renders the home page', async () => {
            await waitFor(() => {
                expect(canvasElement.querySelectorAll('test-page')).toHaveLength(1);
                expect(homeRoute?.element).toBeInTheDocument();
            });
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
                expect(
                    canvasElement.querySelectorAll('#secondary-nav .iconMenu__navigation > nav-link')
                ).toHaveLength(2);
                expect(canvasElement.querySelectorAll('#primary-nav')).toHaveLength(1);
                expect(canvasElement.querySelectorAll('#secondary-nav')).toHaveLength(1);
                expect(canvasElement.querySelectorAll('#rhs-nav side-nav-button')).toHaveLength(7);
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
                <test-page path="${PBD_ROUTE}">${$boomerangNebula}</test-page>
            </template>
        </app-routes>`
};

export default AppRoutesStory;
