import { FlatList, StyleSheet, View } from 'react-native';
import { useMutation, useQuery } from '@apollo/client/react';
import { ME } from '../graphql/queries';
import { DELETE_REVIEW } from '../graphql/mutations';
import ReviewItem from './ReviewItem';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const MyReviews = () => {
  const { data, refetch } = useQuery(ME, {
    variables: { includeReviews: true },
    fetchPolicy: 'cache-and-network',
  });
  const [deleteReview] = useMutation(DELETE_REVIEW);

  const handleDelete = async (id) => {
    await deleteReview({ variables: { id } });
    await refetch();
  };

  const reviews = data?.me?.reviews
    ? data.me.reviews.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ReviewItem
          review={item}
          showRepository
          onDelete={(id) => void handleDelete(id)}
        />
      )}
    />
  );
};

export default MyReviews;
