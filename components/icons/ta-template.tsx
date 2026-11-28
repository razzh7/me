import Icon, { type IconProps } from './icon'

export default function TaTemplate(props: IconProps) {
  return (
    <Icon attrs={{ "viewBox":"0 0 24 24" }} {...props}>
      <path {...{ "fill":"none","stroke":"currentColor","strokeLinecap":"round","strokeLinejoin":"round","strokeWidth":"2","d":"M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm0 8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zm10-1h6m-6 4h6m-6 4h6" }} />
    </Icon>
  )
}
