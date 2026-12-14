import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Keyboard,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { AppText } from './AppText';
import { EventlyIcon } from './EventlyIcon';
import { useReducedMotion } from './Motion';
import { appHeaderStyles } from './styles';
import { colors, fontWeights, inputTypography, layout } from '../theme';

const ACCENT = '#e9782b';
const WELL = '#f3f3f6';

/**
 * A screen header with search and filter: back, the title, and two round
 * icons on the right.
 *
 * Tapping search grows a search bar out of the icon across the header — the
 * title fades and slides away as it opens — and focuses it. The × shrinks it
 * back into the icon and clears the search. The filter icon opens whatever
 * the screen shows for filters; while any are on, it fills orange and carries
 * a count.
 */
export function SearchFilterHeader({
  title,
  onBack,
  query,
  onQuery,
  placeholder = 'Search',
  onFilter,
  filterCount = 0,
  dark = false,
}: {
  title: string;
  onBack: () => void;
  query: string;
  onQuery: (query: string) => void;
  placeholder?: string;
  onFilter: () => void;
  /** Filters in force — fills the icon and shows the number. */
  filterCount?: number;
  /** For a dark page: white type and icons, translucent wells. Off by default. */
  dark?: boolean;
}) {
  const ink = dark ? '#ffffff' : colors.text;
  const well = dark ? s.wellDark : null;
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(query.length > 0);
  const [width, setWidth] = useState(0);
  const t = useRef(new Animated.Value(open ? 1 : 0)).current;
  const input = useRef<TextInput>(null);

  useEffect(() => {
    if (reduced) {
      t.setValue(open ? 1 : 0);
      if (open) input.current?.focus();
      return;
    }
    Animated.timing(t, {
      toValue: open ? 1 : 0,
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start(() => {
      if (open) input.current?.focus();
    });
  }, [open, reduced, t]);

  const close = () => {
    Keyboard.dismiss();
    onQuery('');
    setOpen(false);
  };

  /* The bar grows from the search icon's 40pt to the row's full width
     (less the filter icon and a gap). */
  const full = Math.max(40, width - 40 - 8);
  const barWidth = t.interpolate({
    inputRange: [0, 1],
    outputRange: [40, full],
  });

  return (
    <View style={appHeaderStyles.container}>
      <Pressable
        onPress={open ? close : onBack}
        style={({ pressed }) => [
          appHeaderStyles.backButton,
          pressed && appHeaderStyles.backButtonPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={open ? 'Close search' : 'Go back'}
        testID="header-back"
      >
        <EventlyIcon
          name="chevron-left"
          size={layout.backIcon}
          color={colors.text}
        />
      </Pressable>

      <View style={s.rest} onLayout={e => setWidth(e.nativeEvent.layout.width)}>
        <Animated.View
          style={[
            s.titleWrap,
            {
              opacity: t.interpolate({
                inputRange: [0, 0.5],
                outputRange: [1, 0],
                extrapolate: 'clamp',
              }),
              transform: [
                {
                  translateX: t.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -24],
                  }),
                },
              ],
            },
          ]}
          pointerEvents={open ? 'none' : 'auto'}
        >
          <AppText
            variant="h3"
            style={[appHeaderStyles.title, dark && s.inkDark]}
            numberOfLines={1}
          >
            {title}
          </AppText>
        </Animated.View>

        <View style={s.icons}>
          <Animated.View style={[s.bar, well, { width: barWidth }]}>
            <Pressable
              onPress={() => setOpen(true)}
              disabled={open}
              hitSlop={6}
              style={s.barIcon}
              accessibilityRole="button"
              accessibilityLabel="Search"
              testID="header-search"
            >
              <EventlyIcon name="magnify" size={21} color={ink} />
            </Pressable>
            {open ? (
              <Animated.View
                style={[
                  s.fieldWrap,
                  {
                    opacity: t.interpolate({
                      inputRange: [0.5, 1],
                      outputRange: [0, 1],
                      extrapolate: 'clamp',
                    }),
                  },
                ]}
              >
                <TextInput
                  ref={input}
                  style={[s.input, dark && s.inkDark]}
                  value={query}
                  onChangeText={onQuery}
                  placeholder={placeholder}
                  placeholderTextColor="#8a8f98"
                  returnKeyType="search"
                  autoCorrect={false}
                  autoCapitalize="none"
                  accessibilityLabel={placeholder}
                  testID="header-search-input"
                />
                <Pressable
                  onPress={close}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                >
                  <EventlyIcon name="close-circle" size={18} color="#8a8f98" />
                </Pressable>
              </Animated.View>
            ) : null}
          </Animated.View>

          <Pressable
            onPress={() => {
              Keyboard.dismiss();
              onFilter();
            }}
            style={({ pressed }) => [
              s.round,
              well,
              filterCount > 0 && s.roundOn,
              pressed && s.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={
              filterCount ? `Filters, ${filterCount} on` : 'Filters'
            }
            testID="header-filter"
          >
            <EventlyIcon
              name="tune-variant"
              size={20}
              color={filterCount > 0 ? '#ffffff' : ink}
            />
            {filterCount > 0 ? (
              <View style={s.badge}>
                <AppText variant="label" style={s.badgeText}>
                  {filterCount}
                </AppText>
              </View>
            ) : null}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  rest: { flex: 1, height: 40, justifyContent: 'center' },
  titleWrap: { position: 'absolute', left: 0, right: 96 },
  icons: {
    position: 'absolute',
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bar: {
    height: 40,
    borderRadius: 20,
    backgroundColor: WELL,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  barIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12,
    gap: 6,
  },
  input: {
    flex: 1,
    color: colors.text,
    ...inputTypography.body,
    paddingVertical: 0,
  },
  round: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: WELL,
  },
  roundOn: { backgroundColor: ACCENT },
  wellDark: { backgroundColor: 'rgba(255,255,255,0.12)' },
  inkDark: { color: '#ffffff' },
  pressed: { opacity: 0.7 },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d9462f',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 10,
    lineHeight: 14,
    ...fontWeights.bold,
  },
});

export default SearchFilterHeader;
