import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const SITE_SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 }

type Card = { portrait?: boolean; label: string; title: string; description: string }

export function renderSiteSocialImage({ label, title, description, portrait }: Card) {
  const size = title.length > 60 ? 62 : title.length > 38 ? 74 : 82
  const headline = label === 'Essay' ? title : title.replace('. ', '.\n')
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', width: '100%', height: '100%',
      background: '#fffcf4', color: '#3f6759', fontFamily: 'CardSans',
      padding: '40px 68px 0', borderTop: '14px solid #3f6759',
    }}>
      {portrait ? (
        <div style={{ display: 'flex', flexGrow: 1, alignItems: 'center', justifyContent: 'space-between', paddingBottom: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: 625 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Xaltris" width={176} height={80}
              src={'data:image/png;base64,' + readFileSync(join(process.cwd(), 'src/lib/card-fonts/brand.png')).toString('base64')} />
            <div style={{ display: 'flex', fontFamily: 'CardDisplay', fontSize: 63, letterSpacing: -1.8, lineHeight: 1.12, marginTop: 24, whiteSpace: 'pre-wrap' }}>
              {title.replace(', ', ',\n')}
            </div>
            <div style={{ display: 'flex', marginTop: 22, fontSize: 28, lineHeight: 1.3 }}>{description}</div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Amit Verma" width={336} height={420} style={{ borderRadius: '168px 168px 0 0' }}
            src={'data:image/png;base64,' + readFileSync(join(process.cwd(), 'public/amit-verma.png')).toString('base64')} />
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', fontSize: label.length > 40 ? 21 : 24, letterSpacing: 2, textTransform: 'uppercase', color: '#a53f43' }}>{label}</div>
            {/* Embedded at build time, including in offline builds. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Xaltris" width={176} height={80}
              src={'data:image/png;base64,' + readFileSync(join(process.cwd(), 'src/lib/card-fonts/brand.png')).toString('base64')} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center', paddingBottom: 15 }}>
            <div style={{ display: 'flex', fontFamily: 'CardDisplay', fontSize: size, letterSpacing: -1.8, lineHeight: 1.12, whiteSpace: 'pre-wrap' }}>{headline}</div>
            <div style={{ display: 'flex', marginTop: 26, fontSize: 29, lineHeight: 1.32 }}>{description}</div>
          </div>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 103, borderTop: '2px solid #d9bf69' }}>
        <div style={{ display: 'flex', fontSize: 24, letterSpacing: 2 }}>AMIT VERMA</div>
        <div style={{ display: 'flex', fontSize: 24 }}>xaltris.com</div>
      </div>
    </div>,
    {
      ...SITE_SOCIAL_IMAGE_SIZE,
      fonts: [
        { name: 'CardDisplay', data: readFileSync(join(process.cwd(), 'src/lib/card-fonts/playfair.ttf')) },
        { name: 'CardSans', data: readFileSync(join(process.cwd(), 'src/lib/card-fonts/montserrat.ttf')) },
      ],
    },
  )
}
