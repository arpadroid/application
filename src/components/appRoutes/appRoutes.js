/**
 * @typedef {import('@arpadroid/services').Router} Router
 * @typedef {import('@arpadroid/services').RouteTypeType} RouteTypeType
 * @typedef {import('./appRoutes.types.js').AppRoutesConfigType} AppRoutesConfigType
 * @typedef {import('../page/page.js').default} Page
 * @typedef {import('@arpadroid/services').PageType} PageType
 */
import { getService } from '@arpadroid/context';
import { ArpaElement } from '@arpadroid/ui';
import { defineCustomElement } from '@arpadroid/tools';
import AppShell from '../appShell/appShell.js';

class AppRoutes extends ArpaElement {
    /** @type {AppRoutesConfigType} */
    _config = this._config;

    /** @returns {AppRoutesConfigType} */
    getDefaultConfig() {
        /** @type {AppRoutesConfigType} */
        const config = {
            className: 'appRoutes',
            handleContent: false,
            shellContainer: this.parentElement || document.body
        };
        return /** @type {AppRoutesConfigType} */ (super.getDefaultConfig(config));
    }

    async $initialize() {
        if (!this.router) {
            this.router = /** @type {Router} */ (getService('router'));
        }
        if (!this.router) {
            throw new Error('<app-routes> requires a Router service.');
        }
        this.router.initialize();
        if (!this.template) {
            this.template = this.querySelector('template');
        }
        if (!this.template) {
            throw new Error('<app-routes> requires a template.');
        }
        await this.renderShell();
        this.registerRoutes();
        this.router?.renderRoute();
        const route = this.getProp('route');
        route && (await this.router.go(route));
        this.remove();
        return true;
    }

    /** @param {HTMLElement} container */
    setShellContainer(container) {
        this._config.shellContainer = container;
    }

    async renderShell() {
        this.shell = /** @type {AppShell} */ (document.querySelector('app-shell'));
        if (this.shell instanceof HTMLElement) {
            return this.shell;
        }
        this.shell = new AppShell({});
        let shellContainer = this.getProp('shellContainer');
        if (typeof shellContainer === 'string') {
            const el = document.querySelector(shellContainer);
            if (el) shellContainer = el;
        }
        shellContainer?.appendChild?.(this.shell);
        this.router?.setContainer(this.shell);
        await this.shell.promise;
    }

    registerRoutes() {
        this.getRouteElements().forEach(page => this.registerRoute(page));
    }

    /**
     * Registers a single route element.
     * @param {Page} pageElement
     * @throws {Error}
     */
    registerRoute(pageElement) {
        const path = pageElement.getAttribute('path');
        if (!path) {
            throw new Error('<app-routes> page definitions require a path attribute.');
        }
        const routeType = pageElement.getAttribute('type') || 'common';
        const type = /** @type {RouteTypeType} */ (routeType);
        const name = pageElement.getAttribute('name') || undefined;
        if (!this.router?.routeExists(path)) {
            const element = /** @type {PageType} */ (pageElement);
            this.router?.addRoute({ path, type, name, element });
        }
    }

    /**
     * @param {HTMLTemplateElement | undefined | null} template
     * @returns {Page[]}
     * @throws {Error}
     */
    getRouteElements(template = this.template) {
        const fragment = /** @type {DocumentFragment} */ (template?.content.cloneNode(true));
        const elements = Array.from(fragment.children);
        if (!elements.length) {
            throw new Error(
                '<app-routes> templates may only Page elements, either arpa-page or an extended custom element.'
            );
        }
        return /** @type {Page[]} */ (elements);
    }
}

defineCustomElement('app-routes', AppRoutes);

export default AppRoutes;
