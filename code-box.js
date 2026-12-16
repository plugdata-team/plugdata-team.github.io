// <code-box label="Pd patch">text</code-box>: a titled code viewer with a Copy button
customElements.define("code-box", class extends HTMLElement {
    constructor() {
        super();
        var root = this.attachShadow({ mode: "open" });
        root.innerHTML = `<style>
            :host { display: block; border: 1px solid hsl(220 14% 90%); border-radius: 12px; background: hsl(0 0% 98%); overflow: hidden; text-align: left; }
            div { display: flex; justify-content: space-between; align-items: center; padding: 6px 8px 6px 16px; border-bottom: 1px solid hsl(220 14% 90%);
                  font: 12px/1.5 "Inter", system-ui, sans-serif; color: hsl(220 10% 44%); }
            button { border: 0; border-radius: 6px; padding: 3px 10px; background: none; color: inherit; font: inherit; cursor: pointer; }
            button:hover { background: hsl(220 14% 93%); color: hsl(220 18% 14%); }
            pre { margin: 0; padding: 16px; max-height: 260px; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere;
                  font: 12px/1.8 "JetBrains Mono", ui-monospace, Menlo, monospace; color: hsl(220 18% 14% / .85); }
        </style><div><span></span><button type="button">Copy</button></div><pre><slot></slot></pre>`;
        var button = root.querySelector("button");
        button.addEventListener("click", () => navigator.clipboard.writeText(this.textContent).then(() => {
            button.textContent = "Copied!";
            setTimeout(() => button.textContent = "Copy", 1500);
        }));
    }

    connectedCallback() {
        this.shadowRoot.querySelector("span").textContent = this.getAttribute("label");
    }
});
