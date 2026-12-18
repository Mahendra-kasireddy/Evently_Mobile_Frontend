import type { ReactNode } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { OUI, TONE, type OuiTone, ui } from './tokens';

/** A section's heading and its one optional link ("See all", "2/5 done"). */
export function OrgSectionHead({
  title,
  action,
  onAction,
  testID,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  testID?: string;
}) {
  return (
    <View style={ui.sectionHead}>
      <AppText
        variant="h3"
        style={ui.sectionTitle}
        numberOfLines={1}
        accessibilityRole="header"
      >
        {title}
      </AppText>
      {action ? (
        onAction ? (
          <TouchableOpacity
            onPress={onAction}
            hitSlop={8}
            accessibilityRole="button"
            testID={testID}
          >
            <AppText variant="bodySmall" style={ui.sectionLink}>
              {action}
            </AppText>
          </TouchableOpacity>
        ) : (
          <AppText variant="caption" style={ui.sectionNote}>
            {action}
          </AppText>
        )
      ) : null}
    </View>
  );
}

/** A round icon button in a header. */
export function OrgRoundButton({
  icon,
  label,
  onPress,
  color = OUI.ink,
  testID,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  color?: string;
  testID?: string;
}) {
  return (
    <TouchableOpacity
      style={ui.round}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={4}
      testID={testID}
    >
      <EventlyIcon
        name={icon}
        size={icon === 'chevron-left' ? 24 : 20}
        color={color}
      />
    </TouchableOpacity>
  );
}

/** Round back · centred title (and a line under it) · up to two round actions. */
export function OrgScreenHeader({
  title,
  subtitle,
  onBack,
  right,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  return (
    <View style={ui.header}>
      {onBack ? (
        <OrgRoundButton icon="chevron-left" label="Go back" onPress={onBack} />
      ) : (
        <View style={ui.headerSpacer} />
      )}
      <View style={ui.headerTitleBox}>
        <AppText
          variant="body"
          style={ui.headerTitle}
          numberOfLines={1}
          accessibilityRole="header"
        >
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="caption" style={ui.headerSub} numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ?? <View style={ui.headerSpacer} />}
    </View>
  );
}

export interface OrgStat {
  key: string;
  icon: string;
  value: string;
  label: string;
  /** Colours the round mark; grey without. */
  tone?: OuiTone;
  onPress?: () => void;
}

/** Three or four figures under round grey marks. */
export function OrgStatStrip({ items }: { items: OrgStat[] }) {
  return (
    <View style={ui.stats}>
      {items.map(item => {
        const body = (
          <>
            <View
              style={[
                ui.statMark,
                item.tone && { backgroundColor: TONE[item.tone].soft },
              ]}
            >
              <EventlyIcon
                name={item.icon}
                size={22}
                color={item.tone ? TONE[item.tone].ink : OUI.ink}
              />
            </View>
            <AppText variant="body" style={ui.statValue} numberOfLines={1}>
              {item.value}
            </AppText>
            <AppText variant="caption" style={ui.statLabel} numberOfLines={1}>
              {item.label}
            </AppText>
          </>
        );
        return item.onPress ? (
          <Pressable
            key={item.key}
            style={({ pressed }) => [ui.stat, pressed && ui.pressed]}
            onPress={item.onPress}
            accessibilityRole="button"
            accessibilityLabel={`${item.label}: ${item.value}`}
            testID={`org-stat-${item.key}`}
          >
            {body}
          </Pressable>
        ) : (
          <View
            key={item.key}
            style={ui.stat}
            accessible
            accessibilityLabel={`${item.label}: ${item.value}`}
          >
            {body}
          </View>
        );
      })}
    </View>
  );
}

