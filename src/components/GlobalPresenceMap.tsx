/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { waitForGlobals } from '@/lib/animations';

const OFFICES = [
  {
    code: 'PK',
    country: 'Pakistan (Head Office)',
    company: 'Joyland Travel & Tours · DTS Licence No. 6185',
    lines: [
      'BALAD TRADE CENTER-II (BTC-2), 7th Floor, Office No. 701,',
      '114 Alamgir Road, Bahadurabad, Karachi 74800, Pakistan.',
      'Phone / WhatsApp: 0334-3761321',
    ],
  },
  {
    code: 'AE',
    country: 'United Arab Emirates',
    company: 'Joyland Travel & Tours — UAE Desk',
    lines: ['Dubai & Abu Dhabi Ticketing, Visas & Executive Tours'],
  },
  {
    code: 'SA',
    country: 'Saudi Arabia',
    company: 'Joyland Travel & Tours — Umrah & Hospitality',
    lines: ['Jeddah, Makkah & Madinah Packages & Ground Transport'],
  },
  {
    code: 'TR',
    country: 'Türkiye & Europe',
    company: 'Joyland Travel & Tours — Holiday Desk',
    lines: ['Istanbul, Leisure Group Tours & Tailor-Made Itineraries'],
  },
];

const CLICKABLE_COUNTRIES = OFFICES.map((o) => o.code);

