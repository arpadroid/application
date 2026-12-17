/**
 * @typedef {import('../page.js').default} Page
 * @typedef {import('../page.types.js').PageConfigType} PageConfigType
 * @typedef {import('@storybook/web-components-vite').Meta<PageConfigType>} Meta
 * @typedef {import('@storybook/web-components-vite').StoryObj<PageConfigType>} Story
 */
import { $attr } from '@arpadroid/tools';
import { $aboutSpaceFlight, $footerContent, $footerNav, $lhsNav, $rhsNav } from './page.stories.content.js';
import { $noConflictInOuterSpace, $paleBlueDot, $primaryNav, $secondaryNav } from './page.stories.content.js';
const html = String.raw;

/**
 * @param {HTMLElement} canvasElement
 * @returns {Promise<{pageNode: Page | null}>}
 */
export async function playSetup(canvasElement) {
    await customElements.whenDefined('arpa-page');
    /** @type {Page | null} */
    const pageNode = canvasElement.querySelector('arpa-page');
    pageNode?.promise && (await pageNode?.promise);
    return { pageNode };
}

/**
 * @param {PageConfigType} args
 * @returns {string}
 */
export function renderPage(args) {
    const content = args.content;
    delete args.content;
    return html`
        <arpa-page ${$attr(args)}>
            <arpa-zone name="primaryNav"> ${$primaryNav} </arpa-zone>
            <arpa-zone name="secondaryNav" icon="person">
                <arpa-zone name="nav">${$secondaryNav}</arpa-zone>
            </arpa-zone>
            <arpa-zone name="lhsNav">
                <arpa-zone name="links"> ${$lhsNav}</arpa-zone>
            </arpa-zone>
            ${content}
            <arpa-zone name="rhsNav">
                <arpa-zone name="links">${$rhsNav}</arpa-zone>
            </arpa-zone>
            <arpa-zone name="footerNav">${$footerNav}</arpa-zone>
            <arpa-zone name="footer" zone="footer">${$footerContent}</arpa-zone>
        </arpa-page>
    `;
}

/** @type {Meta} */
const PageStory = {
    component: 'arpa-page',
    title: 'Application/Components/Page',
    tags: [],
    args: {
        id: 'page',
        pageTitle: 'Pale Blue Dot',
        content: html`<arpa-zone name="content">${$paleBlueDot}</arpa-zone>`
    },
    excludeStories: ['playSetup', 'renderPage'],
    parameters: {
        layout: 'fullscreen'
    },
    render: renderPage
};

/** @type {Story} */
export const OneColumn = {
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement);
    }
};

/** @type {Story} */
export const TwoColumns = {
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement);
    },
    args: {
        content: html`
            <arpa-zone name="content">${$paleBlueDot}</arpa-zone>
            <arpa-zone name="rightColumn">${$noConflictInOuterSpace}</arpa-zone>
        `
    }
};

/** @type {Story} */
export const ThreeColumns = {
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement);
    },
    args: {
        content: html`
            <arpa-zone name="leftColumn">${$aboutSpaceFlight}</arpa-zone>
            <arpa-zone name="content">${$paleBlueDot}</arpa-zone>
            <arpa-zone name="rightColumn">${$noConflictInOuterSpace}</arpa-zone>
        `
    }
};

export default PageStory;
