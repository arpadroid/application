/**
 * @typedef {import('../page/page.js').default} Page
 */
import { ArpaElement, getArpaElementMatch } from '@arpadroid/ui';

class PageElement extends ArpaElement {
    $initialize() {
        this._initializePage();
    }

    _initializePage() {
        this.page = /** @type {Page} */ (getArpaElementMatch(this, el => el.classList?.contains('arpaPage')));
        return this.page;
    }

    async $initializeNodes() {
        return true;
    }
}

export default PageElement;