export default function GlobalPresenceMap() {
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeCountry, setActiveCountry] = useState<string | null>(null);
  const selectFnRef = useRef<((code: string | null, focus: boolean) => void) | null>(null);

  useEffect(() => {
    let chart: any = null;
    const cancelWait = waitForGlobals(
      ['am4core', 'am4maps', 'am4themes_animated', 'am4geodata_worldLow'],
      () => {
        const container = chartContainerRef.current;
        if (!container) return;

        const { am4core, am4maps, am4themes_animated, am4geodata_worldLow } = window;
        am4core.addLicense('MP0021-2479-3332-5865');
        am4core.options.commercialLicense = true;
        am4core.useTheme(am4themes_animated);

        chart = am4core.create(container, am4maps.MapChart);
        chart.geodata = am4geodata_worldLow;
        chart.projection = new am4maps.projections.Orthographic();
        chart.panBehavior = 'rotateLong';
        chart.deltaLatitude = -10;
        chart.padding(20, 20, 20, 20);
        chart.maxZoomLevel = 1;
        chart.minZoomLevel = 1;

        const polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());
        polygonSeries.useGeodata = true;

        let currentSelectedCode: string | null = null;
        let selectedPolygon: any = null;

        const applySelectedPolygon = (code: string | null) => {
          if (selectedPolygon) {
            selectedPolygon.isActive = false;
            selectedPolygon = null;
          }
          if (!code) return;
          const p = polygonSeries.getPolygonById(code);
          if (!p) return;
          selectedPolygon = p;
          selectedPolygon.isActive = true;
        };

        const focusCountryOnGlobe = (countryCode: string) => {
          const polygon = polygonSeries.getPolygonById(countryCode);
          if (!polygon) return;
          const lon = polygon.visualLongitude;
          if (typeof lon !== 'number') return;
          chart.animate({ property: 'deltaLongitude', to: -lon }, 900, am4core.ease.cubicOut);
        };

        const setSelection = (code: string | null, focus = true) => {
          if (!code || !CLICKABLE_COUNTRIES.includes(code)) {
            currentSelectedCode = null;
            setActiveCountry(null);
            applySelectedPolygon(null);
            polygonSeries.invalidateRawData();
            return;
          }

          if (currentSelectedCode === code) {
            currentSelectedCode = null;
            setActiveCountry(null);
            applySelectedPolygon(null);
          } else {
            currentSelectedCode = code;
            setActiveCountry(code);
            applySelectedPolygon(code);
            if (focus) focusCountryOnGlobe(code);
          }
          polygonSeries.invalidateRawData();
        };

        selectFnRef.current = setSelection;

        const polygonTemplate = polygonSeries.mapPolygons.template;
        polygonTemplate.tooltipText = '{name}';
        polygonTemplate.stroke = am4core.color('#fff');
        polygonTemplate.strokeWidth = 0.5;
        polygonTemplate.nonScalingStroke = true;
        polygonTemplate.fill = am4core.color('#E0E0E0');
        polygonTemplate.cursorOverStyle = am4core.MouseCursorStyle.default;

        polygonTemplate.adapter.add('tooltipText', (_text: string, target: any) => {
          if (!target.dataItem?.dataContext) return '';
          return CLICKABLE_COUNTRIES.includes(target.dataItem.dataContext.id) ? '{name}' : '';
        });

        polygonTemplate.adapter.add('fill', (fill: any, target: any) => {
          if (target.isActive) return fill;
          if (!target.dataItem?.dataContext) return fill;
          return CLICKABLE_COUNTRIES.includes(target.dataItem.dataContext.id)
            ? am4core.color('#262262')
            : am4core.color('#d8d2c7');
        });

        polygonTemplate.adapter.add('cursorOverStyle', (style: any, target: any) => {
          if (!target.dataItem?.dataContext) return style;
          return CLICKABLE_COUNTRIES.includes(target.dataItem.dataContext.id)
            ? am4core.MouseCursorStyle.pointer
            : am4core.MouseCursorStyle.default;
        });

        const activeState = polygonTemplate.states.create('active');
        activeState.properties.fill = am4core.color('#27AAE1');

        polygonTemplate.events.on('hit', (ev: any) => {
          const id = ev.target.dataItem?.dataContext?.id;
          if (!id || !CLICKABLE_COUNTRIES.includes(id)) return;
          setSelection(id, true);
        });

        const graticuleSeries = chart.series.push(new am4maps.GraticuleSeries());
        graticuleSeries.mapLines.template.line.stroke = am4core.color('#262262');
        graticuleSeries.mapLines.template.line.strokeOpacity = 0.08;
        graticuleSeries.fitExtent = false;

        chart.backgroundSeries.mapPolygons.template.polygon.fillOpacity = 1;
        chart.backgroundSeries.mapPolygons.template.polygon.fill = am4core.color('#e8e1d6');

        polygonSeries.events.on('inited', () => {
          let sumX = 0;
          let sumY = 0;
          let count = 0;
          CLICKABLE_COUNTRIES.forEach((code) => {
            const p = polygonSeries.getPolygonById(code);
            if (!p || typeof p.visualLongitude !== 'number') return;
            const rad = (p.visualLongitude * Math.PI) / 180;
            sumX += Math.cos(rad);
            sumY += Math.sin(rad);
            count++;
          });
          if (count > 0) {
            const avgLon = (Math.atan2(sumY, sumX) * 180) / Math.PI;
            chart.deltaLongitude = -avgLon;
          }
        });
      }
    );

    return () => {
      cancelWait();
      selectFnRef.current = null;
      if (chart) {
        try {
          chart.dispose();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const handlePanelActivate = (code: string) => {
    if (selectFnRef.current) {
      selectFnRef.current(code, true);
    } else {
      setActiveCountry((prev) => (prev === code ? null : code));
    }
  };

  return (
    <div className="ruler-static-map bg-white pad-block-100" data-ruler-map-wrap="">
      <div className="ruler-map-panels pad-inline-40 mb-50" data-ruler-map-panels="">
        <div className="container-fluid">
          <div className="row">
            {OFFICES.map((office) => {
              const isMatch = activeCountry === office.code;
              return (
                <div key={office.code} className="col-12 col-md-6 col-lg-3 mb-3 mb-lg-0">
                  <div
                    className={`ruler-map-panel ps-0 ps-lg-4 transition${isMatch ? ' is-active' : ''}`}
                    data-country={office.code}
                    aria-hidden={!isMatch}
                    role="button"
                    tabIndex={0}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handlePanelActivate(office.code)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handlePanelActivate(office.code);
                      }
                    }}
                  >
                    <h3 className="ruler-map-panel-title text-24 line-height1 c-baby-blue mb-3 mb-lg-4">
                      {office.country}
                    </h3>
                    <div className="ruler-map-panel-content c-dark-blue line-height1-2 text-16">
                      <p>
                        <strong>{office.company}</strong>
                      </p>
                      {office.lines.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                      <p>
                        <a href="mailto:joylandtravel@gmail.com">joylandtravel@gmail.com</a>
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div ref={chartContainerRef} id="chartdiv" className="ruler-map bg-white" />
    </div>
  );
}
