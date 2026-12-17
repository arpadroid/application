const html = String.raw;
export const $primaryNav = html`
    <nav-link link="/about"> About </nav-link>
    <nav-link link="/services">Services</nav-link>
    <nav-link link="/blog">Blog</nav-link>
    <nav-link link="/contact">Contact</nav-link>
    <nav-link link="/faq">FAQ</nav-link>
`;

export const $secondaryNav = html`
    <nav-link link="/Profile">Profile</nav-link>
    <nav-link link="/Account">Account Settings</nav-link>
    <nav-link link="/Subscriptions">Subscriptions</nav-link>
    <nav-link link="/Help">Help</nav-link>
    <nav-link link="/Logout">Logout</nav-link>
`;

export const $lhsNav = html`
    <template template-type="nav-link" icon="link"></template>
    <nav-link link="/dashboard" icon="dashboard">Dashboard</nav-link>
    <side-nav-button icon="art_track">
        Inventory
        <arpa-zone name="nav">
            <nav-link link="/all-works" icon="brush">All Works</nav-link>
            <nav-link link="/editions" icon="book">Editions</nav-link>
            <nav-link link="/consignments" icon="inventory">Consignments</nav-link>
            <nav-link link="/archive" icon="archive">Archive</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="people">
        Artists
        <arpa-zone name="nav">
            <nav-link link="/artists" icon="people">All</nav-link>
            <nav-link link="/artists/new" icon="add">New</nav-link>
            <nav-link link="/artists/active" icon="account_circle">Active</nav-link>
            <nav-link link="/artists/disabled" icon="account_circle_off">Disabled</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="event">
        Exhibitions
        <arpa-zone name="nav">
            <nav-link link="/exhibitions" icon="event">All</nav-link>
            <nav-link link="/exhibitions/new" icon="add">New</nav-link>
            <nav-link link="/exhibitions/active" icon="check_circle">Active</nav-link>
            <nav-link link="/exhibitions/disabled" icon="cancel">Disabled</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="contact_mail">
        Contacts
        <arpa-zone name="nav">
            <nav-link link="/contacts" icon="contact_mail">All</nav-link>
            <nav-link link="/contacts/new" icon="add">New</nav-link>
            <nav-link link="/contacts/active" icon="check_circle">Active</nav-link>
            <nav-link link="/contacts/archived" icon="cancel">Archived</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="category">
        Categories
        <arpa-zone name="nav">
            <nav-link link="/categories" icon="category">All</nav-link>
            <nav-link link="/categories/new" icon="add">New</nav-link>
            <nav-link link="/categories/active" icon="check_circle">Active</nav-link>
            <nav-link link="/categories/archived" icon="cancel">Archived</nav-link>
        </arpa-zone>
    </side-nav-button>

    <side-nav-button icon="sell">
        Sales
        <arpa-zone name="nav">
            <nav-link link="/sales" icon="sell">All Sales</nav-link>
            <nav-link link="/sales/new" icon="add">New</nav-link>
            <nav-link link="/sales/active" icon="check_circle">Active</nav-link>
            <nav-link link="/sales/archived" icon="cancel">Archived</nav-link>
        </arpa-zone>
    </side-nav-button>

    <side-nav-button icon="settings">
        Admin
        <arpa-zone name="nav">
            <nav-link link="/admin" icon="settings">All Settings</nav-link>
            <nav-link link="/admin/users" icon="people">Users</nav-link>
            <nav-link link="/admin/roles" icon="security">Roles</nav-link>
        </arpa-zone>
    </side-nav-button>
`;

