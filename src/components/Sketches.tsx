// The four corner sketches are decorative. All lettering, paths and moving
// parts share the site's accent palette and scale with the illustration.
function Plot() {
  return (
    <svg viewBox="0 0 200 170" className="plot">
      <g transform="rotate(-10 100 85)">
        <g className="fine">
          <path d="M32 17v122h151m-156-115 5-9 5 9m138 110 9 5-9 5" />
          <path d="M25 139h7v9m22-9v4m23-4v4m23-4v4m23-4v4m23-4v4M28 116h4m-4-23h4m-4-23h4m-4-23h4" />
        </g>
        <path className="guide" d="M33 54h39v85m-39-34h89v34m-89-99h130v99" />
        <path className="curve" d="M32 127C51 121 48 54 72 54s28 51 50 51c23 0 26-44 41-65l10-12" pathLength="1" />
        <g className="points">
          <circle cx="72" cy="54" r="4.4" />
          <circle cx="122" cy="105" r="4.4" />
          <circle cx="163" cy="40" r="4.4" />
        </g>
        <text x="49" y="28">f(x)</text>
        <text x="170" y="157">x</text>
      </g>
    </svg>
  );
}

function Satellite() {
  return (
    <svg viewBox="0 0 260 218" className="satellite">
      <defs>
        <g id="panel">
          <path className="tint" d="M0 0h72v54H0z" />
          <path className="fine" d="M5 5h62v44H5zM5 20h62M5 34h62M20 5v44M36 5v44M52 5v44" />
          <path d="m0 54 4 4h72l-4-4m4 4V4l-4-4" />
        </g>
      </defs>
      <g transform="rotate(26 130 109)">
        <path className="fine" d="M81 115h100m-100 6h99" />
        <use href="#panel" transform="translate(8 90) skewX(-11)" />
        <use href="#panel" transform="translate(183 90) skewX(-11)" />
        <path className="tint" d="M97 95h50v51H97zM147 95l12-12v50l-12 13zM97 95l12-12h50l-12 12z" />
        <path className="fine" d="M103 101h38v39h-38zM152 102l4-4m-4 10 4-4m-4 10 4-4m-4 10 4-4M107 133h14" />
        <circle cx="122" cy="117" r="8" />
        <circle className="signal" cx="133" cy="133" r="2" />
        <path className="tint" d="M114 146v11h17v-11m-20 11h23l4 7h-31zM123 89V75h11v14z" />
        <g transform="rotate(26 130 77)">
          <path className="tint" d="M97 48c9 39 55 39 65 0z" />
          <path d="m119 48 11-16 10 16m-10-16v16" />
          <circle className="signal" cx="130" cy="31" r="3" />
          <g className="radio">
            <path d="M121 22q9-8 18 0" />
            <path d="M114 15q16-14 32 0" />
            <path d="M107 8q23-20 46 0" />
          </g>
        </g>
      </g>
      <path className="guide trajectory" d="M108 153C93 196 40 200 29 174c-12-29 38-27 36 7C63 205 49 215 19 221" />
    </svg>
  );
}

function Terminal() {
  return (
    <svg viewBox="0 0 188 155" className="terminal">
      <g transform="rotate(11 94 77)">
        <rect x="25" y="30" width="135" height="95" rx="9" className="tint" />
        <rect x="31" y="24" width="135" height="95" rx="9" className="tint" />
        <path d="M31 45h135" />
        <g className="points">
          <circle cx="43" cy="35" r="2" />
          <circle cx="52" cy="35" r="2" />
          <circle cx="61" cy="35" r="2" />
        </g>
        <path className="code-symbol" d="m77 67-18 14 18 14m43-28 18 14-18 14m-15-35-14 42" />
        <path className="guide" d="M149 35h6" />
      </g>
    </svg>
  );
}

function Network() {
  const nodes = [[34, 83], [79, 29], [113, 91], [162, 46], [161, 139], [69, 154]];
  return (
    <svg viewBox="0 0 200 188" className="network">
      <g transform="rotate(9 100 94)">
        <path className="guide" d="M79 29l-10 125 93-108m-128 37 127 56" />
        <path className="edges" d="m34 83 45-54 83 17-1 93-92 15-35-71 79 8 49-45M79 29l34 62 48 48m-92 15 44-63" />
        {nodes.map(([x, y], index) => (
          <g key={index} transform={'translate(' + x + ' ' + y + ')'}>
            <circle r={index === 2 ? 13 : 9} className="tint" />
            <circle r={index === 2 ? 6 : 3.5} className="points" />
          </g>
        ))}
        <circle r="20" cx="113" cy="91" className="pulse" />
      </g>
    </svg>
  );
}

export default function Sketches() {
  return (
    <>
      <div className="sketch upper-left"><Plot /></div>
      <div className="sketch upper-right"><Satellite /></div>
      <div className="sketch lower-left"><Terminal /></div>
      <div className="sketch lower-right"><Network /></div>
      <i className="spark" /><i className="spark" /><i className="spark" /><i className="spark" />
    </>
  );
}
