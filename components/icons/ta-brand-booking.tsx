import Icon, { type IconProps } from './icon'

export default function TaBrandBooking(props: IconProps) {
  return (
    <Icon attrs={{ "viewBox":"0 0 24 24" }} {...props}>
      <g {...{ "fill":"none","stroke":"currentColor","strokeLinecap":"round","strokeLinejoin":"round","strokeWidth":"2" }}>
        <path {...{ "d":"M4 18V8.5A4.5 4.5 0 0 1 8.5 4h7A4.5 4.5 0 0 1 20 8.5v7a4.5 4.5 0 0 1-4.5 4.5H6a2 2 0 0 1-2-2" }} />
        <path {...{ "d":"M8 12h3.5a2 2 0 1 1 0 4H8V9a1 1 0 0 1 1-1h1.5a2 2 0 1 1 0 4H9m7 4h.01" }} />
      </g>
    </Icon>
  )
}
