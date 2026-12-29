"use client"

import { ArrowUpRight } from "lucide-react"

import { RippleButtonShader } from "@/components/ui/ripple-button-shader"

const SURFACE = `
vec3 spectrum(float x) {
  vec3 blue = vec3(.04, .22, 1.0);
  vec3 cyan = vec3(.0, .88, 1.0);
  vec3 green = vec3(.08, 1.0, .2);
  vec3 amber = vec3(1.0, .72, .04);
  vec3 red = vec3(1.0, .12, .06);
  return x < .25 ? mix(blue, cyan, smoothstep(0., .25, x))
    : x < .5 ? mix(cyan, green, smoothstep(.25, .5, x))
    : x < .76 ? mix(green, amber, smoothstep(.5, .76, x))
    : mix(amber, red, smoothstep(.76, 1., x));
}

vec3 surface(vec2 p) {
  float y = p.y / size.y;
  float rim = edge(p);
  vec3 c = mix(vec3(.105), vec3(.012), smoothstep(.02, .82, y));
  // A fine neutral highlight gives the dark face a subtle raised edge.
  c += vec3(.28) * exp(-abs(rim + 1.2) * 1.3) * (1. - smoothstep(.08, .45, y));
  c += vec3(.12) * exp(-abs(rim + 1.5) * 1.2) * smoothstep(.42, .92, y);

  // Keep the spectrum on the lower perimeter, where it reads as a thin accent.
  float lowerEdge = exp(-abs(rim) * 1.15) * smoothstep(.58, .82, y);
  vec3 light = spectrum(clamp(p.x / size.x, 0., 1.));
  c += light * lowerEdge * 1.8;
  c += light * exp(-abs(rim) * .28) * smoothstep(.68, .92, y) * .28;

  float labelMask = label(p);
  vec3 light_wave = vec3(ring(p, 7., 4.));
  light_wave += vec3(.7, .7, .7) * ring(p, 2.);
  light_wave *= mix(1.0, 0.05, labelMask);
  return c + light_wave;
}
`

export function RippleButtonShaderPrism({ onClick }: { onClick?: () => void } = {}) {
  return (
    <RippleButtonShader
      type="button"
      shader={SURFACE}
      labelContrast={false}
      className="ml-auto group h-[52px] w-[172px] max-w-full rounded-full border-0 bg-[#09090a] p-0 text-[15px] font-semibold tracking-tight text-white transition-[filter,transform] duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cc-focus)] active:opacity-100 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[.97]"
      onClick={onClick}
    >
      <span className="flex items-center gap-2 text-white" style={{ color: "#fff" }}>
        Get started
        <ArrowUpRight
          aria-hidden="true"
          size={17}
          strokeWidth={2.4}
          className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </span>
    </RippleButtonShader>
  )
}
