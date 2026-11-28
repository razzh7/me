import type { SVGAttributes } from 'react'

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  size?: number | string
  title?: string
  attrs?: SVGAttributes<SVGSVGElement>
  spin?: boolean
  rotate?: number
}

export default function Icon({ attrs, size, title, spin, rotate, color, children, ...props }: IconProps) {
  const transform = rotate ? `rotate(${rotate}deg)` : ''
  const className = spin
    ? [props.className, 'twist-icon-loading'].filter(Boolean).join(' ')
    : props.className

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      {...attrs}
      {...props}
      className={className}
      style={{ color, msTransform: transform, transform, ...props.style }}
      width={size || '1em'}
      height={size || '1em'}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  )
}
