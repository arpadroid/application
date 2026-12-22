/**
 * @typedef {import('../page/page.js').default} Page
 * @typedef {import('../pageLayout/pageLayout.js').default} PageLayout
 */
import { ArpaElement, getArpaElementMatch } from '@arpadroid/ui';

class PageElement extends ArpaElement {
    $initialize() {
        this._initializePage();
    }

    _initializePage() {
        this.page = /** @type {Page | PageLayout} */ (
            getArpaElementMatch(
                this,
                el => el.classList?.contains('arpaPage') || el.classList?.contains('pageLayout')
            )
        );
        return this.page;
    }

    async $initializeNodes() {
        return true;
    }
}

export default PageElement;
