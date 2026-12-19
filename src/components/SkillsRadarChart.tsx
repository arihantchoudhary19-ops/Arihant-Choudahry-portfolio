import { useEffect, useRef } from 'react';
import {
  Chart,
  Filler,
  LineElement,
  PointElement,
  RadarController,
  RadialLinearScale,
  Tooltip,
} from 'chart.js';
import { SKILL_CATEGORIES } from '../data/portfolioData';

Chart.register(
  RadarController,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

interface SkillsRadarChartProps {
  theme: 'dark' | 'light';
}

export function SkillsRadarChart({ theme }: SkillsRadarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'radar'> | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const labels = SKILL_CATEGORIES.map((c) => c.label);
    const averages = SKILL_CATEGORIES.map((c) => {
      const sum = c.items.reduce((acc, item) => acc + item.level, 0);
      return Math.round(sum / c.items.length);
    });

    const isDark = theme === 'dark';
    const gridColor = isDark
      ? 'rgba(255, 255, 255, 0.11)'
      : 'rgba(15, 23, 42, 0.11)';
    const labelColor = isDark ? '#cbd5e1' : '#334155';
    const accent = isDark ? '#10b981' : '#059669';
    const pointColor = isDark ? '#06b6d4' : '#0891b2';
    const fillBg = isDark
      ? 'rgba(16, 185, 129, 0.22)'
      : 'rgba(5, 150, 105, 0.16)';

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(canvas, {
      type: 'radar',
      data: {
        labels,
        datasets: [
          {
            label: 'Domain Average (%)',
            data: averages,
            backgroundColor: fillBg,
            borderColor: accent,
            borderWidth: 2,
            pointBackgroundColor: pointColor,
            pointBorderColor: isDark ? '#0b0f17' : '#ffffff',
            pointBorderWidth: 1.5,
            pointRadius: 4.5,
            pointHoverRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: prefersReducedMotion ? false : { duration: 750 },
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: {
              display: false,
              stepSize: 25,
            },
            grid: { color: gridColor },
            angleLines: { color: gridColor },
            pointLabels: {
              color: labelColor,
              font: {
                family: "'Space Grotesk', system-ui, sans-serif",
                size: 12,
                weight: 600,
              },
            },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: isDark ? '#151e2e' : '#ffffff',
            titleColor: isDark ? '#f1f5f9' : '#0f172a',
            bodyColor: isDark ? '#94a3b8' : '#475569',
            borderColor: isDark
              ? 'rgba(255,255,255,0.12)'
              : 'rgba(15,23,42,0.12)',
            borderWidth: 1,
            padding: 10,
            displayColors: false,
            callbacks: {
              label: (ctx) => `Average proficiency: ${ctx.parsed.r}%`,
            },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [theme]);

  return (
    <div className="relative mx-auto h-[310px] w-full max-w-[380px]">
      <canvas
        ref={canvasRef}
        aria-label="Technical skills domain proficiency radar chart"
      />
    </div>
  );
}
