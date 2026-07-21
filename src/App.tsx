import Deck from './deck/Deck';
import Slide from './deck/Slide';
import Build from './deck/Build';
import Reveal from './deck/Reveal';
import BigNumber from './components/BigNumber';
import CountUp from './components/CountUp';
import Split from './components/Split';
import Steps from './components/Steps';
import Comparison from './components/Comparison';
import { DonutChart } from './components/Charts';
import Cover from './components/Cover';
import './styles/report.css';

const panel: React.CSSProperties = {
  padding: 'clamp(18px, 3vw, 34px)',
  borderRadius: 'var(--radius-lg)',
  background: 'var(--surface)',
  border: '1px solid var(--hair)',
  boxShadow: 'var(--shadow)',
};

const wialonProtocols = [
  ['Iron Tracking', 'Completado', '27', '411'],
  ['Fourkites REST', 'En proceso', '2', '181'],
  ['UNIGIS', 'Completado', '2', '87'],
  ['GPFleet', 'Completado', '1', '47'],
  ['kronh', 'Completado', '1', '7'],
  ['Blac Solutions', 'Completado', '0', '0'],
];

const alphaProtocols = [
  ['GLMS', 'Pendiente', '1', '30'],
  ['SIS', 'Pendiente', '1', '24'],
  ['AltoMovUp', 'En proceso', '1', '18'],
  ['Skyangel', 'Completado', '1', '8'],
  ['Outbound Universal REST', 'Pendiente', '1', '5'],
  ['ILSP', 'Pendiente', '0', '0'],
];

const protocolData = [
  { label: 'Iron Tracking', value: 411 },
  { label: 'Fourkites REST', value: 181 },
  { label: 'UNIGIS', value: 87 },
  { label: 'GPFleet', value: 47 },
  { label: 'GLMS', value: 30 },
];

type ReportTableProps = {
  columns: string[];
  rows: string[][];
  highlightCol?: number;
  caption: string;
};

