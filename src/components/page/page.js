/**
 * @typedef {import('./page.types.js').PageConfigType} PageConfigType
 * @typedef {import('@arpadroid/navigation').SideNav} SideNav
 */
import { ArpaElement, getArpaElementMatch } from '@arpadroid/ui';
import { defineCustomElement } from '@arpadroid/tools';
import PageLayout from '../pageLayout/pageLayout.js';

const html = String.raw;
class Page extends ArpaElement {
    /** @type {PageConfigType} */
    _config = this._config;

    getDefaultConfig() {
        /** @type {PageConfigType} */
        const config = {
            className: 'arpaPage',
            layoutClass: PageLayout
        };
        return super.getDefaultConfig(config);
    }

    _initializeContent() {
        super._initializeContent();
        this._initializeLayout();
    }

    _initializeLayout() {
        const layout = /** @type {PageLayout} */ (
            getArpaElementMatch(this, el => el.classList.contains('pageLayout'))
        );
        if (layout) {
            this.layout = layout;
            return;
        }

        const { layoutClass } = this._config;
        if (!layoutClass) return;

        const placeholder = document.createElement('div');
        this.before(placeholder);

        const layoutTag = layoutClass === PageLayout ? 'page-layout' : layoutClass?.tagName;
        if (!layoutTag) return;

        this.layout = /** @type {PageLayout} */ (document.createElement(layoutTag));
        this.layout.setContent(this);

        const layoutZones = this.getLayoutZones(this.layout);
        if (layoutZones?.length) {
            this.layout.append(...layoutZones);
        }

        placeholder.replaceWith(this.layout);
    }

    /**
     * @param {PageLayout} layout
     * @returns {Element[]}
     */
    getLayoutZones(layout) {
        const layoutTpl = document.createElement('template');
        layout.preRendered = layout.renderTemplate();
        layoutTpl.innerHTML = layout.preRendered;
        /** @type {Record<string, string>} */
        const nodes = {};
        const arpaNodes = layoutTpl.content.querySelectorAll('arpa-node');

        this.preRendered = this.renderTemplate();
        const tpl = document.createElement('template');
        tpl.innerHTML = this.preRendered;

        [...arpaNodes].forEach(element => {
            const name = element.getAttribute('name') || '';
            nodes[name] = name;
        });

        return [...this.querySelectorAll('arpa-zone'), ...tpl.content.querySelectorAll('arpa-zone')].filter(
            zone => Boolean(nodes[zone.getAttribute('name') || ''])
        );
    }

    $renderBlueprint() {
        return html`
            <arpa-node name="bodyLayout">
                <arpa-node name="leftColumn" tag="aside" portal="left-column-narrow"></arpa-node>

                <arpa-node name="bodyContent" tag="main" role="main">
                    <arpa-portal name="left-column-narrow" max-width="1536"></arpa-portal>

                    <arpa-node name="bodyWrapper">
                        <arpa-node name="contentHeader">
                            <arpa-node name="titleWrapper">
                                <arpa-node name="titleIcon" tag="arpa-icon"></arpa-node>
                                <arpa-node name="pageTitle" tag="h1"></arpa-node>
                                <arpa-node name="titleRhsIcon" tag="arpa-icon"></arpa-node>
                            </arpa-node>
                        </arpa-node>

                        <arpa-node
                            name="content"
                            tag="section"
                            class="pageContent__body"
                            zone="content-body"
                            is-content
                        >
                        </arpa-node>

                        <arpa-node name="contentFooter"></arpa-node>
                    </arpa-node>
                </arpa-node>

                <arpa-node name="rightColumn" tag="aside"></arpa-node>
            </arpa-node>

            <arpa-node name="bodyFooter"></arpa-node>
        `;
    }

    $renderTemplate() {
        return html`{bodyLayout}{bodyFooter}`;
    }
}

defineCustomElement('arpa-page', Page);

export default Page;
