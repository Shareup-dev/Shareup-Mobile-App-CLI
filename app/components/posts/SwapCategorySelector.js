/* eslint-disable no-unused-vars */
import React, {useState} from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import colors from '../../config/colors';
import defaultStyles from '../../config/styles';

const swapCategories = [
  {id: 1, name: 'Electronics', icon: '📱'},
  {id: 2, name: 'Clothing', icon: '👔'},
  {id: 3, name: 'Books', icon: '📚'},
  {id: 4, name: 'Toys', icon: '🧸'},
  {id: 5, name: 'Sports', icon: '⚽'},
  {id: 6, name: 'Home & Garden', icon: '🏠'},
  {id: 7, name: 'Vehicles', icon: '🚗'},
  {id: 8, name: 'Other', icon: '📦'},
];

export default function SwapCategorySelector({
  selectedCategory,
  onCategorySelect,
  style,
}) {
  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.title, defaultStyles.fontWeightMedium]}>
        Select Swap Category
      </Text>
      <View style={styles.categoriesGrid}>
        {swapCategories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryItem,
              selectedCategory?.id === category.id && styles.selectedCategory,
            ]}
            onPress={() => onCategorySelect(category)}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text
              style={[
                styles.categoryName,
                selectedCategory?.id === category.id &&
                  styles.selectedCategoryText,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
  },
  title: {
    fontSize: 16,
    color: colors.dark,
    marginBottom: 15,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryItem: {
    alignItems: 'center',
    backgroundColor: colors.lighterGray,
    borderRadius: 8,
    padding: 10,
    margin: 5,
    width: '22%',
    minHeight: 70,
    justifyContent: 'center',
  },
  selectedCategory: {
    backgroundColor: colors.iondigoDye,
  },
  categoryIcon: {
    fontSize: 20,
    marginBottom: 5,
  },
  categoryName: {
    fontSize: 12,
    color: colors.dimGray,
    textAlign: 'center',
  },
  selectedCategoryText: {
    color: colors.white,
    fontWeight: '600',
  },
});
