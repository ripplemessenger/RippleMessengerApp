import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useTranslation } from "react-i18next";

import BulletinListScreen from "../components/Bulletin/BulletinListScreen";
import { selectTagBulletins } from "../selectors";
import { RequestTagBulletin } from "../store/sagas/messenger.actions";
import { dbAPI } from "../db";

/**
 * TagBulletins — displays bulletins filtered by a specific tag.
 * Accessed via route.params.tag. Thin wrapper over the shared
 * BulletinListScreen (see docs/component-analysis.md).
 *
 * Also shows co-occurring tags (tags that appear on the same bulletins)
 * as a row of chips in the header — tap one to navigate to that tag.
 */
export default function TagBulletins({ route, navigation }) {
  const { t } = useTranslation();
  const { tag } = route.params ?? {};
  const [cooccurringTags, setCooccurringTags] = useState([]);

  // Fetch co-occurring tags when the tag changes
  useEffect(() => {
    if (!tag) {
      setCooccurringTags([]);
      return;
    }
    let cancelled = false;
    dbAPI
      .getCooccurringTags([tag])
      .then((tags) => {
        if (!cancelled) setCooccurringTags(tags.slice(0, 10));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [tag]);

  const handleCooccurringTagPress = (tagName) => {
    navigation.navigate("TagBulletins", { tag: tagName });
  };

  const cooccurringRow =
    cooccurringTags.length > 0 ? (
      <View className="mt-2">
        <Text className="text-xs text-text-secondary/70 mb-1.5">
          {t("bulletin.cooccurring_tags")}
        </Text>
        <View className="flex-row flex-wrap gap-1.5">
          {cooccurringTags.map((tagName) => (
            <TouchableOpacity
              key={tagName}
              onPress={() => handleCooccurringTagPress(tagName)}
              className="bg-primary/15 px-2.5 py-1 rounded-full"
              activeOpacity={0.6}
            >
              <Text className="text-xs text-primary">#{tagName}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    ) : null;

  return (
    <BulletinListScreen
      navigation={navigation}
      selector={selectTagBulletins}
      loadAction={RequestTagBulletin}
      loadParams={{ tag }}
      guardParam="tag"
      icon="pricetag"
      title={tag ? `#${tag}` : t("ui.tag")}
      headerExtra={cooccurringRow}
      countText={(count) => t("ui.tag_count", { count })}
      emptyIcon="pricetag-outline"
      emptyTitle={t("ui.no_posts_found")}
      emptyHint={(ctx) =>
        tag ? ctx.t("ui.tag_no_posts", { tag }) : ctx.t("ui.tag_select")
      }
    />
  );
}
