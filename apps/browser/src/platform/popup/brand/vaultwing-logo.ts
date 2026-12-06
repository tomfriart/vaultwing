import { svg } from "@bitwarden/assets/svg";

/**
 * The Vaultwing wordmark: the Vaultwarden gear as the "V", followed by "aultwing" set the way the
 * Vaultwarden wordmark sets "aultwarden". The gear comes from the Vaultwarden project
 * (https://github.com/dani-garcia/vaultwarden, resources/vaultwarden-icon.svg, AGPL-3.0).
 *
 * It draws in `currentColor`, so it follows the text colour of wherever it is placed. The text
 * keeps a fixed length so the layout holds whichever font is available.
 */
export const VaultwingLogo = svg`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 280" class="tw-fill-current">
    <title>Vaultwing</title>
    <g transform="translate(140 140) scale(2.6)">
      <defs>
        <polygon id="vwl-cog" points="51 0 46 -3 46 3" stroke-linejoin="round" stroke-width="3"/>
        <polygon id="vwl-mount" points="0 -35 7 -42 -7 -42" stroke-linejoin="round" stroke-width="6"/>
        <mask id="vwl-holes" mask-type="alpha" style="mask-type:alpha">
          <path class="tw-fill-current" fill-rule="evenodd" d="M-60-60h120v120h-120zM-3 -40a3 3 0 1 0 6 0a3 3 0 1 0-6 0M35.04 -12.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0M20.51 32.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0M-26.51 32.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0M-41.04 -12.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/>
        </mask>
      </defs>
      <g mask="url(#vwl-holes)" class="tw-fill-current tw-stroke-current">
        <path d="m-31.17-33.81 26.5 74.19h9.35l26.5-74.19h-9.77l-16.73 47.59q-1.66 4.57-2.81 8.62-1.14 3.95-1.87 7.59-.73-3.64-1.87-7.69-1.14-4.05-2.81-8.73l-16.62-47.38z" stroke-width="4.5"/>
        <circle r="43" fill="none" stroke-width="9"/>
        <use href="#vwl-cog" transform="rotate(0)"/><use href="#vwl-cog" transform="rotate(11.25)"/><use href="#vwl-cog" transform="rotate(22.5)"/><use href="#vwl-cog" transform="rotate(33.75)"/><use href="#vwl-cog" transform="rotate(45)"/><use href="#vwl-cog" transform="rotate(56.25)"/><use href="#vwl-cog" transform="rotate(67.5)"/><use href="#vwl-cog" transform="rotate(78.75)"/><use href="#vwl-cog" transform="rotate(90)"/><use href="#vwl-cog" transform="rotate(101.25)"/><use href="#vwl-cog" transform="rotate(112.5)"/><use href="#vwl-cog" transform="rotate(123.75)"/><use href="#vwl-cog" transform="rotate(135)"/><use href="#vwl-cog" transform="rotate(146.25)"/><use href="#vwl-cog" transform="rotate(157.5)"/><use href="#vwl-cog" transform="rotate(168.75)"/><use href="#vwl-cog" transform="rotate(180)"/><use href="#vwl-cog" transform="rotate(191.25)"/><use href="#vwl-cog" transform="rotate(202.5)"/><use href="#vwl-cog" transform="rotate(213.75)"/><use href="#vwl-cog" transform="rotate(225)"/><use href="#vwl-cog" transform="rotate(236.25)"/><use href="#vwl-cog" transform="rotate(247.5)"/><use href="#vwl-cog" transform="rotate(258.75)"/><use href="#vwl-cog" transform="rotate(270)"/><use href="#vwl-cog" transform="rotate(281.25)"/><use href="#vwl-cog" transform="rotate(292.5)"/><use href="#vwl-cog" transform="rotate(303.75)"/><use href="#vwl-cog" transform="rotate(315)"/><use href="#vwl-cog" transform="rotate(326.25)"/><use href="#vwl-cog" transform="rotate(337.5)"/><use href="#vwl-cog" transform="rotate(348.75)"/>
        <use href="#vwl-mount" transform="rotate(0)"/><use href="#vwl-mount" transform="rotate(72)"/><use href="#vwl-mount" transform="rotate(144)"/><use href="#vwl-mount" transform="rotate(216)"/><use href="#vwl-mount" transform="rotate(288)"/>
      </g>
    </g>
    <text x="276" y="214" font-size="200" textLength="890" lengthAdjust="spacing" style="font-family:'Open Sans', var(--font-sans), sans-serif"><tspan font-weight="bold">ault</tspan>wing</text>
  </svg>
`;

