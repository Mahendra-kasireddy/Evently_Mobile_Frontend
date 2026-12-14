import { useId, useState } from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { AppText, GradientFill } from '../../../Components';
import { SECTION_TONE_GRADIENT } from '../constants';
import { offersStyles as s } from '../styles';
import { SectionHead } from './SectionHead';
import type { CouponOffer, CouponsViewModel } from '../types';

interface OffersProps {
  /** Opens the full list. The row is a carousel, so most of it is off screen. */
  onPressSeeAll: () => void;
  data: CouponsViewModel;
  /** Opens the coupon's full terms. */
  onPressOffer: (coupon: CouponOffer) => void;
}

/** Confetti: x%, y%, w, h, tilt (lying or standing), colour. */
const CONFETTI: Array<[number, number, number, number, number, string]> = [
  [8, 12, 6, 3, 30, '#f29a3b'],
  [30, 8, 5, 3, -20, '#e0638d'],
  [52, 18, 6, 3, 50, '#5b9bff'],
  [64, 6, 4, 4, 0, '#f2c94c'],
  [40, 30, 5, 3, 70, '#8d6bf0'],
  [14, 40, 4, 4, 15, '#3fd3a0'],
  [58, 46, 6, 3, -40, '#e8633a'],
  [26, 56, 5, 3, 25, '#5b9bff'],
  [66, 64, 4, 4, 0, '#e0638d'],
];

/** A soft, shiny balloon: a radial gradient disc with a highlight. */
function Balloon({
  id,
  cx,
  cy,
  r,
  from,
  to,
}: {
  id: string;
  cx: number;
  cy: number;
  r: number;
  from: string;
  to: string;
}) {
  return (
    <>
      <Defs>
        <RadialGradient id={id} cx="35%" cy="30%" r="70%">
          <Stop offset="0" stopColor="#ffffff" stopOpacity={0.95} />
          <Stop offset="0.35" stopColor={from} />
          <Stop offset="1" stopColor={to} />
        </RadialGradient>
      </Defs>
      <Circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} opacity={0.92} />
    </>
  );
}

/** The stub's colours by the coupon's tone. */
const STUB: Record<CouponOffer['tone'], [string, string]> = {
  accent: ['#ff8a3d', '#ffc93c'],
  navy: ['#6d4df2', '#c06bff'],
};

/**
 * One coupon, as a party ticket: a light panel with the code as a kicker,
 * the discount and the title set big, balloons and confetti round the edges;
 * a perforated tear line; and a bright stub with the code and the action.
 *
 * Drawn, not pictured — the balloons and confetti are shapes, so they take
 * the coupon's own colours and never borrow somebody else's artwork.
 */
