# audience cards and overlays

Companies, Brands and Individuals use original pass, stage and doorway artwork. Three desktop columns become one below 480px. Each full card is a real keyboard button with aria-haspopup=dialog. The profile-style panel has an illustration, audience heading, question and two explanatory paragraphs. It contains no employee or client identity.

A native dialog supplies top-layer inertness and focus containment. The about-audience owner uses the existing lockScroll/unlockScroll API. Close, Escape and backdrop pointer dismissal restore the opener. Route unmount releases ownership. Native dialog blocks access to background navigation. If shared menu or contact state changes, audience content closes. Tests exposed delayed native close events during rapid opening, corrected by guarding onClose and adding explicit Escape handling. Final results are in verification/interactions/results.json and accessibility/keyboard.json.
