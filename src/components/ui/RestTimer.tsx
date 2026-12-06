import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { fontFamily, radius, spacing, theme } from '@/constants/theme';
import { useHaptics } from '@/hooks/useHaptics';
import { ProgressRing } from './ProgressRing';

export function RestTimer({ initial = 90, onClose }: { initial?: number; onClose: () => void }) {
  const c = theme.colors;
  const h = useHaptics();
  const [total, setTotal] = useState(initial);
  const [remaining, setRemaining] = useState(initial);
  const warned = useRef(false);
  const completed = useRef(false);
  const deadline = useRef(Date.now() + initial * 1000);
  const haptics = useRef(h);
  haptics.current = h;

  useEffect(() => {
    const tick = () => {
      const next = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setRemaining(next);
      if (next === 0 && !completed.current) {
        completed.current = true;
        haptics.current.success();
      } else if (next > 0 && next <= 5 && !warned.current) {
        warned.current = true;
        haptics.current.warning();
      }
    };
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (remaining === 0) {
      const t = setTimeout(onClose, 1000);
      return () => clearTimeout(t);
    }
  }, [remaining, onClose]);

  const add = (s: number) => {
    h.light();
    warned.current = false;
    completed.current = false;
    const now = Date.now();
    deadline.current = Math.max(now, deadline.current) + s * 1000;
    setTotal((t) => t + s);
    setRemaining(Math.ceil((deadline.current - now) / 1000));
  };

  const mm = Math.floor(remaining / 60);
  const ss = String(remaining % 60).padStart(2, '0');

  return (
    <View style={{ alignItems: 'center' }}>
      <ProgressRing
        progress={total ? remaining / total : 0}
        size={150}
        stroke={10}
        color={remaining <= 5 ? c.danger : c.accentLight}
      >
        <Text style={{ color: c.textPrimary, fontFamily: fontFamily.bold, fontSize: 34 }}>
          {mm}:{ss}
        </Text>
        <Text style={{ color: c.textMuted, fontFamily: fontFamily.medium, fontSize: 12 }}>recupero</Text>
      </ProgressRing>

      <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg }}>
        <TimerBtn label="Salta" onPress={onClose} />
        <TimerBtn label="+15s" onPress={() => add(15)} />
        <TimerBtn label="+30s" onPress={() => add(30)} />
      </View>
    </View>
  );
}

function TimerBtn({ label, onPress }: { label: string; onPress: () => void }) {
  const c = theme.colors;
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: spacing.md,
        paddingHorizontal: spacing.lg,
        borderRadius: radius.button,
        backgroundColor: c.surface,
        borderWidth: 1,
        borderColor: c.border,
      }}
    >
      <Text style={{ color: c.textPrimary, fontFamily: fontFamily.semibold, fontSize: 14 }}>{label}</Text>
    </Pressable>
  );
}