export function OfferCard({
  coupon,
  onPress,
}: {
  coupon: CouponOffer;
  onPress: () => void;
}) {
  const uid = useId().replace(/:/g, '');
  /*
   * Most titles already carry the figure — "10% off on Birthday" — so the big
   * figure is drawn only when the title does not say it, and its cap joins
   * the conditions when it is dropped.
   */
  const stripped = (text: string) => text.replace(/\s+/g, '').toLowerCase();
  const titleSaysIt = stripped(coupon.title).includes(
    stripped(coupon.valueLabel),
  );
  const capNote = coupon.valueNote.replace(/^off,\s*/, '');
  const conditions = titleSaysIt
    ? [capNote === 'off' ? '' : capNote, coupon.terms]
        .filter(Boolean)
        .join(' · ')
    : coupon.terms;
  const stub = STUB[coupon.tone] ?? STUB.accent;

  return (
    <TouchableOpacity
      style={s.card}
      activeOpacity={0.9}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[
        `Coupon ${coupon.code}`,
        coupon.title,
        titleSaysIt ? capNote : `${coupon.valueLabel} ${coupon.valueNote}`,
        coupon.terms,
        coupon.ctaLabel,
      ]
        .filter(Boolean)
        .join('. ')}
    >
      {/* The light panel: a lilac-white wash with balloons and confetti. */}
      <View style={s.panel}>
        <GradientFill colors={['#ffffff', '#efeaff']} direction="diagonal" />
        <Svg style={s.decor} width="100%" height="100%" pointerEvents="none">
          {CONFETTI.map(([x, y, w, h, tilt, c], i) => (
            <Rect
              key={i}
              x={`${x}%`}
              y={`${y}%`}
              width={tilt > 0 ? w : h}
              height={tilt > 0 ? h : w}
              rx={1}
              fill={c}
              opacity={0.8}
            />
          ))}
          <Balloon
            id={`${uid}a`}
            cx={18}
            cy={170}
            r={34}
            from="#c9b6ff"
            to="#7c5bd6"
          />
          <Balloon
            id={`${uid}b`}
            cx={74}
            cy={182}
            r={26}
            from="#a9d4ff"
            to="#4f86e8"
          />
          <Balloon
            id={`${uid}c`}
            cx={200}
            cy={186}
            r={22}
            from="#ffc0dc"
            to="#e0638d"
          />
        </Svg>

        <View style={s.panelBody}>
          <AppText variant="overline" style={s.code} numberOfLines={1}>
            {coupon.code}
          </AppText>
          {titleSaysIt ? null : (
            <View style={s.valueRow}>
              <AppText variant="display" style={s.value}>
                {coupon.valueLabel}
              </AppText>
              <AppText variant="h3" style={s.valueNote} numberOfLines={1}>
                {coupon.valueNote.toUpperCase()}
              </AppText>
            </View>
          )}
          <AppText
            variant="h2"
            style={[s.title, titleSaysIt && s.titleBig]}
            numberOfLines={2}
          >
            {coupon.title.toUpperCase()}
          </AppText>
          {conditions ? (
            <AppText variant="caption" style={s.terms} numberOfLines={1}>
              {conditions}
            </AppText>
          ) : null}
        </View>
      </View>

      {/* The tear line: dashes, and a notch bitten out top and bottom. */}
      <View style={s.tear} pointerEvents="none">
        <View style={[s.notch, s.notchTop]} />
        <View style={s.dashes} />
        <View style={[s.notch, s.notchBottom]} />
      </View>

      {/* The stub: bright, with the code to carry and the action. */}
      <View style={s.stub}>
        <GradientFill colors={stub} direction="down" />
        <Svg style={s.decor} width="100%" height="100%" pointerEvents="none">
          <Balloon
            id={`${uid}d`}
            cx={96}
            cy={4}
            r={24}
            from="#ffffff"
            to={stub[0]}
          />
          <Circle cx="20%" cy="80%" r={3} fill="#ffffff" opacity={0.7} />
          <Circle cx="70%" cy="60%" r={2} fill="#ffffff" opacity={0.7} />
        </Svg>
        <View style={s.stubSide} pointerEvents="none">
          <AppText variant="label" style={s.stubSideText} numberOfLines={1}>
            LIMITED OFFER
          </AppText>
        </View>
        <View style={s.stubBody}>
          <AppText variant="label" style={s.stubLabel}>
            USE CODE
          </AppText>
          <AppText
            variant="h3"
            style={s.stubCode}
            numberOfLines={2}
            adjustsFontSizeToFit
          >
            {coupon.code}
          </AppText>
          <View style={s.cta}>
            <AppText variant="label" style={s.ctaText} numberOfLines={1}>
              {coupon.ctaLabel}
            </AppText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

/**
 * The coupons this customer could still use.
 *
 * The count beside the title is the real number of cards rather than a fixed
 * label, and the section is not rendered at all when nothing is live — the
 * server only sends coupons that are active, inside their window, with slots
 * left, and not already used up by this customer, so an empty list means there
 * genuinely are none rather than that something failed to load.
 */
export function Offers({ data, onPressOffer, onPressSeeAll }: OffersProps) {
  const [page, setPage] = useState(0);

  return (
    <View>
      <SectionHead
        tone={SECTION_TONE_GRADIENT.offers}
        title={data.title}
        actionLabel="See all"
        onPressAction={onPressSeeAll}
      />
      <FlatList
        data={data.items}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.list}
        /* One card to a screen, so it settles on a card rather than between
           two — which is what makes the dots below mean anything. */
        pagingEnabled
        onMomentumScrollEnd={event => {
          const { contentOffset, layoutMeasurement } = event.nativeEvent;
          setPage(
            Math.round(contentOffset.x / Math.max(1, layoutMeasurement.width)),
          );
        }}
        renderItem={({ item }) => (
          <OfferCard coupon={item} onPress={() => onPressOffer(item)} />
        )}
      />

      {data.items.length > 1 ? (
        <View style={s.dots}>
          {data.items.map((item, index) => (
            <View
              key={item.id}
              style={[s.dot, index === page && s.dotActive]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}

export default Offers;
