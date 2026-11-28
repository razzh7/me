import Icon, { type IconProps } from './icon'

export default function TiChevronLeft(props: IconProps) {
  return (
    <Icon attrs={{ "viewBox":"0 0 24 24" }} {...props}>
      <path {...{ "fill":"currentColor","d":"m15.914 17.5l-5.5-5.5l5.5-5.5L14.5 5.086L7.586 12l6.914 6.914z" }} />
    </Icon>
  )
}