export const $rhsNav = html`
    <template template-type="nav-link" icon="chevron_right"></template>
    <nav-link link="/cms/overview" icon="space_dashboard">CMS Overview</nav-link>
    <side-nav-button icon="article">
        Content
        <arpa-zone name="nav">
            <nav-link link="/cms/content/all" icon="view_list">All Content</nav-link>
            <nav-link link="/cms/content/create" icon="add_circle">Create Content</nav-link>
            <nav-link link="/cms/content/drafts" icon="edit_note">Drafts</nav-link>
            <nav-link link="/cms/content/scheduled" icon="schedule">Scheduled</nav-link>
            <nav-link link="/cms/content/archive" icon="archive">Archive</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="account_tree">
        Content Models
        <arpa-zone name="nav">
            <nav-link link="/cms/models/collections" icon="dataset">Collections</nav-link>
            <nav-link link="/cms/models/components" icon="widgets">Components</nav-link>
            <nav-link link="/cms/models/taxonomies" icon="sell">Taxonomies</nav-link>
            <nav-link link="/cms/models/fields" icon="tune">Custom Fields</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="perm_media">
        Media Library
        <arpa-zone name="nav">
            <nav-link link="/cms/media/assets" icon="image">All Assets</nav-link>
            <nav-link link="/cms/media/upload" icon="upload">Upload</nav-link>
            <nav-link link="/cms/media/collections" icon="folder">Collections</nav-link>
            <nav-link link="/cms/media/transforms" icon="crop">Image Transforms</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="published_with_changes">
        Publishing
        <arpa-zone name="nav">
            <nav-link link="/cms/publishing/review" icon="fact_check">Review Queue</nav-link>
            <nav-link link="/cms/publishing/releases" icon="rocket_launch">Releases</nav-link>
            <nav-link link="/cms/publishing/workflows" icon="schema">Workflows</nav-link>
            <nav-link link="/cms/publishing/history" icon="history">History</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="language">
        Localization
        <arpa-zone name="nav">
            <nav-link link="/cms/locales" icon="translate">Locales</nav-link>
            <nav-link link="/cms/translations" icon="spellcheck">Translations</nav-link>
            <nav-link link="/cms/localization-rules" icon="rule">Fallback Rules</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="insights">
        Insights
        <arpa-zone name="nav">
            <nav-link link="/cms/analytics/content" icon="bar_chart">Content Performance</nav-link>
            <nav-link link="/cms/analytics/search" icon="manage_search">Search Analytics</nav-link>
            <nav-link link="/cms/analytics/audit" icon="receipt_long">Audit Log</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="extension">
        Integrations
        <arpa-zone name="nav">
            <nav-link link="/cms/integrations/webhooks" icon="webhook">Webhooks</nav-link>
            <nav-link link="/cms/integrations/api-keys" icon="vpn_key">API Keys</nav-link>
            <nav-link link="/cms/integrations/providers" icon="hub">Providers</nav-link>
        </arpa-zone>
    </side-nav-button>
    <side-nav-button icon="admin_panel_settings">
        Governance
        <arpa-zone name="nav">
            <nav-link link="/cms/users" icon="group">Users &amp; Teams</nav-link>
            <nav-link link="/cms/roles" icon="security">Roles &amp; Permissions</nav-link>
            <nav-link link="/cms/settings" icon="settings">Workspace Settings</nav-link>
        </arpa-zone>
    </side-nav-button>
`;

export const $aboutSpaceFlight = html`
    <h2>About Spaceflight</h2>
    <p>
        Spaceflight will never tolerate carelessness, incapacity, and neglect. Somewhere, somehow, we screwed
        up. It could have been in design, build, or test. Whatever it was, we should have caught it. We were
        too gung ho about the schedule and we locked out all of the problems we saw each day in our work.
    </p>

    <p>
        “Every element of the program was in trouble and so were we. The simulators were not working, Mission
        Control was behind in virtually every area, and the flight and test procedures changed daily. Nothing
        we did had any shelf life. Not one of us stood up and said, ‘Dammit, stop!’ I don’t know what
        Thompson’s committee will find as the cause, but I know what I find. We are the cause! We were not
        ready! We did not do our job. We were rolling the dice, hoping that things would come together by
        launch day, when in our hearts we knew it would take a miracle. We were pushing the schedule and
        betting that the Cape would slip before we did.
    </p>

    <p>
        “From this day forward, Flight Control will be known by two words: ‘Tough’ and ‘Competent.’ Tough
        means we are forever accountable for what we do or what we fail to do. We will never again compromise
        our responsibilities. Every time we walk into Mission Control we will know what we stand for.
        Competent means we will never take anything for granted. We will never be found short in our knowledge
        and in our skills. Mission Control will be perfect.
    </p>

    <p>
        When you leave this meeting today you will go to your office and the first thing you will do there is
        to write ‘Tough and Competent’ on your blackboards. It will never be erased. Each day when you enter
        the room these words will remind you of the price paid by Grissom, White, and Chaffee. These words are
        the price of admission to the ranks of Mission Control.
    </p>
`;

export const $paleBlueDot = html` <div>
        <arpa-image
            src="https://cdn.mos.cms.futurecdn.net/v2/t:60,l:0,cw:1920,ch:1080,q:80,w:1920/QUojE4LDBrcRnS7wn7DA9B.jpg"
        ></arpa-image>
        <tags-list>
            <tag-item icon="rocket_launch">Space</tag-item>
            <tag-item icon="science">Science</tag-item>
        </tags-list>
    </div>
    <p>
        Look again at that dot. That's here. That's home. That's us. On it everyone you love, everyone you
        know, everyone you ever heard of, every human being who ever was, lived out their lives. The aggregate
        of our joy and suffering, thousands of confident religions, ideologies, and economic doctrines, every
        hunter and forager, every hero and coward, every creator and destroyer of civilization, every king and
        peasant, every young couple in love, every mother and father, hopeful child, inventor and explorer,
        every teacher of morals, every corrupt politician, every "superstar," every "supreme leader," every
        saint and sinner in the history of our species lived there--on a mote of dust suspended in a sunbeam.
    </p>

    The Earth is a very small stage in a vast cosmic arena. Think of the rivers of blood spilled by all those
    generals and emperors so that, in glory and triumph, they could become the momentary masters of a fraction
    of a dot. Think of the endless cruelties visited by the inhabitants of one corner of this pixel on the
    scarcely distinguishable inhabitants of some other corner, how frequent their misunderstandings, how eager
    they are to kill one another, how fervent their hatreds.

    <p>
        Our posturings, our imagined self-importance, the delusion that we have some privileged position in
        the Universe, are challenged by this point of pale light. Our planet is a lonely speck in the great
        enveloping cosmic dark. In our obscurity, in all this vastness, there is no hint that help will come
        from elsewhere to save us from ourselves.
    </p>

    <p>
        The Earth is the only world known so far to harbor life. There is nowhere else, at least in the near
        future, to which our species could migrate. Visit, yes. Settle, not yet. Like it or not, for the
        moment the Earth is where we make our stand.
    </p>

    <p>
        It has been said that astronomy is a humbling and character-building experience. There is perhaps no
        better demonstration of the folly of human conceits than this distant image of our tiny world. To me,
        it underscores our responsibility to deal more kindly with one another, and to preserve and cherish
        the pale blue dot, the only home we've ever known.
    </p>`;

