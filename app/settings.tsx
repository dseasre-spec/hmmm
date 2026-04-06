import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, CategoryColors, CategoryLabels, CategoryIcons } from '../constants/colors';
import { useSettings, CategorySetting, DaySchedule } from '../contexts/SettingsContext';
import { Category } from '../contexts/NotesContext';
import Header from '../components/Header';

const CATEGORIES: Category[] = ['every', 'fire', 'ideas', 'notes'];
const DAYS: { key: keyof DaySchedule; label: string }[] = [
  { key: 'mon', label: 'M' },
  { key: 'tue', label: 'T' },
  { key: 'wed', label: 'W' },
  { key: 'thu', label: 'T' },
  { key: 'fri', label: 'F' },
  { key: 'sat', label: 'S' },
  { key: 'sun', label: 'S' },
];

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

interface CategoryCardProps {
  category: Category;
  setting: CategorySetting;
}

function CategorySettingCard({ category, setting }: CategoryCardProps) {
  const { updateCategorySetting, updateDays } = useSettings();
  const color = CategoryColors[category];
  const [expanded, setExpanded] = useState(false);

  const adjustHour = (delta: number) => {
    const h = (setting.hour + delta + 24) % 24;
    updateCategorySetting(category, { hour: h });
  };
  const adjustMinute = (delta: number) => {
    const m = (setting.minute + delta + 60) % 60;
    updateCategorySetting(category, { minute: m });
  };

  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      {/* Card header */}
      <TouchableOpacity
        style={styles.cardHeader}
        onPress={() => setExpanded((v) => !v)}
        activeOpacity={0.8}
      >
        <View style={[styles.catIcon, { backgroundColor: color + '20' }]}>
          <Ionicons name={CategoryIcons[category] as any} size={18} color={color} />
        </View>
        <View style={styles.cardTitleGroup}>
          <Text style={styles.cardTitle}>{CategoryLabels[category]}</Text>
          <Text style={styles.cardSub}>
            {setting.enabled
              ? `${pad(setting.hour)}:${pad(setting.minute)} · ${setting.mode === 'daily' ? 'Daily' : 'Custom days'}`
              : 'Notifications off'}
          </Text>
        </View>
        <Switch
          value={setting.enabled}
          onValueChange={(v) => updateCategorySetting(category, { enabled: v })}
          trackColor={{ false: Colors.surfaceLight, true: color + '80' }}
          thumbColor={setting.enabled ? color : Colors.textSecondary}
        />
        <Ionicons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={16}
          color={Colors.textSecondary}
          style={{ marginLeft: 8 }}
        />
      </TouchableOpacity>

      {/* Expanded settings */}
      {expanded && (
        <View style={styles.expandedBody}>
          {/* Divider */}
          <View style={styles.divider} />

          {/* Mode selector */}
          <Text style={styles.fieldLabel}>Reminder Mode</Text>
          <View style={styles.modeRow}>
            {(['daily', 'specific'] as const).map((mode) => (
              <TouchableOpacity
                key={mode}
                style={[
                  styles.modeChip,
                  setting.mode === mode && { backgroundColor: color, borderColor: color },
                  setting.mode !== mode && { borderColor: color + '50' },
                ]}
                onPress={() => updateCategorySetting(category, { mode })}
              >
                <Ionicons
                  name={mode === 'daily' ? 'refresh-outline' : 'calendar-outline'}
                  size={13}
                  color={setting.mode === mode ? Colors.textDark : color}
                />
                <Text
                  style={[
                    styles.modeLabel,
                    setting.mode === mode && { color: Colors.textDark },
                    setting.mode !== mode && { color },
                  ]}
                >
                  {mode === 'daily' ? 'Daily' : 'Specific Days'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Day picker (only in specific mode) */}
          {setting.mode === 'specific' && (
            <>
              <Text style={styles.fieldLabel}>Active Days</Text>
              <View style={styles.daysRow}>
                {DAYS.map(({ key, label }) => {
                  const active = setting.days[key];
                  return (
                    <TouchableOpacity
                      key={key}
                      style={[
                        styles.dayChip,
                        active && { backgroundColor: color, borderColor: color },
                        !active && { borderColor: Colors.border },
                      ]}
                      onPress={() => updateDays(category, { [key]: !active })}
                    >
                      <Text
                        style={[
                          styles.dayLabel,
                          active && { color: Colors.textDark },
                          !active && { color: Colors.textSecondary },
                        ]}
                      >
                        {label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </>
          )}

          {/* Time picker */}
          <Text style={styles.fieldLabel}>Reminder Time</Text>
          <View style={styles.timePicker}>
            {/* Hour */}
            <View style={styles.timeUnit}>
              <TouchableOpacity style={styles.timeArrow} onPress={() => adjustHour(1)}>
                <Ionicons name="chevron-up" size={18} color={color} />
              </TouchableOpacity>
              <View style={[styles.timeDisplay, { borderColor: color + '40' }]}>
                <Text style={[styles.timeText, { color }]}>{pad(setting.hour)}</Text>
              </View>
              <TouchableOpacity style={styles.timeArrow} onPress={() => adjustHour(-1)}>
                <Ionicons name="chevron-down" size={18} color={color} />
              </TouchableOpacity>
            </View>

            <Text style={styles.timeSep}>:</Text>

            {/* Minute */}
            <View style={styles.timeUnit}>
              <TouchableOpacity style={styles.timeArrow} onPress={() => adjustMinute(5)}>
                <Ionicons name="chevron-up" size={18} color={color} />
              </TouchableOpacity>
              <View style={[styles.timeDisplay, { borderColor: color + '40' }]}>
                <Text style={[styles.timeText, { color }]}>{pad(setting.minute)}</Text>
              </View>
              <TouchableOpacity style={styles.timeArrow} onPress={() => adjustMinute(-5)}>
                <Ionicons name="chevron-down" size={18} color={color} />
              </TouchableOpacity>
            </View>

            <Text style={styles.timeAmPm}>
              {setting.hour < 12 ? 'AM' : 'PM'}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

export default function SettingsScreen() {
  const { settings } = useSettings();

  return (
    <View style={styles.root}>
      <Header showBack />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <View style={styles.pageTitle}>
          <Ionicons name="settings" size={22} color={Colors.accent} />
          <Text style={styles.pageTitleText}>Settings</Text>
        </View>

        {/* Info banner */}
        <View style={styles.infoBanner}>
          <Ionicons name="information-circle-outline" size={16} color={Colors.accent} />
          <Text style={styles.infoText}>
            Configure reminder notifications for each category separately. Toggle on/off and choose
            your preferred time.
          </Text>
        </View>

        {/* Section label */}
        <Text style={styles.sectionLabel}>🔔 Notification Settings</Text>

        {CATEGORIES.map((cat) => (
          <CategorySettingCard key={cat} category={cat} setting={settings[cat]} />
        ))}

        {/* About section */}
        <Text style={[styles.sectionLabel, { marginTop: 28 }]}>ℹ️ About</Text>
        <View style={styles.aboutCard}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>App Name</Text>
            <Text style={styles.aboutValue}>تذكيري · RemindY</Text>
          </View>
          <View style={styles.aboutDivider} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.aboutDivider} />
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Built with</Text>
            <Text style={styles.aboutValue}>Expo + React Native</Text>
          </View>
        </View>

        {/* Bottom padding */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  content: { padding: 20 },
  pageTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  pageTitleText: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: Colors.accent + '15',
    borderRadius: 12,
    padding: 14,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: Colors.accent + '30',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: Colors.accent,
    lineHeight: 19,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 14,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    marginBottom: 12,
    borderLeftWidth: 3,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  catIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitleGroup: { flex: 1 },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  cardSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  expandedBody: {
    paddingHorizontal: 16,
    paddingBottom: 18,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  modeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  modeLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  daysRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  dayChip: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  dayLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  timePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timeUnit: {
    alignItems: 'center',
    gap: 6,
  },
  timeArrow: {
    padding: 4,
  },
  timeDisplay: {
    width: 58,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 1,
  },
  timeSep: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textSecondary,
    marginTop: -8,
  },
  timeAmPm: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginTop: 4,
    marginLeft: 4,
  },
  aboutCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  aboutLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  aboutValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  aboutDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },
});
