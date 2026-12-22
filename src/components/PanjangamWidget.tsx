'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Landmark,
  Moon,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';
import {
  getDailyPanjangam,
  PANCHANGAM_CITIES,
  UPCOMING_FESTIVALS,
} from '@/data/panjangam';

interface PanjangamWidgetProps {
  compact?: boolean;
}

type CompactPane = 'overview' | 'angas' | 'muhurat' | 'caution';
type FullPane = 'all' | 'gazette' | 'timings' | 'hora' | 'festivals';

export default function PanjangamWidget({ compact = false }: PanjangamWidgetProps) {
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-10');
  const [selectedCity, setSelectedCity] = useState<string>('Chennai, TN');
  const [activePane, setActivePane] = useState<CompactPane>('overview');
  const [fullPane, setFullPane] = useState<FullPane>('all');

  const data = getDailyPanjangam(selectedDate, selectedCity);

  const scheduleRows = [
    {
      group: 'angas' as const,
      name: 'Tithi',
      timing: data.tithi,
      note: data.tithiEnd,
      status: 'Vedic Limb',
      tone: 'blue',
    },
    {
      group: 'angas' as const,
      name: 'Nakshatram',
      timing: data.nakshatram,
      note: data.nakshatramLord,
      status: 'Star Sign',
      tone: 'blue',
    },
    {
      group: 'angas' as const,
      name: 'Yogam & Karanam',
      timing: `${data.yogam} • ${data.karanam}`,
      note: `${data.vaaram.en} (${data.vaaram.sa})`,
      status: 'Daily Sync',
      tone: 'gold',
    },
    {
      group: 'muhurat' as const,
      name: 'Brahma Muhurat',
      timing: data.brahmaMuhurat,
      note: 'Morning Meditation & Archana',
      status: 'Auspicious',
      tone: 'green',
    },
    {
      group: 'muhurat' as const,
      name: 'Abhijit Muhurat',
      timing: data.abhijitMuhurat,
      note: 'Prime Midday Window',
      status: 'Shubha',
      tone: 'green',
    },
    {
      group: 'muhurat' as const,
      name: 'Amrit Kalam',
      timing: data.amritKalam,
      note: 'Nectar Period for New Starts',
      status: 'Auspicious',
      tone: 'green',
    },
    {
      group: 'caution' as const,
      name: 'Rahu Kalam',
      timing: data.rahuKalam,
      note: 'Avoid New Ritual Starts',
      status: 'Caution',
      tone: 'red',
    },
    {
      group: 'caution' as const,
      name: 'Yamagandam & Gulikai',
      timing: `${data.yamagandam} / ${data.gulikai}`,
      note: 'Inauspicious Transition Windows',
      status: 'Avoid',
      tone: 'red',
    },
  ];

  const visibleRows =
    activePane === 'overview'
      ? scheduleRows
      : scheduleRows.filter((row) => row.group === activePane);

  if (compact) {
    return (
      <div className="ep-saas-window">
        <div className="ep-saas-chrome">
          <div className="ep-saas-dots" aria-hidden="true">
            <span className="ep-saas-dot ep-saas-dot-red" />
            <span className="ep-saas-dot ep-saas-dot-gold" />
            <span className="ep-saas-dot ep-saas-dot-green" />
          </div>
          <div className="ep-saas-url-pill">eprarthana.com/panjangam</div>
          <div className="ep-saas-chrome-meta">
            {data.formattedDate} • {data.city}
          </div>
        </div>

        <div className="ep-saas-workspace">
          <aside className="ep-saas-sidebar" aria-label="Panchangam Views">
            <div className="ep-saas-sidebar-brand">
              <span className="ep-saas-sidebar-badge">ॐ</span>
              <div>
                <div className="ep-saas-sidebar-title">Vedic Portal</div>
                <div className="ep-saas-sidebar-sub">Daily Panjangam</div>
              </div>
            </div>

            <nav className="ep-saas-nav">
              <button
                type="button"
                className={`ep-saas-nav-item ${activePane === 'overview' ? 'ep-saas-nav-item-active' : ''}`}
                onClick={() => setActivePane('overview')}
              >
                <Calendar size={15} />
                <span>All Timings</span>
              </button>
              <button
                type="button"
                className={`ep-saas-nav-item ${activePane === 'angas' ? 'ep-saas-nav-item-active' : ''}`}
                onClick={() => setActivePane('angas')}
              >
                <Sparkles size={15} />
                <span>5 Limbs (Angas)</span>
              </button>
              <button
                type="button"
                className={`ep-saas-nav-item ${activePane === 'muhurat' ? 'ep-saas-nav-item-active' : ''}`}
                onClick={() => setActivePane('muhurat')}
              >
                <CheckCircle2 size={15} />
                <span>Shubha Muhurat</span>
              </button>
              <button
                type="button"
                className={`ep-saas-nav-item ${activePane === 'caution' ? 'ep-saas-nav-item-active' : ''}`}
                onClick={() => setActivePane('caution')}
              >
                <AlertTriangle size={15} />
                <span>Rahu &amp; Caution</span>
              </button>
            </nav>

            <div className="ep-saas-sidebar-almanac">
              <div className="ep-saas-almanac-label">Almanac Info</div>
              <div className="ep-saas-almanac-line">{data.samvatsaram}</div>
              <div className="ep-saas-almanac-line">
                {data.masam} • {data.paksham}
              </div>
              <div className="ep-saas-almanac-line">{data.ayana}</div>
            </div>
          </aside>

          <div className="ep-saas-main">
            <div className="ep-saas-main-head">
              <div>
                <h3 className="ep-saas-main-title">Today&apos;s Panchangam Overview</h3>
                <p className="ep-saas-main-sub">
                  {data.samvatsaram} • {data.masam} • Ruling Planet: {data.vaaram.lord}
                </p>
              </div>
              <span className="ep-saas-live-pill">
                <Sun size={13} />
                <span>
                  {data.sunrise} – {data.sunset}
                </span>
              </span>
            </div>

            <div className="ep-saas-kpi-row">
              <div className="ep-saas-kpi-card">
                <div className="ep-saas-kpi-top">
                  <span className="ep-saas-kpi-icon ep-saas-kpi-icon-red">
                    <Moon size={16} />
                  </span>
                  <span className="ep-saas-kpi-tag">Tithi</span>
                </div>
                <div className="ep-saas-kpi-val">{data.tithi}</div>
                <div className="ep-saas-kpi-foot">{data.tithiEnd}</div>
              </div>

              <div className="ep-saas-kpi-card">
                <div className="ep-saas-kpi-top">
                  <span className="ep-saas-kpi-icon ep-saas-kpi-icon-blue">
                    <Star size={16} />
                  </span>
                  <span className="ep-saas-kpi-tag">Nakshatram</span>
                </div>
                <div className="ep-saas-kpi-val">{data.nakshatram}</div>
                <div className="ep-saas-kpi-foot">{data.nakshatramLord}</div>
              </div>

              <div className="ep-saas-kpi-card">
                <div className="ep-saas-kpi-top">
                  <span className="ep-saas-kpi-icon ep-saas-kpi-icon-gold">
                    <Sun size={16} />
                  </span>
                  <span className="ep-saas-kpi-tag">Vaaram</span>
                </div>
                <div className="ep-saas-kpi-val">{data.vaaram.en}</div>
                <div className="ep-saas-kpi-foot">{data.vaaram.sa}</div>
              </div>
            </div>

            <div className="ep-saas-filter-row">
              <div className="ep-saas-filter-controls">
                <input
                  type="date"
                  className="ep-saas-filter-input"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  aria-label="Select Panjangam Date"
                />
                <select
                  className="ep-saas-filter-select"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  aria-label="Select City"
                >
                  {PANCHANGAM_CITIES.map((city) => (
                    <option key={city.name} value={city.name}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="ep-saas-filter-chips">
                <span className="ep-saas-chip">Yogam: {data.yogam}</span>
                <span className="ep-saas-chip">Karanam: {data.karanam}</span>
              </div>
            </div>

            <div className="ep-saas-table-wrap">
              <table className="ep-saas-table">
                <thead>
                  <tr>
                    <th>Element / Window</th>
                    <th>Timing / Value</th>
                    <th>Guidance Note</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row) => (
                    <tr key={row.name}>
                      <td className="ep-saas-td-strong">{row.name}</td>
                      <td className="ep-saas-td-val">{row.timing}</td>
                      <td className="ep-saas-td-muted">{row.note}</td>
                      <td>
                        <span className={`ep-saas-status ep-saas-status-${row.tone}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const showGazette = fullPane === 'all' || fullPane === 'gazette';
  const showTimings = fullPane === 'all' || fullPane === 'timings';
  const showHora = fullPane === 'all' || fullPane === 'hora';
  const showFestivals = fullPane === 'all' || fullPane === 'festivals';

  return (
    <div className="ep-dp-saas-page">
      <section className="ep-dp-saas-hero">
        <div className="ep-container ep-dp-saas-hero-inner">
          <span className="ep-section-eyebrow">
            <Sparkles size={14} /> E-Prarthana Vedic Almanac Portal
          </span>
          <h1 className="ep-dp-saas-title">
            Daily <span className="ep-title-accent">Panjangam</span> &amp; Muhurat Register
          </h1>
          <p className="ep-dp-saas-sub">
            Check live city-aware Hindu Panchangam, 5 Sacred Limbs (Angas), Shubha Hora windows,
            Rahu Kalam cautions, and upcoming Vrat &amp; Festival dates.
          </p>
          <div className="ep-saas-top-cta-row">
            <button
              type="button"
              className="ep-btn ep-btn-outline ep-btn-sm"
              onClick={() => {
                setSelectedDate('2026-12-10');
                setSelectedCity('Chennai, TN');
                setFullPane('all');
              }}
            >
              Reset Default Date
            </button>
            <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
              Explore Temples
            </Link>
          </div>
        </div>
      </section>

      <section className="ep-dp-saas-body">
        <div className="ep-container">
          <div className="ep-saas-window">
            <div className="ep-saas-chrome">
              <div className="ep-saas-dots" aria-hidden="true">
                <span className="ep-saas-dot ep-saas-dot-red" />
                <span className="ep-saas-dot ep-saas-dot-gold" />
                <span className="ep-saas-dot ep-saas-dot-green" />
              </div>
              <div className="ep-saas-url-pill">eprarthana.com/panjangam</div>
              <div className="ep-saas-chrome-meta">
                {data.formattedDate} • {data.city}
              </div>
            </div>

            <div className="ep-saas-workspace">
              <aside className="ep-saas-sidebar" aria-label="Full Panchangam Navigation">
                <div className="ep-saas-sidebar-brand">
                  <span className="ep-saas-sidebar-badge">ॐ</span>
                  <div>
                    <div className="ep-saas-sidebar-title">Almanac Portal</div>
                    <div className="ep-saas-sidebar-sub">{data.city}</div>
                  </div>
                </div>

                <nav className="ep-saas-nav">
                  <button
                    type="button"
                    className={`ep-saas-nav-item ${fullPane === 'all' ? 'ep-saas-nav-item-active' : ''}`}
                    onClick={() => setFullPane('all')}
                  >
                    <Calendar size={15} />
                    <span>Complete Almanac</span>
                  </button>
                  <button
                    type="button"
                    className={`ep-saas-nav-item ${fullPane === 'gazette' ? 'ep-saas-nav-item-active' : ''}`}
                    onClick={() => setFullPane('gazette')}
                  >
                    <Sparkles size={15} />
                    <span>Panchangam Gazette</span>
                  </button>
                  <button
                    type="button"
                    className={`ep-saas-nav-item ${fullPane === 'timings' ? 'ep-saas-nav-item-active' : ''}`}
                    onClick={() => setFullPane('timings')}
                  >
                    <CheckCircle2 size={15} />
                    <span>Muhurat &amp; Caution</span>
                  </button>
                  <button
                    type="button"
                    className={`ep-saas-nav-item ${fullPane === 'hora' ? 'ep-saas-nav-item-active' : ''}`}
                    onClick={() => setFullPane('hora')}
                  >
                    <Clock size={15} />
                    <span>Subha Hora Windows</span>
                  </button>
                  <button
                    type="button"
                    className={`ep-saas-nav-item ${fullPane === 'festivals' ? 'ep-saas-nav-item-active' : ''}`}
                    onClick={() => setFullPane('festivals')}
                  >
                    <Landmark size={15} />
                    <span>Festival Dates</span>
                  </button>
                </nav>

                <div className="ep-saas-sidebar-almanac">
                  <div className="ep-saas-almanac-label">Register Summary</div>
                  <div className="ep-saas-almanac-line">{data.samvatsaram}</div>
                  <div className="ep-saas-almanac-line">
                    {data.masam} • {data.paksham}
                  </div>
                  <div className="ep-saas-almanac-line">{data.ayana}</div>
                </div>

                <div className="ep-dp-saas-blessing-side">
                  <img
                    src="/images/ganesha-blessing.jpg"
                    alt="Lord Ganesha Blessing"
                    className="ep-dp-gvt-blessing-thumb"
                  />
                  <p className="ep-dp-deity-quote">
                    “May Lord Ganesha bless devotees with peace and prosperity.”
                  </p>
                </div>
              </aside>

              <div className="ep-saas-main">
                <div className="ep-saas-main-head">
                  <div>
                    <h2 className="ep-saas-main-title">
                      {data.formattedDate} — {data.city}
                    </h2>
                    <p className="ep-saas-main-sub">
                      {data.samvatsaram} • {data.masam} • {data.paksham} • {data.ayana}
                    </p>
                  </div>
                  <span className="ep-saas-live-pill">
                    <Sun size={13} />
                    <span>
                      Sunrise {data.sunrise} • Sunset {data.sunset}
                    </span>
                  </span>
                </div>

                <div className="ep-dp-saas-filter-bar">
                  <div className="ep-dp-saas-field">
                    <label htmlFor="dp-date-picker" className="ep-dp-saas-label">
                      Select Date
                    </label>
                    <input
                      id="dp-date-picker"
                      type="date"
                      className="ep-saas-filter-input"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                    />
                  </div>
                  <div className="ep-dp-saas-field">
                    <label htmlFor="dp-city-select" className="ep-dp-saas-label">
                      Select City / Location
                    </label>
                    <select
                      id="dp-city-select"
                      className="ep-saas-filter-select"
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                    >
                      {PANCHANGAM_CITIES.map((city) => (
                        <option key={city.name} value={city.name}>
                          {city.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="ep-saas-filter-chips">
                    <span className="ep-saas-chip">Masam: {data.masam}</span>
                    <span className="ep-saas-chip">Yogam: {data.yogam}</span>
                    <span className="ep-saas-chip">Karanam: {data.karanam}</span>
                  </div>
                </div>

                <div className="ep-saas-kpi-row">
                  <div className="ep-saas-kpi-card">
                    <div className="ep-saas-kpi-top">
                      <span className="ep-saas-kpi-icon ep-saas-kpi-icon-red">
                        <Moon size={16} />
                      </span>
                      <span className="ep-saas-kpi-tag">Tithi</span>
                    </div>
                    <div className="ep-saas-kpi-val">{data.tithi}</div>
                    <div className="ep-saas-kpi-foot">{data.tithiEnd}</div>
                  </div>

                  <div className="ep-saas-kpi-card">
                    <div className="ep-saas-kpi-top">
                      <span className="ep-saas-kpi-icon ep-saas-kpi-icon-blue">
                        <Star size={16} />
                      </span>
                      <span className="ep-saas-kpi-tag">Nakshatram</span>
                    </div>
                    <div className="ep-saas-kpi-val">{data.nakshatram}</div>
                    <div className="ep-saas-kpi-foot">{data.nakshatramLord}</div>
                  </div>

                  <div className="ep-saas-kpi-card">
                    <div className="ep-saas-kpi-top">
                      <span className="ep-saas-kpi-icon ep-saas-kpi-icon-gold">
                        <Sun size={16} />
                      </span>
                      <span className="ep-saas-kpi-tag">Vaaram &amp; Planet</span>
                    </div>
                    <div className="ep-saas-kpi-val">{data.vaaram.en}</div>
                    <div className="ep-saas-kpi-foot">
                      {data.vaaram.sa} • {data.vaaram.lord}
                    </div>
                  </div>
                </div>

                {showGazette && (
                  <div className="ep-dp-saas-block">
                    <div className="ep-dp-saas-block-head">
                      <h3 className="ep-dp-saas-block-title">
                        Today&apos;s Panchangam Gazette
                      </h3>
                      <span className="ep-saas-chip">{data.samvatsaram.split(' ')[0]}</span>
                    </div>
                    <div className="ep-saas-table-wrap">
                      <table className="ep-saas-table">
                        <thead>
                          <tr>
                            <th>S.No</th>
                            <th>Panchangam Element</th>
                            <th>Timing / Value</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="ep-saas-td-muted">01</td>
                            <td className="ep-saas-td-strong">Tithi</td>
                            <td className="ep-saas-td-val">{data.tithi}</td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-blue">Lunar Day</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="ep-saas-td-muted">02</td>
                            <td className="ep-saas-td-strong">Nakshatram</td>
                            <td className="ep-saas-td-val">{data.nakshatram}</td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-blue">Birth Star</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="ep-saas-td-muted">03</td>
                            <td className="ep-saas-td-strong">Yogam</td>
                            <td className="ep-saas-td-val">{data.yogam}</td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-gold">Solar-Lunar</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="ep-saas-td-muted">04</td>
                            <td className="ep-saas-td-strong">Karanam</td>
                            <td className="ep-saas-td-val">{data.karanam}</td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-gold">Half Tithi</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="ep-saas-td-muted">05</td>
                            <td className="ep-saas-td-strong">Vaaram</td>
                            <td className="ep-saas-td-val">
                              {data.vaaram.en} ({data.vaaram.lord})
                            </td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-blue">Day Lord</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="ep-saas-td-muted">06</td>
                            <td className="ep-saas-td-strong">Rahu Kalam</td>
                            <td className="ep-saas-td-val">{data.rahuKalam}</td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-red">Caution</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="ep-saas-td-muted">07</td>
                            <td className="ep-saas-td-strong">Yamagandam</td>
                            <td className="ep-saas-td-val">{data.yamagandam}</td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-red">Avoid Starts</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="ep-saas-td-muted">08</td>
                            <td className="ep-saas-td-strong">Gulikai Kalam</td>
                            <td className="ep-saas-td-val">{data.gulikai}</td>
                            <td>
                              <span className="ep-saas-status ep-saas-status-red">Caution</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {showTimings && (
                  <div className="ep-dp-saas-panels-grid">
                    <article className="ep-dp-saas-subcard">
                      <div className="ep-dp-saas-subcard-head">
                        <span className="ep-saas-kpi-icon ep-saas-kpi-icon-blue">
                          <Sun size={15} />
                        </span>
                        <div>
                          <h3 className="ep-dp-saas-subcard-title">Solar &amp; Almanac</h3>
                          <p className="ep-dp-saas-subcard-sub">{data.city}</p>
                        </div>
                      </div>
                      <div className="ep-dp-saas-kv-list">
                        <div className="ep-dp-saas-kv-row">
                          <span>Sunrise / Sunset</span>
                          <strong>
                            {data.sunrise} / {data.sunset}
                          </strong>
                        </div>
                        <div className="ep-dp-saas-kv-row">
                          <span>Paksham</span>
                          <strong>{data.paksham}</strong>
                        </div>
                        <div className="ep-dp-saas-kv-row">
                          <span>Ayana</span>
                          <strong>{data.ayana}</strong>
                        </div>
                      </div>
                    </article>

                    <article className="ep-dp-saas-subcard">
                      <div className="ep-dp-saas-subcard-head">
                        <span className="ep-saas-kpi-icon ep-saas-kpi-icon-green">
                          <CheckCircle2 size={15} />
                        </span>
                        <div>
                          <h3 className="ep-dp-saas-subcard-title">Auspicious Muhurat</h3>
                          <p className="ep-dp-saas-subcard-sub">Recommended Windows</p>
                        </div>
                      </div>
                      <div className="ep-dp-saas-kv-list">
                        <div className="ep-dp-saas-kv-row">
                          <span>Abhijit Muhurat</span>
                          <strong className="ep-dp-saas-good-val">{data.abhijitMuhurat}</strong>
                        </div>
                        <div className="ep-dp-saas-kv-row">
                          <span>Brahma Muhurat</span>
                          <strong className="ep-dp-saas-good-val">{data.brahmaMuhurat}</strong>
                        </div>
                        <div className="ep-dp-saas-kv-row">
                          <span>Amrit Kalam</span>
                          <strong className="ep-dp-saas-good-val">{data.amritKalam}</strong>
                        </div>
                      </div>
                    </article>

                    <article className="ep-dp-saas-subcard">
                      <div className="ep-dp-saas-subcard-head">
                        <span className="ep-saas-kpi-icon ep-saas-kpi-icon-red">
                          <AlertTriangle size={15} />
                        </span>
                        <div>
                          <h3 className="ep-dp-saas-subcard-title">Inauspicious Caution</h3>
                          <p className="ep-dp-saas-subcard-sub">Avoid New Beginnings</p>
                        </div>
                      </div>
                      <div className="ep-dp-saas-kv-list">
                        <div className="ep-dp-saas-kv-row">
                          <span>Rahu Kalam</span>
                          <strong className="ep-dp-saas-bad-val">{data.rahuKalam}</strong>
                        </div>
                        <div className="ep-dp-saas-kv-row">
                          <span>Yamagandam</span>
                          <strong className="ep-dp-saas-bad-val">{data.yamagandam}</strong>
                        </div>
                        <div className="ep-dp-saas-kv-row">
                          <span>Gulikai Kalam</span>
                          <strong className="ep-dp-saas-bad-val">{data.gulikai}</strong>
                        </div>
                      </div>
                    </article>
                  </div>
                )}

                {showHora && (
                  <div className="ep-dp-saas-block">
                    <div className="ep-dp-saas-block-head">
                      <h3 className="ep-dp-saas-block-title">
                        Recommended Daily Pooja Windows (Subha Hora)
                      </h3>
                      <span className="ep-saas-status ep-saas-status-green">4 Shubha Windows</span>
                    </div>

                    <div className="ep-trust-grid">
                      {data.subhaHora.map((hora, index) => {
                        const iconTone = [
                          'ep-trust-icon-red',
                          'ep-trust-icon-blue',
                          'ep-trust-icon-green',
                          'ep-trust-icon-gold',
                        ][index % 4];

                        return (
                          <article key={hora.time} className="ep-trust-card">
                            <div className={`ep-trust-icon ${iconTone}`}>
                              {index === 3 ? <Moon size={18} /> : <Sun size={18} />}
                            </div>
                            <h4 className="ep-trust-title">{hora.time}</h4>
                            <p className="ep-trust-desc">
                              {hora.planet} • {hora.quality}
                            </p>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}

                {showFestivals && (
                  <div className="ep-dp-saas-block">
                    <div className="ep-dp-saas-block-head">
                      <h3 className="ep-dp-saas-block-title">
                        Upcoming Auspicious Pooja Days (Vrat &amp; Festival Gazette)
                      </h3>
                      <span className="ep-saas-chip">
                        {UPCOMING_FESTIVALS.length} Listed Dates
                      </span>
                    </div>

                    <div className="ep-saas-table-wrap">
                      <table className="ep-saas-table">
                        <thead>
                          <tr>
                            <th>S.No</th>
                            <th>Date</th>
                            <th>Vrat / Festival</th>
                            <th>Spiritual Significance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {UPCOMING_FESTIVALS.map((fest, idx) => (
                            <tr key={fest.date}>
                              <td className="ep-saas-td-muted">0{idx + 1}</td>
                              <td className="ep-saas-td-val">{fest.date}</td>
                              <td className="ep-saas-td-strong">{fest.name}</td>
                              <td className="ep-saas-td-muted">{fest.significance}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="ep-saas-cta-banner">
            <h2 className="ep-saas-cta-title">
              Ready to Perform Your Pooja in an{' '}
              <span className="ep-title-accent">Auspicious Muhurat?</span>
            </h2>
            <p className="ep-saas-cta-sub">
              Pair today&apos;s Panchangam timings with personalized family Gothram &amp; Nakshatram rituals across 108+ partner temples.
            </p>
            <div className="ep-saas-top-cta-row">
              <Link href="/daily-pooja" className="ep-btn ep-btn-outline ep-btn-sm">
                View Daily Pooja Calendar
              </Link>
              <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                Explore All Temples
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
