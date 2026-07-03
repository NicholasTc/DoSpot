import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { colors, radii, spacing } from '@/src/constants/theme';
import { searchPlaces } from '@/src/services/mapbox';
import { PlaceSearchResult } from '@/src/types';

type PlaceSearchInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  onSelect: (result: PlaceSearchResult) => void;
  selected?: PlaceSearchResult | null;
};

export function PlaceSearchInput({
  value,
  onChangeText,
  onSelect,
  selected,
}: PlaceSearchInputProps) {
  const [results, setResults] = useState<PlaceSearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (!value.trim() || selected?.name === value) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        const nextResults = await searchPlaces(value);
        setResults(nextResults);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timeout);
  }, [value, selected?.name]);

  return (
    <View>
      <Text style={styles.label}>Place</Text>
      <TextInput
        style={styles.input}
        placeholder="Search for a place"
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
      />
      {loading ? <ActivityIndicator style={styles.loader} color={colors.primary} /> : null}
      {results.length > 0 ? (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          style={styles.results}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable style={styles.resultRow} onPress={() => onSelect(item)}>
              <Text style={styles.resultTitle}>{item.name}</Text>
              {item.address ? <Text style={styles.resultAddress}>{item.address}</Text> : null}
            </Pressable>
          )}
        />
      ) : null}
      {selected ? (
        <Text style={styles.selected}>
          Selected: {selected.address ?? selected.name}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: 16,
  },
  loader: {
    marginTop: spacing.sm,
  },
  results: {
    maxHeight: 180,
    marginTop: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  resultRow: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  resultTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  resultAddress: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  selected: {
    marginTop: spacing.sm,
    fontSize: 13,
    color: colors.success,
  },
});