export const $noConflictInOuterSpace = html`
    <h2>No Conflict in Outer Space</h2>
    <img
        src="https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?w=1024"
        alt=". The cupola, pictured, provides the crew a way to observe activity outside of the space station and is often referred to as the “window to the world.”"
        block_context="nasa-block"
        loading="lazy"
        srcset="
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png                 1920w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=300,169   300w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=768,432   768w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=1024,576 1024w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=1536,864 1536w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=400,225   400w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=600,338   600w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=900,506   900w,
            https://www.nasa.gov/wp-content/uploads/2026/03/window-to-the-world-desktop-image-only.png?resize=1200,675 1200w
        "
    />
    <p>
        There is no strife, no prejudice, no national conflict in outer space as yet. Its hazards are hostile
        to us all. Its conquest deserves the best of all mankind, and its opportunity for peaceful cooperation
        many never come again. But why, some say, the moon? Why choose this as our goal? And they may well ask
        why climb the highest mountain? Why, 35 years ago, fly the Atlantic? Why does Rice play Texas?
    </p>

    <p>
        We choose to go to the moon. We choose to go to the moon in this decade and do the other things, not
        because they are easy, but because they are hard, because that goal will serve to organize and measure
        the best of our energies and skills, because that challenge is one that we are willing to accept, one
        we are unwilling to postpone, and one which we intend to win, and the others, too.
    </p>

    <p>
        It is for these reasons that I regard the decision last year to shift our efforts in space from low to
        high gear as among the most important decisions that will be made during my incumbency in the office
        of the Presidency.
    </p>

    <p>
        In the last 24 hours we have seen facilities now being created for the greatest and most complex
        exploration in man's history. We have felt the ground shake and the air shattered by the testing of a
        Saturn C-1 booster rocket, many times as powerful as the Atlas which launched John Glenn, generating
        power equivalent to 10,000 automobiles with their accelerators on the floor. We have seen the site
        where the F-1 rocket engines, each one as powerful as all eight engines of the Saturn combined, will
        be clustered together to make the advanced Saturn missile, assembled in a new building to be built at
        Cape Canaveral as tall as a 48 story structure, as wide as a city block, and as long as two lengths of
        this field.
    </p>
`;

export const $boomerangNebula = html`
    <p>
        <arpa-image
            inline
            size="400"
            src="https://upload.wikimedia.org/wikipedia/commons/b/b2/Boomerang_nebula.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original"
            alt="Boomerang Nebula"
        ></arpa-image>

        About 5,000 light-years away in Centaurus, is the
        <strong>coldest known place in the universe</strong>, reaching roughly half a degree above absolute
        zero.
        <a href="https://www.youtube.com/watch?v=VVVxgDPl0vc&t=128" target="_blank" rel="noreferrer">[1]</a>

        Even empty space is usually warmer than that, remaining a couple of degrees above absolute zero due to
        leftover radiation from the Big Bang. Here is why the nebula gets so absurdly chilly:
        <br /><br />
        <strong>A giant cosmic blow-dryer:</strong> A dying star at its center blasts gas outward at over
        500,000 km/h. That rapid expansion cools the gas, following the same basic physics as blowing on hot
        soup, only on a nebular scale. <br /><br />
        <strong>Rare to spot, maybe not unique:</strong> Astronomers have not yet caught an exact twin in
        action, though similar freeze-outs could exist elsewhere.
    </p>

    <p><strong>Choose a direction for another rare fact:</strong></p>
    <ul>
        <li>Extreme physics, such as neutron stars or black holes</li>
        <li>Weird chemistry, such as raspberry-scented gas clouds</li>
        <li>Solar system oddities, such as ringed asteroids or quasi-satellites</li>
    </ul>
`;

export const $footerContent = html`
    Following the advent of writing, literate civilizations are termed part of the ancient world, the first of
    which is Sumerian literature of Abu Salabikh (now Southern Iraq) of c. 2600 BCE.[63]
`;

export const $footerNav = html`
    <nav-link link="/privacy">Privacy Policy</nav-link>
    <nav-link link="/terms">Terms of Service</nav-link>
    <nav-link link="/cookies">Cookie Policy</nav-link>
    <nav-link link="/help">Help</nav-link>
`;
