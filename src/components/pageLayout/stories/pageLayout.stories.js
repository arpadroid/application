/**
 * @typedef {import('../pageLayout.js').default} PageLayout
 * @typedef {import('../pageLayout.types.js').PageLayoutConfigType} PageLayoutConfigType
 * @typedef {import('@storybook/web-components-vite').Meta<PageLayoutConfigType>} Meta
 * @typedef {import('@storybook/web-components-vite').StoryObj<PageLayoutConfigType>} Story
 */
import { $attr } from '@arpadroid/tools';
import { $footerContent, $footerNav, $lhsNav, $primaryNav } from '../../page/stories/page.stories.content.js';
const html = String.raw;

/**
 * @param {HTMLElement} canvasElement
 * @returns {Promise<{pageNode: PageLayout | null}>}
 */
export async function playSetup(canvasElement) {
    await customElements.whenDefined('arpa-page');
    /** @type {PageLayout | null} */
    const pageNode = canvasElement.querySelector('page-layout');
    pageNode?.promise && (await pageNode?.promise);
    return { pageNode };
}

/** @type {Meta} */
const PageLayoutStory = {
    component: 'page-layout',
    title: 'Application/Components/Page Layout',
    tags: [],
    args: {
        id: 'admin-layout'
    },
    excludeStories: ['playSetup'],
    parameters: {
        layout: 'fullscreen'
    },
    render: args =>
        html`<page-layout ${$attr(args)}>
            <arpa-zone name="primaryNav">${$primaryNav} </arpa-zone>
            <arpa-zone name="secondaryNav" icon="person">
                <nav-link param-value="boomerang-nebula" param-name="route" icon="rocket_launch">
                    Boomerang Nebula
                </nav-link>
                <nav-link param-name="route" param-value="" icon="star">Pale Blue Dot</nav-link>
            </arpa-zone>
            <arpa-zone name="rhsNav">
                <arpa-zone name="links">${$lhsNav}</arpa-zone>
            </arpa-zone>

            <arpa-zone name="footerNav">${$footerNav}</arpa-zone>
            <arpa-zone name="footer" zone="footer">${$footerContent}</arpa-zone>

            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </page-layout>`
};

/** @type {Story} */
export const OneColumn = {
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement);
    }
};

export default PageLayoutStory;