/**
 * The Vaultwing wordmark with a beta badge, for prerelease builds. The badge takes its colours
 * from the palette variables, as the beta badge of the logo it replaces does.
 */
export const VaultwingLogoBeta = svg`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1450 280" class="tw-fill-current">
    <title>Vaultwing Beta</title>
    <g transform="translate(140 140) scale(2.6)">
      <defs>
        <polygon id="vwlb-cog" points="51 0 46 -3 46 3" stroke-linejoin="round" stroke-width="3"/>
        <polygon id="vwlb-mount" points="0 -35 7 -42 -7 -42" stroke-linejoin="round" stroke-width="6"/>
        <mask id="vwlb-holes" mask-type="alpha" style="mask-type:alpha">
          <path class="tw-fill-current" fill-rule="evenodd" d="M-60-60h120v120h-120zM-3 -40a3 3 0 1 0 6 0a3 3 0 1 0-6 0M35.04 -12.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0M20.51 32.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0M-26.51 32.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0M-41.04 -12.36a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/>
        </mask>
      </defs>
      <g mask="url(#vwlb-holes)" class="tw-fill-current tw-stroke-current">
        <path d="m-31.17-33.81 26.5 74.19h9.35l26.5-74.19h-9.77l-16.73 47.59q-1.66 4.57-2.81 8.62-1.14 3.95-1.87 7.59-.73-3.64-1.87-7.69-1.14-4.05-2.81-8.73l-16.62-47.38z" stroke-width="4.5"/>
        <circle r="43" fill="none" stroke-width="9"/>
        <use href="#vwlb-cog" transform="rotate(0)"/><use href="#vwlb-cog" transform="rotate(11.25)"/><use href="#vwlb-cog" transform="rotate(22.5)"/><use href="#vwlb-cog" transform="rotate(33.75)"/><use href="#vwlb-cog" transform="rotate(45)"/><use href="#vwlb-cog" transform="rotate(56.25)"/><use href="#vwlb-cog" transform="rotate(67.5)"/><use href="#vwlb-cog" transform="rotate(78.75)"/><use href="#vwlb-cog" transform="rotate(90)"/><use href="#vwlb-cog" transform="rotate(101.25)"/><use href="#vwlb-cog" transform="rotate(112.5)"/><use href="#vwlb-cog" transform="rotate(123.75)"/><use href="#vwlb-cog" transform="rotate(135)"/><use href="#vwlb-cog" transform="rotate(146.25)"/><use href="#vwlb-cog" transform="rotate(157.5)"/><use href="#vwlb-cog" transform="rotate(168.75)"/><use href="#vwlb-cog" transform="rotate(180)"/><use href="#vwlb-cog" transform="rotate(191.25)"/><use href="#vwlb-cog" transform="rotate(202.5)"/><use href="#vwlb-cog" transform="rotate(213.75)"/><use href="#vwlb-cog" transform="rotate(225)"/><use href="#vwlb-cog" transform="rotate(236.25)"/><use href="#vwlb-cog" transform="rotate(247.5)"/><use href="#vwlb-cog" transform="rotate(258.75)"/><use href="#vwlb-cog" transform="rotate(270)"/><use href="#vwlb-cog" transform="rotate(281.25)"/><use href="#vwlb-cog" transform="rotate(292.5)"/><use href="#vwlb-cog" transform="rotate(303.75)"/><use href="#vwlb-cog" transform="rotate(315)"/><use href="#vwlb-cog" transform="rotate(326.25)"/><use href="#vwlb-cog" transform="rotate(337.5)"/><use href="#vwlb-cog" transform="rotate(348.75)"/>
        <use href="#vwlb-mount" transform="rotate(0)"/><use href="#vwlb-mount" transform="rotate(72)"/><use href="#vwlb-mount" transform="rotate(144)"/><use href="#vwlb-mount" transform="rotate(216)"/><use href="#vwlb-mount" transform="rotate(288)"/>
      </g>
    </g>
    <text x="276" y="214" font-size="200" textLength="890" lengthAdjust="spacing" style="font-family:'Open Sans', var(--font-sans), sans-serif"><tspan font-weight="bold">ault</tspan>wing</text>
    <rect x="1190" y="85" width="250" height="110" rx="55" fill="var(--color-orange-200)"/>
    <text x="1315" y="165" text-anchor="middle" font-size="76" font-weight="bold" fill="var(--color-pink-700)" style="font-family:'Open Sans', var(--font-sans), sans-serif">BETA</text>
  </svg>
`;
