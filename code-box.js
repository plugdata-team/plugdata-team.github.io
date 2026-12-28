// <code-box label="Pd patch">text</code-box>: a titled code viewer with a Copy button
// With the "copy" attribute, the button copies that instead of the text
// With the "collapsible" attribute, the text is hidden until you click the label
// With "image-width" too, the label and button are a caption for the image above it
// The colours follow the theme of the documentation. The other pages have none, and use the ones after the comma
customElements.define("code-box", class extends HTMLElement {
    constructor() {
        super();
        var root = this.attachShadow({ mode: "open" });
        root.innerHTML = `<style>
            :host { display: block; border: 1px solid var(--sl-color-hairline, hsl(220 14% 90%)); border-radius: 12px; background: var(--sl-color-bg, hsl(0 0% 98%)); overflow: hidden; text-align: left; }
            div { display: flex; justify-content: space-between; align-items: center; padding: 6px 8px 6px 16px; border-bottom: 1px solid var(--sl-color-hairline, hsl(220 14% 90%));
                  font: 12px/1.5 "Inter", system-ui, sans-serif; color: var(--sl-color-gray-3, hsl(220 10% 44%)); }
            button { border: 0; border-radius: 6px; padding: 3px 10px; background: none; color: inherit; font: inherit; cursor: pointer; }
            button:hover { background: var(--sl-color-gray-6, hsl(220 14% 93%)); color: var(--sl-color-white, hsl(220 18% 14%)); }
            :host([collapsible]) div { justify-content: flex-start; gap: 4px; padding: 4px; }
            :host([collapsible]) div > button { color: var(--sl-color-accent-high, hsl(212 80% 34%)); font-weight: 500; }
            :host([collapsible]:not([open])) { width: fit-content; border-radius: 10px; }
            :host([collapsible]:not([open])) div { border-bottom: 0; }
            :host([collapsible]:not([open])) pre { display: none; }
            span button::before { content: ""; display: inline-block; width: 4px; height: 4px; margin: 0 8px 2px 0;
                                  border: solid; border-width: 0 1.5px 1.5px 0; transform: rotate(-45deg); }
            :host([open]) span button::before { transform: rotate(45deg); }
            :host([image-width][collapsible]) { width: auto; border: 0; border-radius: 0; background: none; overflow: visible; }
            :host([image-width]) div { max-width: var(--image-width); box-sizing: border-box; padding: 0 12px; border: 0; justify-content: space-between; white-space: nowrap; }
            :host([image-width]) button { padding: 4px 0; background: none; }
            :host([image-width]) pre { margin-top: 4px; border: 1px solid var(--sl-color-hairline, hsl(220 14% 90%)); border-radius: 12px; background: var(--sl-color-bg, hsl(0 0% 98%)); }
            pre { margin: 0; padding: 16px; max-height: 260px; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere;
                  font: 12px/1.8 "JetBrains Mono", ui-monospace, Menlo, monospace; color: color-mix(in srgb, var(--sl-color-white, hsl(220 18% 14%)) 85%, transparent); }
        </style><div><span></span><button type="button">Copy</button></div><pre><slot></slot></pre>`;
        var button = root.querySelector("button");
        button.addEventListener("click", () => navigator.clipboard.writeText(this.getAttribute("copy") ?? this.textContent).then(() => {
            button.textContent = "Copied!";
            setTimeout(() => button.textContent = "Copy", 1500);
        }));
    }

    connectedCallback() {
        var label = this.shadowRoot.querySelector("span");
        label.textContent = this.getAttribute("label");
        if (!this.hasAttribute("collapsible")) return;
        var width = this.getAttribute("image-width");
        if (width) this.style.setProperty("--image-width", `${width}px`);
        var toggle = document.createElement("button");
        toggle.type = "button";
        toggle.textContent = label.textContent;
        toggle.setAttribute("aria-expanded", this.hasAttribute("open"));
        toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", this.toggleAttribute("open")));
        label.replaceChildren(toggle);
    }
});
