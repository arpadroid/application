/**
 * @typedef {import('./page.types').PageConfigType} PageConfigType
 */
import { ArpaElement } from '@arpadroid/ui';
import { defineCustomElement } from '@arpadroid/tools';

const html = String.raw;
class Page extends ArpaElement {
    /** @type {PageConfigType} */
    _config = this._config;
    /**
     * Returns the default config.
     * @returns {PageConfigType}
     */
    getDefaultConfig() {
        /** @type {PageConfigType} */
        const config = {
            id: undefined,
            pageTitle: '',
            className: 'arpaPage',
            logoLink: '/',
            logo: 'Page logo'
        };
        return super.getDefaultConfig(config);
    }

    $renderBlueprint() {
        return html`
            <arpa-node tag="header" name="header">
                <arpa-node name="headerTop">
                    <arpa-node name="logo" tag="page-logo"></arpa-node>

                    <arpa-node name="headerLhs"></arpa-node>

                    <arpa-node name="primaryNav" tag="primary-nav" id="primary-nav"></arpa-node>

                    <arpa-node name="headerRhs">
                        <arpa-node name="secondaryNav" tag="icon-menu" id="secondary-nav"></arpa-node>
                    </arpa-node>
                </arpa-node>
                <arpa-node name="headerBottom">
                    <arpa-node name="tertiaryNav" tag="icon-menu" id="tertiary-nav"></arpa-node>
                </arpa-node>

                <arpa-node name="mobileNav" tag="mobile-nav"></arpa-node>
            </arpa-node>

            <arpa-node name="outerBody">
                <arpa-node name="lhsNav" tag="side-nav" id="lhs-nav" class="sideNav--left"></arpa-node>
                <arpa-node name="body">
                    <arpa-node name="bodyFrame">
                        <arpa-node
                            name="messages"
                            tag="arpa-messages"
                            id="notifications"
                            must-render
                        ></arpa-node>

                        <arpa-node name="bodyLayout">
                            <arpa-node name="leftColumn" tag="aside"></arpa-node>

                            <arpa-node name="bodyContent" tag="main" role="main">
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
                                ></arpa-node>

                                <arpa-node name="contentFooter"></arpa-node>
                            </arpa-node>

                            <arpa-node name="rightColumn" tag="aside"></arpa-node>
                        </arpa-node>
                        <arpa-node name="bodyFooter"></arpa-node>
                        <arpa-node name="footer" tag="footer">
                            <arpa-node name="footerNav"></arpa-node>
                        </arpa-node>
                    </arpa-node>
                </arpa-node>
                <arpa-node name="rhsNav" tag="side-nav" id="rhs-nav" class="sideNav--right"></arpa-node>
            </arpa-node>
        `;
    }

    $renderTemplate() {
        return html`
            <arpa-node name="layout"> {header} {outerBody}</arpa-node>
            <arpa-node name="overlay"></arpa-node>
        `;
    }

    // renderMobileNav() {
    //     return this.renderChild('mobileNav');
    // }
}

defineCustomElement('arpa-page', Page);

export default Page;
