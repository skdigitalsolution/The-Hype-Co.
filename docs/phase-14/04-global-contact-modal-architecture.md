# Global contact modal architecture

RootLayout mounts one native dialog on the homepage and placeholder routes. InteractionProvider holds the open intent, opener and lock ownership. Desktop navigation, the mobile drawer, the FAQ's last answer, the homepage footer and the development CTA all use the same activation function. Explicit direct email and telephone links retain their regular behavior.

The dialog and form remain mounted while the route shell lives. A route transition closes the dialog immediately and releases its own lock. Refresh resets the draft and dialog. Activation adds no history entries. The mobile drawer hands off to the contact owner before its own lock is released, and focus returns to the visible drawer toggle. Focus returns to the opener when available and main content is the fallback.

Outside the new components, the homepage mounts Footer, RootLayout mounts ContactModal, CTA call sites add dialog relationships, the FAQ relabels its enquiry action, the interaction provider owns modal state, the existing smooth-scroll API keeps stable callback identities, and the global reset reserves scrollbar space.
