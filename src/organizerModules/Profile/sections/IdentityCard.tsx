import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, View } from 'react-native';
import { AppText, EventlyIcon } from '../../../Components';
import { OUI, OrgPill, OrgStatStrip } from '../../Shared/ui';
import { PROFILE_COPY as COPY } from '../constants';
import { identityStyles as s } from '../styles';
import type { IdentityModel } from '../types';

/**
 * Who the organizer is to customers, flat on the page: photo (tap to change)
 * in an orange ring, name, category and city, whether the profile is live and
 * the tier, an Edit pill — then the three numbers customers judge by.
 */
export function IdentityCard({
  identity,
  uploading,
  onChangePhoto,
  onEdit,
}: {
  identity: IdentityModel;
  uploading: boolean;
  onChangePhoto: () => void;
  onEdit: () => void;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [identity.photoUrl]);
  const showPhoto = identity.photoUrl !== '' && !failed;

  return (
    <View>
      <View style={s.row}>
        <Pressable
          onPress={onChangePhoto}
          disabled={uploading}
          accessibilityRole="button"
          accessibilityLabel={COPY.changePhoto}
        >
          <View style={s.ring}>
            <View style={s.avatar}>
              {uploading ? (
                <ActivityIndicator color={OUI.accent} />
              ) : showPhoto ? (
                <Image
                  source={{ uri: identity.photoUrl }}
                  style={s.avatarImage}
                  onError={() => setFailed(true)}
                />
              ) : (
                <AppText variant="h2" style={s.avatarText}>
                  {identity.initials}
                </AppText>
              )}
            </View>
            <View style={s.camera}>
              <EventlyIcon name="camera" size={13} color="#ffffff" />
            </View>
          </View>
        </Pressable>

        <View style={s.text}>
          <AppText variant="h3" style={s.name} numberOfLines={1}>
            {identity.name}
          </AppText>
          {identity.subtitle ? (
            <AppText variant="caption" style={s.subtitle} numberOfLines={1}>
              {identity.subtitle}
            </AppText>
          ) : null}
          <View style={s.badges}>
            <OrgPill
              label={identity.isLive ? COPY.live : COPY.notLive}
              tone={identity.isLive ? 'green' : 'neutral'}
            />
            <OrgPill label={identity.tier} tone="amber" icon="medal-outline" />
          </View>
        </View>

        <Pressable
          style={({ pressed }) => [s.edit, pressed && s.pressed]}
          onPress={onEdit}
          accessibilityRole="button"
          accessibilityLabel={COPY.editTitle}
        >
          <EventlyIcon name="pencil-outline" size={14} color={OUI.accent} />
          <AppText variant="caption" style={s.editText}>
            {COPY.edit}
          </AppText>
        </Pressable>
      </View>

      <View style={s.stats}>
        <OrgStatStrip
          items={[
            {
              key: 'rating',
              icon: 'star-outline',
              value: identity.rating,
              label: COPY.rating,
            },
            {
              key: 'reviews',
              icon: 'message-star-outline',
              value: String(identity.reviews),
              label: COPY.reviews,
            },
            {
              key: 'events',
              icon: 'calendar-check-outline',
              value: String(identity.events),
              label: COPY.events,
            },
          ]}
        />
      </View>
    </View>
  );
}

export default IdentityCard;
