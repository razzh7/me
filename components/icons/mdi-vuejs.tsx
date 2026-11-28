import Icon, { type IconProps } from './icon'

export default function MdiVuejs(props: IconProps) {
  return (
    <Icon attrs={{ "viewBox":"0 0 24 24" }} {...props}>
      <path {...{ "fill":"currentColor","d":"M2 3h3.5L12 15l6.5-12H22L12 21zm4.5 0h3L12 7.58L14.5 3h3L12 13.08z" }} />
    </Icon>
  )
}
