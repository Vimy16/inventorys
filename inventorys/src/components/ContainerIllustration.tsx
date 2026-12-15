import type { ContainerType } from '../models/inventory'

type ContainerIllustrationProps = {
  type: ContainerType
  className?: string
}

export function ContainerIllustration({ type, className = '' }: ContainerIllustrationProps) {
  return (
    <svg
      className={`container-illustration type-${type.toLowerCase()} ${className}`}
      viewBox="0 0 240 160"
      fill="none"
      role="img"
      aria-label={`${type} illustration`}
    >
      <ellipse className="illustration-shadow" cx="120" cy="145" rx="74" ry="8" />
      {type === 'Box' && (
        <g className="illustration-lines" strokeWidth="2">
          <path className="illustration-box-left-face" d="M56 61 120 89v51l-64-28V61Z" />
          <path className="illustration-box-right-face" d="m120 89 64-28v51l-64 28V89Z" />
          <path className="illustration-box-top-face" d="M120 34 56 61l64 28 64-28-64-27Z" />
          <path className="illustration-lid" d="m56 61 64 28 64-28M56 112l64 28 64-28M120 89v51M88 47l64 28" />
          <path className="illustration-tape" d="M88 75 152 48l7 3-63 28-8-4Z" />
          <path className="illustration-label" d="m88 101 20 9v14l-20-9v-14Z" />
        </g>
      )}
      {type === 'Drawer' && (
        <g className="illustration-lines" strokeWidth="2">
          <path className="illustration-main" d="M66 43h108v91H66z" />
          <path className="illustration-top" d="M58 37h124v12H58z" />
          <path className="illustration-detail" d="M68 76h104M68 104h104" />
          <path className="illustration-handle" d="M108 64h24v4h-24zM108 92h24v4h-24zM108 120h24v4h-24z" />
          <path className="illustration-detail" d="M79 134v7m82-7v7" />
        </g>
      )}
      {type === 'Shelf' && (
        <g className="illustration-lines" strokeWidth="2">
          <path className="illustration-frame" d="M66 35h108v101H66z" />
          <path className="illustration-shelf" d="M66 67h108M66 101h108" />
          <path className="illustration-book" d="M77 46h13v20H77zM94 42h12v24H94zM79 75h25v25H79z" />
          <path className="illustration-box" d="M116 47h45v19h-45zM117 77h43v23h-43zM79 108h81v24H79z" />
          <path className="illustration-label" d="M126 84h17v8h-17zM111 116h17v8h-17z" />
        </g>
      )}
      {type === 'Bag' && (
        <g className="illustration-lines" strokeWidth="2">
          <path className="illustration-bag-handle" d="M96 72V55c0-12 9-20 24-20s24 8 24 20v17" />
          <path className="illustration-bag-strap" d="M58 84c-8 2-13 9-14 18l-2 13c-1 6 3 10 9 10h8m125-41c8 2 13 9 14 18l2 13c1 6-3 10-9 10h-8" />
          <path className="illustration-bag-body" d="M69 70h102c10 0 17 7 20 17l10 32c3 9-4 17-14 17H53c-10 0-17-8-14-17l10-32c3-10 10-17 20-17Z" />
          <path className="illustration-bag-top" d="M67 79c15-9 32-13 53-13s38 4 53 13l-4 13H71l-4-13Z" />
          <path className="illustration-bag-seam" d="M67 80 57 128m116-48 10 48" />
          <path className="illustration-bag-pocket" d="M80 99h80c3 0 5 2 5 5v21H75v-21c0-3 2-5 5-5Z" />
          <path className="illustration-bag-zipper" d="M81 99h78m-39 4v4" />
          <path className="illustration-bag-label" d="M111 111h18v7h-18z" />
        </g>
      )}
      {type === 'Fridge' && (
        <g className="illustration-lines" strokeWidth="2">
          <path className="illustration-main" d="M75 26h90v110H75z" />
          <path className="illustration-detail" d="M76 65h88" />
          <path className="illustration-handle" d="M151 40v16m0 19v48" />
          <path className="illustration-detail" d="M87 136v5m66-5v5" />
          <path className="illustration-label" d="M89 39h27v15H89z" />
        </g>
      )}
    </svg>
  )
}
