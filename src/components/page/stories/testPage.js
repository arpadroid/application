/**
 * @typedef {import('../page.types').PageConfigType} PageConfigType
 */
import { defineCustomElement, mergeObjects, editURL } from '@arpadroid/tools';
import Page from '../page';
import { $footerContent, $footerNav, $lhsNav, $primaryNav } from './page.stories.content';

const html = String.raw;

export const NEBULA_ROUTE = editURL(window.location.href, {
    path: 'boomerang-nebula'
});

export const PBD_ROUTE = editURL(window.location.href);

class TestPage extends Page {
    getDefaultConfig() {
        /** @type {PageConfigType} */
        const config = {
            id: 'page',
            pageTitle: 'Test Page',
            type: 'common'
        };
        return mergeObjects(super.getDefaultConfig(), config);
    }

    $renderTemplate() {
        return html`
            ${super.$renderTemplate()}
            <arpa-zone name="primaryNav">${$primaryNav} </arpa-zone>
            <arpa-zone name="secondaryNav" icon="person">
                <nav-link link="${NEBULA_ROUTE}" icon="rocket_launch">Boomerang Nebula</nav-link>
                <nav-link link="${PBD_ROUTE}" icon="star">Pale Blue Dot</nav-link>
            </arpa-zone>
            <arpa-zone name="rhsNav">
                <arpa-zone name="links">${$lhsNav}</arpa-zone>
            </arpa-zone>

            <arpa-zone name="footerNav">${$footerNav}</arpa-zone>
            <arpa-zone name="footer" zone="footer">${$footerContent}</arpa-zone>
        `;
    }
}

defineCustomElement('test-page', TestPage);

export default TestPage;
