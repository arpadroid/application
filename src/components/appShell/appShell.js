/**
 * @typedef {import('../page/page').default} Page
 * @typedef {import('@arpadroid/ui').ArpaElementConfigType} AppShellConfigType
 * @typedef {import('@arpadroid/ui').ArpaNodeConfigType} ArpaNodeConfigType
 */
import { ArpaElement } from '@arpadroid/ui';
import { defineCustomElement } from '@arpadroid/tools';

const html = String.raw;

class AppShell extends ArpaElement {
    /** @type {AppShellConfigType} */
    _config = this._config;

    /** @returns {AppShellConfigType} */
    getDefaultConfig() {
        return super.getDefaultConfig({
            className: 'appShell',
            classNames: ['appShell']
        });
    }

    /**
     * Reconciles a page's rendered template with the persistent shell.
     * @param {Page} page
     * @param {string} template
     */
    renderPage(page, template) {
        const tpl = document.createElement('template');
        tpl.innerHTML = template;
    }
}

defineCustomElement('app-shell', AppShell);

export default AppShell;