function ResponsiveReportTable({
  columns,
  rows,
  highlightCol,
  caption,
}: ReportTableProps) {
  const columnTemplate =
    columns.length === 5
      ? 'minmax(210px, 1.8fr) repeat(4, minmax(92px, 1fr))'
      : 'minmax(170px, 1.35fr) repeat(3, minmax(108px, 1fr))';

  return (
    <div className="report-wrap">
      <div className="report-grid">
        <div
          className="report-row report-head"
          style={{ '--report-cols': columnTemplate } as React.CSSProperties}
        >
          {columns.map((column, index) => (
            <div
              key={column}
              className={index === highlightCol ? 'report-cell report-highlight' : 'report-cell'}
            >
              {column}
            </div>
          ))}
        </div>
        {rows.map((row) => (
          <div
            key={row.join('|')}
            className="report-row"
            style={{ '--report-cols': columnTemplate } as React.CSSProperties}
          >
            {row.map((value, index) => (
              <div
                key={`${columns[index]}-${value}`}
                data-label={columns[index]}
                className={index === highlightCol ? 'report-cell report-highlight' : 'report-cell'}
              >
                {value}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="foot report-caption">{caption}</p>
    </div>
  );
}

type RepeaterOverviewProps = {
  order: string;
  name: string;
  totalUnits: number;
  totalAccounts: number;
  completed: { value: number; share: string };
  inProcess: { value: number; share: string };
  pending: { value: number; share: string };
  protocols: string[][];
};

function RepeaterOverview({
  order,
  name,
  totalUnits,
  totalAccounts,
  completed,
  inProcess,
  pending,
  protocols,
}: RepeaterOverviewProps) {
  return (
    <Slide
      center
      nav={name}
      notes={`Este slide usa únicamente la vista Protocolos filtrada por el repetidor ${name}.`}
    >
      <Reveal>
        <div className="kicker" style={{ marginBottom: 10 }}>
          Repetidor {order}
        </div>
        <h2
          className="headline"
          style={{
            fontSize: 'clamp(30px, 4.6vw, 56px)',
            marginInline: 'auto',
            marginBottom: 8,
          }}
        >
          <span className="accent-text">{name}</span> concentra {totalUnits}{' '}
          unidades-protocolo.
        </h2>
        <p className="foot" style={{ margin: '0 auto 16px' }}>
          6 protocolos · {totalAccounts} cuentas vinculadas
        </p>
      </Reveal>

      <Reveal style={{ width: '100%' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            justifyContent: 'center',
            width: 'min(100%, 900px)',
            margin: '0 auto 14px',
          }}
        >
          {[
            ['Completado', completed.value, completed.share],
            ['En proceso', inProcess.value, inProcess.share],
            ['Pendiente', pending.value, pending.share],
          ].map(([label, value, share]) => (
            <div
              key={String(label)}
              style={{
                flex: '1 1 150px',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface)',
                border: '1px solid var(--hair)',
                textAlign: 'center',
              }}
            >
              <strong
                style={{
                  display: 'block',
                  color: label === 'Completado' ? 'var(--primary)' : 'var(--fg)',
                  fontSize: 'clamp(22px, 3vw, 34px)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {value}
              </strong>
              <span style={{ color: 'var(--fg-muted)', fontSize: 12 }}>
                {label} · {share}
              </span>
            </div>
          ))}
        </div>
        <ResponsiveReportTable
          columns={['Protocolo', 'Estado', 'Cuentas', 'Unidades']}
          rows={protocols}
          highlightCol={3}
          caption={`Fuente: vista Protocolos · Repetidor ${name}`}
        />
      </Reveal>
    </Slide>
  );
}

function StatusPanel() {
  return (
    <div
      style={{
        ...panel,
        width: 'min(92%, 520px)',
        display: 'grid',
        gap: 'clamp(18px, 3vh, 28px)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <DonutChart value={68.5} label="Completado" size={190} />
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        {[
          ['Completado', '560', '68.5%'],
          ['En proceso', '199', '24.3%'],
          ['Pendiente', '59', '7.2%'],
        ].map(([label, value, share], index) => (
          <div
            key={label}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto auto',
              gap: 14,
              alignItems: 'center',
              paddingTop: index === 0 ? 0 : 12,
              borderTop: index === 0 ? 'none' : '1px solid var(--hair-2)',
            }}
          >
            <span style={{ color: 'var(--fg-muted)' }}>{label}</span>
            <strong style={{ fontVariantNumeric: 'tabular-nums' }}>{value}</strong>
            <span
              style={{
                minWidth: 58,
                textAlign: 'right',
                color: index === 0 ? 'var(--primary)' : 'var(--fg-faint)',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {share}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProtocolPortfolio() {
  const max = protocolData[0].value;
  return (
    <div style={{ ...panel, width: 'min(100%, 900px)' }}>
      <div style={{ display: 'grid', gap: 'clamp(12px, 2vh, 18px)' }}>
        {protocolData.map((item) => (
          <div
            key={item.label}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(112px, 0.8fr) minmax(120px, 3fr) 54px',
              gap: 'clamp(10px, 2vw, 18px)',
              alignItems: 'center',
            }}
          >
            <span style={{ color: 'var(--fg-muted)', fontSize: 14 }}>{item.label}</span>
            <div
              style={{
                height: 12,
                overflow: 'hidden',
                borderRadius: 999,
                background: 'var(--surface-2)',
              }}
            >
              <div
                style={{
                  width: `${(item.value / max) * 100}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: 'var(--accent)',
                  boxShadow: 'var(--glow)',
                }}
              />
            </div>
            <strong style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              {item.value}
            </strong>
          </div>
        ))}
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 8,
          marginTop: 'clamp(18px, 3vh, 26px)',
          paddingTop: 18,
          borderTop: '1px solid var(--hair-2)',
        }}
      >
        {[
          'SIS · 24',
          'AltoMovUp · 18',
          'Skyangel · 8',
          'kronh · 7',
          'Outbound REST · 5',
          'Blac Solutions · 0',
          'ILSP · 0',
        ].map((item) => (
          <span
            key={item}
            style={{
              padding: '7px 11px',
              borderRadius: 999,
              background: 'var(--surface-2)',
              color: 'var(--fg-muted)',
              fontSize: 13,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Deck>
      <Cover
        nav="Inicio"
        notes="Abrir con el objetivo del reporte: mostrar el avance de migración y los frentes que requieren seguimiento en Wialon y Alpha."
        kicker="Tracker México GPS"
        title={
          <>
            Monitoreo de <span className="accent-text">migración de protocolos</span>
          </>
        }
        subtitle="Comparativa Wialon vs. Alpha · avance, pendientes y seguimiento por cliente."
        foot="Reporte ejecutivo · julio de 2026"
      />

      <RepeaterOverview
        order="01 / 02"
        name="Wialon"
        totalUnits={733}
        totalAccounts={33}
        completed={{ value: 552, share: '75.3%' }}
        inProcess={{ value: 181, share: '24.7%' }}
        pending={{ value: 0, share: '0%' }}
        protocols={wialonProtocols}
      />

      <RepeaterOverview
        order="02 / 02"
        name="Alpha"
        totalUnits={85}
        totalAccounts={5}
        completed={{ value: 8, share: '9.4%' }}
        inProcess={{ value: 18, share: '21.2%' }}
        pending={{ value: 59, share: '69.4%' }}
        protocols={alphaProtocols}
      />

      <BigNumber
        nav="Total"
        notes="Este total proviene exclusivamente de la vista Protocolos: 733 Wialon más 85 Alpha."
        kicker="Resumen general"
        value={<CountUp to={818} />}
        caption="unidades-protocolo en 12 protocolos y 38 cuentas."
        foot="733 Wialon + 85 Alpha · Fuente: vista Protocolos"
      />

      <Split
        nav="Estado"
        notes="Los totales por estado suman 818: 560 completados, 199 en proceso y 59 pendientes."
        kicker="Estado consolidado"
        title={
          <>
            El <span className="accent-text">68.5%</span> del volumen está completado.
          </>
        }
        body="560 unidades-protocolo están completadas. Quedan 199 en proceso y 59 pendientes."
        media={<StatusPanel />}
      />

      <Slide
        center
        nav="Comparativa"
        notes="Comparar tanto volumen como mezcla de estado. Wialon concentra más volumen; Alpha concentra el pendiente."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 12 }}>
            Wialon vs. Alpha
          </div>
          <h2
            className="headline"
            style={{ marginInline: 'auto', marginBottom: 'clamp(20px, 3vh, 30px)' }}
          >
            Dos repetidores, dos perfiles de avance.
          </h2>
        </Reveal>
        <Reveal style={{ width: '100%' }}>
          <div style={{ width: 'min(100%, 900px)', marginInline: 'auto' }}>
            <Comparison
              cols={['', 'Wialon', 'Alpha']}
              highlight={0}
              rows={[
                { label: 'Protocolos', values: ['6', '6'] },
                { label: 'Cuentas', values: ['33', '5'] },
                { label: 'Unidades-protocolo', values: ['733', '85'] },
                { label: 'Completado', values: ['552 · 75.3%', '8 · 9.4%'] },
                { label: 'En proceso', values: ['181 · 24.7%', '18 · 21.2%'] },
                { label: 'Pendiente', values: ['0 · 0%', '59 · 69.4%'] },
              ]}
            />
          </div>
        </Reveal>
      </Slide>

      <Slide
        center
        nav="Concentración"
        notes="Iron Tracking, Fourkites y UNIGIS explican 83% del volumen total del resumen."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 12 }}>
            Portafolio completo
          </div>
          <h2
            className="headline"
            style={{ marginInline: 'auto', marginBottom: 'clamp(22px, 4vh, 36px)' }}
          >
            Tres protocolos concentran el 83%.
          </h2>
        </Reveal>
        <Reveal style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <ProtocolPortfolio />
        </Reveal>
        <p className="foot" style={{ margin: '16px auto 0' }}>
          Iron Tracking, Fourkites REST y UNIGIS suman 679 de 818 unidades-protocolo.
        </p>
      </Slide>

      <Slide
        center
        nav="Detalle abierto"
        notes="Esta slide usa exclusivamente la vista Unidades por Cliente y Protocolo filtrada por En Migración y Pendiente. No sustituye los totales de la vista resumen."
      >
        <Reveal style={{ width: '100%', textAlign: 'center' }}>
          <div className="kicker" style={{ marginBottom: 12 }}>
            Seguimiento por cliente
          </div>
          <h2
            className="headline"
            style={{
              marginInline: 'auto',
              marginBottom: 'clamp(18px, 3vh, 28px)',
              textAlign: 'center',
            }}
          >
            Registros en migración y pendientes.
          </h2>
        </Reveal>
        <Reveal style={{ width: '100%' }}>
          <ResponsiveReportTable
            columns={['Cliente', 'Protocolo', 'Estado', 'Unidades']}
            rows={[
              ['Transportes y Maniobras Silva', 'Fourkites REST', 'En migración', '107'],
              [
                'Transportes Caballero e Hijos SA de CV',
                'Fourkites REST',
                'En migración',
                '74',
              ],
              ['Transportes Reyza', 'AltoMovUp', 'En migración', '18'],
              [
                'Manuel Apolinar Rodriguez Hernandez',
                'Skyangel',
                'En migración',
                '8',
              ],
              ['Comercializadora Merc', 'GLMS', 'Pendiente', '30'],
              ['Transportes Logisticos Ramirez', 'SIS', 'Pendiente', '24'],
            ]}
            highlightCol={3}
            caption="Fuente: Unidades por Cliente y Protocolo · filtros En Migración y Pendiente."
          />
        </Reveal>
      </Slide>

      <Slide center nav="Plan" notes="Asignar un responsable y una fecha a cada frente.">
        <Reveal style={{ width: '100%', textAlign: 'center' }}>
          <div className="kicker" style={{ marginBottom: 12 }}>
            Plan de cierre
          </div>
          <h2
            className="headline"
            style={{ marginInline: 'auto', marginBottom: 'clamp(22px, 4vh, 38px)' }}
          >
            Tres movimientos para cerrar 258 unidades abiertas.
          </h2>
        </Reveal>
        <Reveal style={{ width: 'min(100%, 1050px)', marginInline: 'auto' }}>
          <Steps
            items={[
              {
                title: 'Cerrar Fourkites',
                body: 'Completar las 181 unidades Wialon que siguen en proceso.',
              },
              {
                title: 'Completar Alpha',
                body: 'Finalizar las 18 unidades de AltoMovUp que están en proceso.',
              },
              {
                title: 'Resolver pendientes',
                body: 'Migrar 59 unidades de GLMS, SIS y Outbound Universal REST.',
              },
            ]}
          />
        </Reveal>
      </Slide>

      <Slide
        center
        nav="Decisión"
        notes="Cerrar con responsables y fechas para las unidades en proceso y pendientes."
      >
        <Reveal style={{ width: '100%', textAlign: 'center' }}>
          <div className="kicker" style={{ marginBottom: 16, textAlign: 'center' }}>
            Decisión requerida
          </div>
          <h2
            className="display"
            style={{
              maxWidth: 1050,
              marginInline: 'auto',
              textAlign: 'center',
              fontSize: 'clamp(38px, 5.8vw, 76px)',
              lineHeight: 0.98,
            }}
          >
            Cerrar <span className="accent-text">258</span> unidades abiertas.
          </h2>
        </Reveal>
        <Build at={1}>
          <div style={{ width: '100%', textAlign: 'center' }}>
            <p
              className="subhead"
              style={{ margin: '18px auto 0', maxWidth: 880, textAlign: 'center' }}
            >
              Wialon: 181 en proceso. Alpha: 18 en proceso y 59 pendientes.
            </p>
          </div>
        </Build>
        <Build at={2}>
          <div
            style={{
              margin: '28px auto 0',
              width: 'min(100%, 880px)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 12,
              }}
            >
              {[
                ['560', 'Completadas', '68.5% del total'],
                ['199', 'En proceso', '24.3% del total'],
                ['59', 'Pendientes', '7.2% del total'],
              ].map(([value, label, caption]) => (
                <div
                  key={label}
                  style={{
                    flex: '1 1 180px',
                    maxWidth: 280,
                    minWidth: 0,
                    padding: 'clamp(18px, 3vw, 28px)',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--hair)',
                    background: 'var(--surface)',
                    boxShadow: 'var(--shadow)',
                    textAlign: 'center',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'block',
                      width: 24,
                      height: 3,
                      margin: '0 auto 14px',
                      borderRadius: 99,
                      background: 'var(--primary)',
                    }}
                  />
                  <strong
                    style={{
                      display: 'block',
                      color: 'var(--primary)',
                      fontSize: 'clamp(34px, 4.5vw, 50px)',
                      fontVariantNumeric: 'tabular-nums',
                      lineHeight: 1,
                    }}
                  >
                    {value}
                  </strong>
                  <div style={{ marginTop: 12, fontWeight: 700 }}>{label}</div>
                  <div className="foot" style={{ marginTop: 6, textAlign: 'center' }}>
                    {caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Build>
      </Slide>
    </Deck>
  );
}
