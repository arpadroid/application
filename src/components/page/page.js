/**
 * @typedef {import('./page.types').PageConfigType} PageConfigType
 * @typedef {import('@arpadroid/navigation').SideNav} SideNav
 */
import { ArpaElement } from '@arpadroid/ui';
import { defineCustomElement } from '@arpadroid/tools';

const html = String.raw;
class Page extends ArpaElement {
    /** @type {PageConfigType} */
    _config = this._config;

    /** @returns {PageConfigType} */
    getDefaultConfig() {
        /** @type {PageConfigType} */
        const config = {
            id: undefined,
            pageTitle: '',
            className: 'arpaPage',
            logoLink: '/',
            logo: 'Page logo',
            mobileNavMax: 700
        };
        return super.getDefaultConfig(config);
    }

    $renderBlueprint() {
        return html`
            <arpa-node tag="header" name="header">
                <arpa-node name="headerTop">
                    <arpa-portal
                        name="mobile-nav-left"
                        max-width="{mobileNavMax}"
                        $on-connect="{onMobileNavConnected}"
                    >
                        <template>
                            <icon-button icon="menu" on-click="{toggleLhsNav}"></icon-button>
                        </template>
                    </arpa-portal>

                    <arpa-node name="logo" tag="page-logo"></arpa-node>

                    <arpa-node name="headerLhs"></arpa-node>

                    <arpa-node
                        name="primaryNav"
                        tag="nav-list"
                        id="primary-nav"
                        portal="primary-nav-mobile"
                    ></arpa-node>
                    <arpa-portal name="primary-nav-mobile" min-width="900"> </arpa-portal>

                    <arpa-node name="headerRhs">
                        <arpa-node
                            name="secondaryNav"
                            tag="icon-menu"
                            id="secondary-nav"
                            zone-target=".iconMenu__navigation"
                        >
                            <!--  Primary Nav is part of secondary nav on mobile-->
                            <arpa-zone name="nav">
                                <arpa-portal
                                    name="primary-nav-mobile"
                                    max-width="479"
                                    $on-connect="{onPrimaryNavInIconMenu}"
                                    $on-disconnect="{onPrimaryNavOutOfIconMenu}"
                                ></arpa-portal>
                            </arpa-zone>
                        </arpa-node>
                        <arpa-portal name="mobile-nav-right" max-width="{mobileNavMax}">
                            <template>
                                <icon-button icon="settings" on-click="{toggleRhsNav}"></icon-button>
                            </template>
                        </arpa-portal>
                    </arpa-node>
                </arpa-node>

                <arpa-node name="headerBottom">
                    <arpa-node name="tertiaryNav" tag="icon-menu" id="tertiary-nav"></arpa-node>
                    <arpa-portal name="primary-nav-mobile" min-width="480" max-width="899"></arpa-portal>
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

                        <arpa-node name="footer" tag="footer">
                            <arpa-node name="footerNav"></arpa-node>
                        </arpa-node>
                    </arpa-node>
                </arpa-node>

                <arpa-node
                    name="rhsNav"
                    tag="side-nav"
                    id="rhs-nav"
                    class="sideNav--right"
                    icon="settings"
                ></arpa-node>
            </arpa-node>
        `;
    }

    /** @param {{ elements: Element[] }} payload */
    onPrimaryNavOutOfIconMenu(payload) {
        payload.elements.forEach(el => {
            el?.querySelectorAll('nav-link')?.forEach(link => link.classList?.remove('comboBox__item'));
        });
    }

    /** @param {{ elements: Element[] }} payload */
    onPrimaryNavInIconMenu(payload) {
        payload.elements.forEach(el => {
            el?.querySelectorAll('nav-link')?.forEach(link => link.classList?.add('comboBox__item'));
        });
    }

    onMobileNavConnected() {
        console.log('onMobileNavConnected');
        this.lhsNav?.close();
        this.rhsNav?.close();
    }

    async $initializeNodes() {
        await super.$initializeNodes();
        this.lhsNav = /** @type {SideNav} */ (this.nodes.lhsNav);
        this.rhsNav = /** @type {SideNav} */ (this.nodes.rhsNav);
        return true;
    }

    /** @param {MouseEvent} event */
    toggleLhsNav(event) {
        this.lhsNav?.toggleNav(event);
    }

    /** @param {MouseEvent} event */
    toggleRhsNav(event) {
        this.rhsNav?.toggleNav(event);
    }

    $renderTemplate() {
        return html`
            <arpa-node name="layout"> {header} {outerBody}</arpa-node>
            <arpa-node name="overlay"></arpa-node>
        `;
    }
}

defineCustomElement('arpa-page', Page);

export default Page;
