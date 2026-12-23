import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigate } from 'react-router-native';
import { useDebounce } from 'use-debounce';
import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';
import theme from '../theme';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  header: {
    padding: 10,
    gap: 8,
  },
  searchInput: {
    backgroundColor: theme.colors.white,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
  },
  pickerWrapper: {
    backgroundColor: theme.colors.white,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#cccccc',
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

export class RepositoryListContainer extends React.Component {
  renderHeader = () => {
    const { selectedOrder, onOrderChange, searchKeyword, onSearchChange } = this.props;
    if (!onOrderChange && !onSearchChange) {
      return null;
    }

    return (
      <View style={styles.header}>
        {onSearchChange && (
          <TextInput
            style={styles.searchInput}
            placeholder="Search repositories..."
            value={searchKeyword}
            onChangeText={onSearchChange}
          />
        )}
        {onOrderChange && (
          <View style={styles.pickerWrapper}>
            <Picker selectedValue={selectedOrder} onValueChange={onOrderChange}>
              <Picker.Item label="Latest repositories" value="latest" />
              <Picker.Item label="Highest rated repositories" value="highest" />
              <Picker.Item label="Lowest rated repositories" value="lowest" />
            </Picker>
          </View>
        )}
      </View>
    );
  };

  render() {
    const { repositories, onEndReach, onPressItem } = this.props;
    const repositoryNodes = repositories
      ? repositories.edges.map((edge) => edge.node)
      : [];

    return (
      <FlatList
        data={repositoryNodes}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={this.renderHeader}
        keyExtractor={(item) => item.id}
        onEndReached={onEndReach}
        onEndReachedThreshold={0.5}
        renderItem={({ item }) => (
          <Pressable onPress={() => onPressItem && onPressItem(item.id)}>
            <RepositoryItem repository={item} />
          </Pressable>
        )}
      />
    );
  }
}

const ORDER_VARIABLES = {
  latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highest: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowest: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

const RepositoryList = () => {
  const [selectedOrder, setSelectedOrder] = useState('latest');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearch] = useDebounce(searchKeyword, 500);
  const navigate = useNavigate();

  const orderVars = ORDER_VARIABLES[selectedOrder];
  const { repositories, fetchMore } = useRepositories({
    first: 8,
    ...orderVars,
    searchKeyword: debouncedSearch,
  });

  return (
    <RepositoryListContainer
      repositories={repositories}
      selectedOrder={selectedOrder}
      onOrderChange={setSelectedOrder}
      searchKeyword={searchKeyword}
      onSearchChange={setSearchKeyword}
      onEndReach={fetchMore}
      onPressItem={(id) => navigate(`/repositories/${id}`)}
    />
  );
};

export default RepositoryList;
