# README - **_`@arpadroid/application`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/application) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/application/issues) | 📋 [Custom Elements](custom-elements.json) | 🤝 [Contributing](#contributing)

> Browser application services and web components for Arpadroid pages, layouts, shells, routed applications, and page resources.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Standalone Page](#-standalone-page)
- [Composing Pages and Layouts](#composing-pages-and-layouts)
- [Standalone Page Layout](#-standalone-page-layout)
- [Routed Application](#-routed-application)
- [Public API](#-public-api)
- [TypeScript](#typescript)
- [Configuration Subpath](#configuration-subpath)
- [CSS and Assets](#css-and-assets)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#license)

</details>

## 📦 Installation

```bash
npm install @arpadroid/application
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported for package installation and development.

The package is browser-oriented and ESM-only. The application package expects these peer dependencies:

- `@arpadroid/context`
- `@arpadroid/i18n`
- `@arpadroid/list-manager`
- `@arpadroid/lists`
- `@arpadroid/messages`
- `@arpadroid/navigation`
- `@arpadroid/resources`
- `@arpadroid/services`
- `@arpadroid/tools`
- `@arpadroid/ui`

Importing the package root registers these custom elements:

- `app-routes`
- `app-shell`
- `arpa-page`
- `page-layout`
- `page-logo`

## 🚀 Quick Start

Importing the package root registers the application custom elements. The smallest standalone page uses `arpa-page` with named `arpa-zone` children:

```javascript
import '@arpadroid/application';

const page = document.createElement('arpa-page');
page.setAttribute('id', 'page');
page.setAttribute('page-title', 'Pale Blue Dot');
page.innerHTML = `
    <arpa-zone name="content">
        <h1>Pale Blue Dot</h1>
        <p>Page content.</p>
    </arpa-zone>
`;

document.body.append(page);
await page.promise;
```

The package does not create application services or routes for you. `app-routes` requires a `Router` registered in the Arpadroid context.

## 📄 Standalone Page

The page story defines navigation zones and central content around the `arpa-page` element:

```html
<arpa-page id="page" page-title="Pale Blue Dot">
    <arpa-zone name="primaryNav">
        <nav-link param-name="route" param-value="" icon="star">Pale Blue Dot</nav-link>
        <nav-link param-name="route" param-value="boomerang-nebula" icon="rocket_launch">
            Boomerang Nebula
        </nav-link>
    </arpa-zone>

    <arpa-zone name="secondaryNav" icon="person">
        <nav-link param-name="route" param-value="profile">Profile</nav-link>
    </arpa-zone>

    <arpa-zone name="lhsNav">
        <arpa-zone name="links">
            <nav-link param-name="route" param-value="about">About</nav-link>
        </arpa-zone>
    </arpa-zone>

    <arpa-zone name="content">
        <h1>Pale Blue Dot</h1>
    </arpa-zone>

    <arpa-zone name="rhsNav">
        <arpa-zone name="links">
            <nav-link param-name="route" param-value="settings">Settings</nav-link>
        </arpa-zone>
    </arpa-zone>

    <arpa-zone name="footerNav">
        <nav-link param-name="route" param-value="privacy">Privacy</nav-link>
    </arpa-zone>

    <arpa-zone name="footer" zone="footer">Arpadroid application</arpa-zone>
</arpa-page>
```

The layout-zone names demonstrated by the package include `primaryNav`, `secondaryNav`, `lhsNav`, `rhsNav`, `content`, `leftColumn`, `rightColumn`, `footerNav`, and `footer`.

## Composing Pages and Layouts

`Page` and `PageLayout` have different responsibilities:

- `PageLayout` provides the shared frame: header, navigation, messages, page container, and footer. Its named nodes include `primaryNav`, `secondaryNav`, `lhsNav`, `rhsNav`, `footerNav`, and `footer`.
- `Page` provides the content inside that frame. Its named nodes include `content`, `leftColumn`, `rightColumn`, `contentHeader`, `contentFooter`, and `bodyFooter`.

Place an `arpa-zone` inside an `arpa-page` to supply content for a named node. During initialization, the page creates a `page-layout` if it does not already have a matching layout, and passes zones whose names match layout nodes to that layout. The remaining page zones fill the page's own nodes. For example, `primaryNav` belongs to the layout, while `content` and `rightColumn` belong to the page:

```html
<arpa-page page-title="Observatory">
    <arpa-zone name="primaryNav">
        <nav-link param-name="route" param-value="">Home</nav-link>
    </arpa-zone>
    <arpa-zone name="content">
        <p>Recent observations</p>
    </arpa-zone>
    <arpa-zone name="rightColumn">
        <p>Observation notes</p>
    </arpa-zone>
</arpa-page>
```

Add `leftColumn` as well for a three-column page, or omit both column zones for a single content column. The default styles adapt the layout to the available space.

### Extending a Shared Layout

Subclass `PageLayout` to provide shared navigation or footer content, and subclass `Page` to select it with `layoutClass`. Preserve the parent template with `super.$renderTemplate()` and append zones for the nodes you want to populate:

```javascript
import { Page, PageLayout } from '@arpadroid/application';
import { defineCustomElement, mergeObjects } from '@arpadroid/tools';

class SiteLayout extends PageLayout {
    static tagName = 'site-layout';

    $renderTemplate() {
        return `
            ${super.$renderTemplate()}
            <arpa-zone name="primaryNav">
                <nav-link param-name="route" param-value="">Home</nav-link>
            </arpa-zone>
            <arpa-zone name="footer" zone="footer">Observatory</arpa-zone>
        `;
    }
}

defineCustomElement(SiteLayout.tagName, SiteLayout);

class SitePage extends Page {
    getDefaultConfig() {
        return mergeObjects(super.getDefaultConfig(), {
            layoutClass: SiteLayout
        });
    }
}

defineCustomElement('site-page', SitePage);
```

Use the registered page like any other page, supplying content and optional page-specific zones:

```html
<site-page page-title="Observatory">
    <arpa-zone name="content"><p>Recent observations</p></arpa-zone>
    <arpa-zone name="rightColumn"><p>Observation notes</p></arpa-zone>
</site-page>
```

The custom layout's static `tagName` must match its registered custom-element name: `Page` uses it when creating the layout. You can also extend `Page` directly and append zones in its `$renderTemplate()`, as the package's page story does. To change the structure of the frame or page itself, subclasses can override `$renderBlueprint()` and `$renderTemplate()`; retain the named nodes needed by the zones and behavior you want to keep.

## 🧱 Standalone Page Layout

Use `page-layout` to render the application layout without wrapping page content in `arpa-page`:

```html
<page-layout id="admin-layout">
    <arpa-zone name="primaryNav">
        <nav-link param-name="route" param-value="" icon="star">Pale Blue Dot</nav-link>
    </arpa-zone>

    <arpa-zone name="secondaryNav" icon="person">
        <nav-link param-name="route" param-value="boomerang-nebula" icon="rocket_launch">
            Boomerang Nebula
        </nav-link>
    </arpa-zone>

    <arpa-zone name="rhsNav">
        <arpa-zone name="links">
            <nav-link param-name="route" param-value="settings">Settings</nav-link>
        </arpa-zone>
    </arpa-zone>

    <arpa-zone name="footerNav">
        <nav-link param-name="route" param-value="privacy">Privacy</nav-link>
    </arpa-zone>

    <arpa-zone name="footer" zone="footer">Arpadroid application</arpa-zone>

    <main>Layout content</main>
</page-layout>
```

## 🗺️ Routed Application

The route story registers a `Router`, configures the context service, and supplies page elements through an `<app-routes>` template:

```html
<app-routes route="/">
    <template>
        <my-page path="/boomerang-nebula" name="boomerang-nebula" page-title="The Boomerang Nebula">
            <arpa-zone name="content">
                <h1>The Boomerang Nebula</h1>
            </arpa-zone>
        </my-page>

        <my-page path="/" name="home" page-title="Pale Blue Dot">
            <arpa-zone name="content">
                <h1>Pale Blue Dot</h1>
            </arpa-zone>
        </my-page>
    </template>
</app-routes>
```

Before adding `app-routes` to the document, register a `Router` service:

```javascript
import '@arpadroid/application';
import { setService } from '@arpadroid/context';
import { Router } from '@arpadroid/services';

setService('router', new Router({ hasDatabaseRoutes: false }));
```

`my-page` must be a registered custom element that extends `Page`. The package's own story uses a private `TestPage` subclass for this purpose and does not export `test-page` as a public route element.

```javascript
import { defineCustomElement, mergeObjects } from '@arpadroid/tools';
import { Page } from '@arpadroid/application';

class MyPage extends Page {
    getDefaultConfig() {
        return mergeObjects(super.getDefaultConfig(), {
            id: 'page',
            pageTitle: 'My Page',
            type: 'common'
        });
    }
}

defineCustomElement('my-page', MyPage);
```

Every route template child must have a `path` attribute. `name` is optional, and `type` defaults to `common`.

`app-routes` creates an `app-shell` when one is not already present and uses it as the router container.

## 🧩 Public API

The package root exports:

- `ApplicationService`
- `AppRoutes`
- `AppShell`
- `Page`
- `PageElement`
- `PageLayout`
- `PageLogo`
- `PageResource`

```javascript
import {
    ApplicationService,
    AppRoutes,
    AppShell,
    Page,
    PageElement,
    PageLayout,
    PageLogo,
    PageResource
} from '@arpadroid/application';
```

The root is side-effectful: importing it registers the custom elements even when no named export is used. The package manifest declares `sideEffects: true`.

## TypeScript

```typescript
import type {
    ApplicationConfigType,
    AppRoutesConfigType,
    PageConfigType,
    PageLayoutConfigType
} from '@arpadroid/application';

const applicationConfig: ApplicationConfigType = {};
const routesConfig: AppRoutesConfigType = {
    shellContainer: document.body
};
const pageConfig: PageConfigType = {
    id: 'page',
    pageTitle: 'Pale Blue Dot'
};
const layoutConfig: PageLayoutConfigType = {
    id: 'application-layout'
};

void [applicationConfig, routesConfig, pageConfig, layoutConfig];
```

TypeScript declarations are available through the package root. Bundler or TypeScript `moduleResolution` must support package `exports` and conditional `types` entries.

## Configuration Subpath

```javascript
import config from '@arpadroid/application/arpadroid.config';

console.log(config.buildType); // uiComponent
```

`@arpadroid/application/arpadroid.config` exposes Arpadroid build configuration and is intended for development/build tooling. It is not required by browser application code.

## CSS and Assets

The package ships default and mobile theme CSS under `dist/themes`, with font assets in `dist/themes/default/fonts`. Include or copy these assets through the application's bundler or deployment layout:

- `dist/themes/default/default.bundled.css`
- `dist/themes/default/default.min.css`
- `dist/themes/mobile/mobile.bundled.css`
- `dist/themes/mobile/mobile.min.css`

The exact URL and import mechanism depend on the consuming build system.

## 🧑‍💻 Development

```bash
npm ci
npm run clean
npm run build
npm run check:types
npm run lint
npm test
```

The `prepublishOnly` script runs clean, dependency restore, build, type-check, lint, and test gates against the installed release environment.

## 🤝 Contributing

Issues and contribution requests should be submitted through the [repository issue tracker](https://github.com/arpadroid/application/issues).

## License

MIT
