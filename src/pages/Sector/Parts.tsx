import { Link } from 'react-router-dom'
import type { Cell, Icon } from '../../components/sectors/types'

/** L'icône d'un secteur, dans sa pastille. */
export function SecIcon({ icon }: { icon: Icon }) {
  return (
    <span className="sec-av">
      <span>
        {'src' in icon ? (
          <img className="pxsvg" src={icon.src} alt="" style={{ width: '100%', height: '100%' }} />
        ) : (
          <svg
            viewBox="-1 -1 16 16"
            width="100%"
            height="100%"
            shapeRendering="crispEdges"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="-1" y="-1" width="16" height="16" fill={icon.bg} />
            {icon.px.map(([x, y, w, h, f], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} fill={f} />
            ))}
          </svg>
        )}
      </span>
    </span>
  )
}

export const Globe = () => (
  <svg
    className="c-ic"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="9" cy="9" r="7.4" stroke="#77776F" strokeWidth="1.2" />
    <path
      d="M1.6 9H16.4M9 1.6C11 3.6 11.9 6.2 11.9 9C11.9 11.8 11 14.4 9 16.4M9 1.6C7 3.6 6.1 6.2 6.1 9C6.1 11.8 7 14.4 9 16.4"
      stroke="#77776F"
      strokeWidth="1.2"
    />
  </svg>
)

export const Plus = ({ open = false }: { open?: boolean }) => (
  <svg
    className="plus"
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={open ? 'M0 6H12' : 'M6 0V12M0 6H12'} stroke="currentColor" strokeWidth="1.2" />
  </svg>
)

/** L'écran d'exemple d'une case de « Ce qu'on livre ». */
export function CellUi({ c }: { c: Cell }) {
  switch (c.kind) {
    case 'list':
      return (
        <div className="ul">
          <div className="ul-h">{c.h}</div>
          {c.rows.map(([a, b]) => (
            <div className="ul-r" key={a}>
              <i className="sq sq-ok" />
              <span>{a}</span>
              <b>{b}</b>
            </div>
          ))}
        </div>
      )
    case 'form':
      return (
        <div className="uf">
          <div className="ul-h">{c.h}</div>
          <div className="uf-g">
            {c.fields.map(([a, b], i) => (
              <label className={i === 0 ? 'fld fld-f' : 'fld'} key={a}>
                <span>{a}</span>
                <b>{b}</b>
              </label>
            ))}
          </div>
          <div className="shop-cta">{c.cta}</div>
        </div>
      )
    case 'slots':
      return (
        <div className="ui-sl">
          <div className="ul-h">{c.h}</div>
          <div className="rs-s sl-g">
            {c.slots.map(([t, s]) => (
              <span className={s} key={t}>
                {t}
              </span>
            ))}
          </div>
          <div className="shop-cta">{c.cta}</div>
        </div>
      )
    case 'gbp':
      return (
        <div className="gbp">
          <div className="gbp-n">{c.n}</div>
          <div className="gbp-m">{c.m}</div>
          <div className="gbp-b">
            <span>Itinéraire</span>
            <span>Appeler</span>
            <span>Site web</span>
          </div>
        </div>
      )
    case 'serp':
      return (
        <div className="serp u-bare">
          <div className="serp-q">
            <Globe />
            <span>{c.q}</span>
          </div>
          <div className="serp-r">
            <span className="serp-u">{c.u}</span>
            <b>{c.title}</b>
            <span className="serp-d">{c.desc}</span>
          </div>
        </div>
      )
  }
}

/** « Les autres secteurs » : un anneau de pastilles. */
export function OthersRing({
  list,
  mobile,
}: {
  list: { key: string; name: string; path: string; icon: Icon }[]
  mobile: boolean
}) {
  return (
    <div className={mobile ? 'sec-ring sx-others mo-sec-ring' : 'sec-ring sx-others'}>
      {list.map((s) => (
        <Link to={s.path} className="sec-st" data-sector={s.key} role="link" tabIndex={0} key={s.key}>
          <SecIcon icon={s.icon} />
          <b>{s.name}</b>
        </Link>
      ))}
    </div>
  )
}
