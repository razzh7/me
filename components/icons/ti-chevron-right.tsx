import Icon, { type IconProps } from './icon'

export default function TiChevronRight(props: IconProps) {
  return (
    <Icon attrs={{ "viewBox":"0 0 24 24" }} {...props}>
      <path {...{ "fill":"currentColor","d":"m8.086 17.5l5.5-5.5l-5.5-5.5L9.5 5.086L16.414 12L9.5 18.914z" }} />
    </Icon>
  )
}
