/**
 * @typedef {import('@arpadroid/services').Router} Router
 * @typedef {import('@arpadroid/services').RouteTypeType} RouteTypeType
 * @typedef {import('./appRoutes.types').AppRoutesConfigType} AppRoutesConfigType
 * @typedef {import('../page/page').default} Page
 */
import { getService } from '@arpadroid/context';
import { ArpaElement } from '@arpadroid/ui';
import { defineCustomElement } from '@arpadroid/tools';

class AppRoutes extends ArpaElement {
    /** @type {AppRoutesConfigType} */
    _config = this._config;

    /** @returns {AppRoutesConfigType} */
    getDefaultConfig() {
        /** @type {AppRoutesConfigType} */
        const config = {
            className: 'appRoutes',
            handleContent: false,
            renderOnConnected: true
        };
        return super.getDefaultConfig(config);
    }

    $initialize() {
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
        this.remove();
        this.registerRoutes();
        this.router.renderRoute();
        return true;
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
            this.router?.addRoute({ path, type, name, element: pageElement });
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