/** A small pill: solid for an action, soft for a status. */
export function OrgPill({
  label,
  tone = 'accent',
  solid = false,
  icon,
}: {
  label: string;
  tone?: OuiTone;
  solid?: boolean;
  icon?: string;
}) {
  const t = TONE[tone];
  const ink = solid ? '#ffffff' : t.ink;
  return (
    <View style={[ui.pill, { backgroundColor: solid ? t.ink : t.soft }]}>
      {icon ? <EventlyIcon name={icon} size={13} color={ink} /> : null}
      <AppText
        variant="caption"
        style={[ui.pillText, { color: ink }]}
        numberOfLines={1}
      >
        {label}
      </AppText>
    </View>
  );
}

/** One list row: a round mark, a title and a meta line, something on the right. */
export function OrgRow({
  icon,
  tone = 'neutral',
  mark,
  title,
  meta,
  right,
  onPress,
  last,
  accessibilityLabel,
  testID,
}: {
  icon?: string;
  tone?: OuiTone;
  /** Replaces the icon mark (an avatar, a date tile). */
  mark?: ReactNode;
  title: string;
  meta?: string;
  right?: ReactNode;
  onPress?: () => void;
  last?: boolean;
  accessibilityLabel?: string;
  testID?: string;
}) {
  const t = TONE[tone];
  const content = (
    <>
      {mark ??
        (icon ? (
          <View style={[ui.rowMark, { backgroundColor: t.soft }]}>
            <EventlyIcon name={icon} size={20} color={t.ink} />
          </View>
        ) : null)}
      <View style={ui.rowText}>
        <AppText variant="body" style={ui.rowTitle} numberOfLines={2}>
          {title}
        </AppText>
        {meta ? (
          <AppText variant="caption" style={ui.rowMeta} numberOfLines={2}>
            {meta}
          </AppText>
        ) : null}
      </View>
      {right ??
        (onPress ? (
          <EventlyIcon name="chevron-right" size={20} color={OUI.faint} />
        ) : null)}
    </>
  );
  return onPress ? (
    <Pressable
      style={({ pressed }) => [
        ui.row,
        !last && ui.rowRule,
        pressed && ui.pressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      testID={testID}
    >
      {content}
    </Pressable>
  ) : (
    <View style={[ui.row, !last && ui.rowRule]} testID={testID}>
      {content}
    </View>
  );
}

/** Empty or error: a soft round icon, one line, one hint, one action. */
export function OrgEmpty({
  icon,
  title,
  text,
  action,
  onAction,
}: {
  icon: string;
  title: string;
  text?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={ui.empty}>
      <View style={ui.emptyMark}>
        <EventlyIcon name={icon} size={28} color={OUI.accent} />
      </View>
      <AppText variant="h3" style={ui.emptyTitle}>
        {title}
      </AppText>
      {text ? (
        <AppText variant="bodySmall" style={ui.emptyText}>
          {text}
        </AppText>
      ) : null}
      {action && onAction ? (
        <TouchableOpacity
          style={ui.emptyAction}
          onPress={onAction}
          accessibilityRole="button"
        >
          <AppText variant="buttonSmall" style={ui.emptyActionText}>
            {action}
          </AppText>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

/** A small date tile — the day over the month (or weekday) — for list rows. */
export function OrgDateTile({
  day,
  sub,
  tone = 'accent',
}: {
  day: string;
  sub: string;
  tone?: OuiTone;
}) {
  const t = TONE[tone];
  return (
    <View style={[ui.dateTile, { backgroundColor: t.soft }]}>
      <AppText variant="body" style={[ui.dateDay, { color: t.ink }]}>
        {day}
      </AppText>
      <AppText variant="caption" style={[ui.dateSub, { color: t.ink }]}>
        {sub}
      </AppText>
    </View>
  );
}

/**
 * A flat colour filling its parent — where the organizer side used to lay a
 * gradient. Takes the same colour pair and uses its deeper end, so text that
 * sat on the gradient keeps its contrast.
 */
export function OrgFill({
  colors,
}: {
  colors: readonly [string, string] | readonly string[];
}) {
  return (
    <View
      pointerEvents="none"
      style={[ui.fill, { backgroundColor: colors[colors.length - 1] }]}
    />
  );
}
