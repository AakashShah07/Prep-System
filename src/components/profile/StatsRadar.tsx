import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Polygon, Line, Text as SvgText, Circle } from 'react-native-svg';
import { PlayerStats } from '../../types';
import { COLORS, FONTS } from '../../constants/theme';
import { sf, s } from '../../utils/responsive';

interface StatsRadarProps {
  stats: PlayerStats;
  size?: number;
}

const STAT_LABELS = ['COD', 'APT', 'RSN', 'CSF', 'COM'];
const STAT_FULL = ['Coding', 'Aptitude', 'Reasoning', 'CS Fund.', 'Comms'];
const STAT_KEYS: (keyof PlayerStats)[] = ['coding', 'aptitude', 'reasoning', 'csFundamentals', 'communication'];

function getPoint(cx: number, cy: number, r: number, i: number, total: number): [number, number] {
  const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
  return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
}

export function StatsRadar({ stats, size: rawSize = 200 }: StatsRadarProps) {
  const size = s(rawSize);
  const center = size / 2;
  const maxRadius = size / 2 - s(30);
  const levels = [0.25, 0.5, 0.75, 1];
  const numPoints = 5;

  const bgPolygons = levels.map(level => {
    const points = Array.from({ length: numPoints }, (_, i) =>
      getPoint(center, center, maxRadius * level, i, numPoints)
    );
    return points.map(p => `${p[0]},${p[1]}`).join(' ');
  });

  const dataPoints = STAT_KEYS.map((key, i) => {
    const value = Math.min(stats[key] / 100, 1);
    return getPoint(center, center, maxRadius * Math.max(value, 0.05), i, numPoints);
  });
  const dataPolygon = dataPoints.map(p => `${p[0]},${p[1]}`).join(' ');

  const labelPoints = Array.from({ length: numPoints }, (_, i) =>
    getPoint(center, center, maxRadius + s(18), i, numPoints)
  );

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {bgPolygons.map((points, i) => (
          <Polygon
            key={i}
            points={points}
            fill="none"
            stroke={COLORS.surfaceBorder}
            strokeWidth={1}
            strokeDasharray={i < 3 ? "2,4" : undefined}
          />
        ))}

        {Array.from({ length: numPoints }, (_, i) => {
          const [x, y] = getPoint(center, center, maxRadius, i, numPoints);
          return (
            <Line
              key={`line-${i}`}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke={COLORS.surfaceBorder}
              strokeWidth={0.5}
            />
          );
        })}

        <Polygon
          points={dataPolygon}
          fill={COLORS.primary + '25'}
          stroke={COLORS.primary}
          strokeWidth={2}
        />

        {dataPoints.map(([x, y], i) => (
          <React.Fragment key={`dot-${i}`}>
            <Circle cx={x} cy={y} r={s(5)} fill={COLORS.primary + '30'} />
            <Circle cx={x} cy={y} r={s(3)} fill={COLORS.primary} />
          </React.Fragment>
        ))}

        {labelPoints.map(([x, y], i) => (
          <SvgText
            key={`label-${i}`}
            x={x}
            y={y}
            fill={COLORS.textMuted}
            fontSize={sf(9)}
            fontWeight="bold"
            textAnchor="middle"
            alignmentBaseline="middle"
          >
            {STAT_LABELS[i]}
          </SvgText>
        ))}
      </Svg>

      <View style={styles.statsRow}>
        {STAT_KEYS.map((key, i) => (
          <View key={key} style={styles.statItem}>
            <Text style={styles.statValue}>{stats[key]}</Text>
            <Text style={styles.statLabel}>{STAT_FULL[i]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: s(8),
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.primary,
    fontSize: sf(15),
    fontFamily: FONTS.heading,
    textShadowColor: COLORS.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: sf(8),
    fontFamily: FONTS.body,
    marginTop: s(2),
    letterSpacing: 0.5,
  },
});
