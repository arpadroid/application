import { defineCustomElement, mergeObjects } from '@arpadroid/tools';
import PageElement from '../pageElement/pageElement.js';
const html = String.raw;
class PageLogo extends PageElement {
    getDefaultConfig() {
        return mergeObjects(super.getDefaultConfig(), {
            logoImage: undefined,
            logoLink: undefined,
        });
    }

    async $preRender() {
        if (this.page) {
            this.handlePropsWithFallback(['logo', 'logoImage', 'logoLink'], this.page);
        }
        return true;
    }

    $renderBlueprint() {
        return html`
            <arpa-node name="text" can-render="logo && !logoLink">{logo}</arpa-node>
            <arpa-node name="image" src="{logoImage}" alt="{logoText}" can-render="logoImage"></arpa-node>
            <arpa-node name="link" tag="arpa-link" link="{logoLink}" can-render="logoLink">
                {logo}{image}
            </arpa-node>
        `;
    }

    $renderTemplate() {
        return html` {text} {image} {link} `;
    }
}

defineCustomElement('page-logo', PageLogo);

export default PageLogo;
