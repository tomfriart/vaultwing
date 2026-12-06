import { css } from "@emotion/css";
import { html } from "lit";

import { IconProps } from "../common-types";
import { buildIconColorRule, ruleNames, themes } from "../constants/styles";

/**
 * The brand mark: the Vaultwarden gear (https://github.com/dani-garcia/vaultwarden,
 * resources/vaultwarden-icon.svg, AGPL-3.0). The name is kept so existing callers are unchanged.
 */
export function Shield({ ariaHidden = true, color, theme }: IconProps) {
  const shapeColor = color || themes[theme].brandLogo;

  return html`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-56 -56 112 112"
      fill="none"
      aria-hidden="${ariaHidden}"
    >
      <defs>
        <polygon id="vws-cog" points="51 0 46 -3 46 3" stroke-linejoin="round" stroke-width="3" />
        <polygon
          id="vws-mount"
          points="0 -35 7 -42 -7 -42"
          stroke-linejoin="round"
          stroke-width="6"
        />
        <mask id="vws-holes">
          <rect x="-60" y="-60" width="120" height="120" fill="#fff" />
          <circle cy="-40" r="3" transform="rotate(0)" />
          <circle cy="-40" r="3" transform="rotate(72)" />
          <circle cy="-40" r="3" transform="rotate(144)" />
          <circle cy="-40" r="3" transform="rotate(216)" />
          <circle cy="-40" r="3" transform="rotate(288)" />
        </mask>
      </defs>
      <g
        mask="url(#vws-holes)"
        class=${css(buildIconColorRule(shapeColor, ruleNames.fill), buildIconColorRule(shapeColor, ruleNames.stroke))}
      >
        <path
          d="m-31.17-33.81 26.5 74.19h9.35l26.5-74.19h-9.77l-16.73 47.59q-1.66 4.57-2.81 8.62-1.14 3.95-1.87 7.59-.73-3.64-1.87-7.69-1.14-4.05-2.81-8.73l-16.62-47.38z"
          stroke-width="4.5"
        />
        <circle r="43" fill="none" stroke-width="9" />
        <use href="#vws-cog" transform="rotate(0)" />
        <use href="#vws-cog" transform="rotate(11.25)" />
        <use href="#vws-cog" transform="rotate(22.5)" />
        <use href="#vws-cog" transform="rotate(33.75)" />
        <use href="#vws-cog" transform="rotate(45)" />
        <use href="#vws-cog" transform="rotate(56.25)" />
        <use href="#vws-cog" transform="rotate(67.5)" />
        <use href="#vws-cog" transform="rotate(78.75)" />
        <use href="#vws-cog" transform="rotate(90)" />
        <use href="#vws-cog" transform="rotate(101.25)" />
        <use href="#vws-cog" transform="rotate(112.5)" />
        <use href="#vws-cog" transform="rotate(123.75)" />
        <use href="#vws-cog" transform="rotate(135)" />
        <use href="#vws-cog" transform="rotate(146.25)" />
        <use href="#vws-cog" transform="rotate(157.5)" />
        <use href="#vws-cog" transform="rotate(168.75)" />
        <use href="#vws-cog" transform="rotate(180)" />
        <use href="#vws-cog" transform="rotate(191.25)" />
        <use href="#vws-cog" transform="rotate(202.5)" />
        <use href="#vws-cog" transform="rotate(213.75)" />
        <use href="#vws-cog" transform="rotate(225)" />
        <use href="#vws-cog" transform="rotate(236.25)" />
        <use href="#vws-cog" transform="rotate(247.5)" />
        <use href="#vws-cog" transform="rotate(258.75)" />
        <use href="#vws-cog" transform="rotate(270)" />
        <use href="#vws-cog" transform="rotate(281.25)" />
        <use href="#vws-cog" transform="rotate(292.5)" />
        <use href="#vws-cog" transform="rotate(303.75)" />
        <use href="#vws-cog" transform="rotate(315)" />
        <use href="#vws-cog" transform="rotate(326.25)" />
        <use href="#vws-cog" transform="rotate(337.5)" />
        <use href="#vws-cog" transform="rotate(348.75)" />
        <use href="#vws-mount" transform="rotate(0)" />
        <use href="#vws-mount" transform="rotate(72)" />
        <use href="#vws-mount" transform="rotate(144)" />
        <use href="#vws-mount" transform="rotate(216)" />
        <use href="#vws-mount" transform="rotate(288)" />
      </g>
    </svg>
  `;
}
