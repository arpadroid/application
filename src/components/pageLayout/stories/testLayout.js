/**
 * @typedef {import('../pageLayout.types').PageLayoutConfigType} PageLayoutConfigType
 */
import { defineCustomElement, mergeObjects, editURL } from '@arpadroid/tools';
import PageLayout from '../pageLayout';
import { $footerContent, $footerNav, $lhsNav, $primaryNav } from '../../page/stories/page.stories.content';

const html = String.raw;

export const NEBULA_ROUTE = editURL(window.location.href, {
    route: 'boomerang-nebula'
});

export const PBD_ROUTE = editURL(window.location.href);

class TestLayout extends PageLayout {
    getDefaultConfig() {
        /** @type {PageLayoutConfigType} */
        const config = {
            id: 'test-layout'
        };
        return mergeObjects(super.getDefaultConfig(), config);
    }

    $renderTemplate() {
        return html`
            ${super.$renderTemplate()}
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
        `;
    }
}

defineCustomElement('test-layout', TestLayout);

export default TestLayout;
