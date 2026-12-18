import { Pressable, View } from 'react-native';
import {
  BorderBeam,
  EventlyIcon,
  AppText,
  GradientFill,
} from '../../../Components';
import { GET_QUOTES_CTA, HERO_FIELD_ORDER } from '../constants';
import {
  HOME_ACCENT,
  HOME_ACTION_GRADIENT,
  HOME_BEAM_COLORS,
  HOME_PAPER,
} from '../design';
import { basicsStyles as s } from '../styles';
import type { HeroDraft } from '../types';
import { answeredCount, BasicsCard } from './BasicsCard';
import { BudgetToggleCard } from './BudgetToggleCard';

interface BannerProps {
  heroDraft: HeroDraft;
  onEditField: (field: keyof HeroDraft) => void;
  onPickDate: (iso: string) => void;
  shareBudget: boolean;
  budget: string;
  onToggleBudget: (enabled: boolean) => void;
  onPressBudgetRange: () => void;
  /** Opens the plan with these answers — nothing is sent from here. */
  onSubmit: () => void;
}

/**
 * The brief composer: four questions, an optional budget, and the button that
 * carries them into the plan, where the customer adds details and picks who
 * the brief goes to.
 *
 * One card, lifted over the hero's foot. Its edge is a quiet hairline while
 * the brief is incomplete; the moment all four are answered a beam of
 * marigold light starts travelling round it (BorderBeam) — the single most
 * important thing on Home is now ready to go, and the card says so without a
 * word. It is the only Border Beam on the screen.
 */
export function Banner({
  heroDraft,
  onEditField,
  onPickDate,
  shareBudget,
  budget,
  onToggleBudget,
  onPressBudgetRange,
  onSubmit,
}: BannerProps) {
  const answered = answeredCount(heroDraft);
  const total = HERO_FIELD_ORDER.length;
  const ready = answered === total;

  return (
    <View style={s.wrap}>
      <BorderBeam
        active={ready}
        radius={26}
        width={1.6}
        colors={HOME_BEAM_COLORS}
        baseColor={HOME_PAPER.hairline}
        fill={HOME_PAPER.card}
        style={s.composerShadow}
      >
        {/* Where the customer is in the brief: a tiny eyebrow and four
            dots, not a heading — the tiles say what they want. */}
        <View style={s.composerHead}>
          <AppText variant="overline" style={s.composerEyebrow}>
            Your brief
          </AppText>
          <View
            style={s.progress}
            accessible
            accessibilityLabel={`${answered} of ${total} answered`}
          >
            {HERO_FIELD_ORDER.map((field, i) => (
              <View
                key={field}
                style={[s.progressDot, i < answered && s.progressDotOn]}
              />
            ))}
            <AppText variant="label" style={s.progressText}>
              {`${answered}/${total}`}
            </AppText>
          </View>
        </View>

        <BasicsCard
          draft={heroDraft}
          onEditField={onEditField}
          onPickDate={onPickDate}
        />

        <BudgetToggleCard
          enabled={shareBudget}
          value={budget}
          onToggle={onToggleBudget}
          onPressRange={onPressBudgetRange}
        />

        <View style={s.ctaWrap}>
          <Pressable
            style={({ pressed }) => [
              s.cta,
              !ready && s.ctaIdle,
              pressed && ready && s.ctaPressed,
            ]}
            onPress={onSubmit}
            disabled={!ready}
            accessibilityRole="button"
            accessibilityLabel={GET_QUOTES_CTA}
            accessibilityState={{ disabled: !ready }}
            testID="get-quotes"
          >
            <GradientFill colors={HOME_ACTION_GRADIENT} direction="across" />
            <AppText variant="button" style={s.ctaText}>
              {GET_QUOTES_CTA}
            </AppText>
            <View style={s.ctaArrow}>
              <EventlyIcon
                name="arrow-right"
                size={16}
                color={HOME_ACCENT.sindoor}
              />
            </View>
          </Pressable>
          <AppText variant="buttonSmall" style={s.ctaNote}>
            {ready
              ? 'Next: add details and choose your organizers'
              : `Answer ${total - answered} more to get quotes`}
          </AppText>
        </View>
      </BorderBeam>
    </View>
  );
}

export default Banner;
