import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { format } from 'date-fns';
import { useNavigate } from 'react-router-native';
import theme from '../theme';
import Text from './Text';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  row: {
    flexDirection: 'row',
  },
  ratingCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  ratingText: {
    color: theme.colors.primary,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  viewButton: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 10,
    alignItems: 'center',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: theme.colors.error,
    borderRadius: 4,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.white,
  },
});

const ReviewItem = ({ review, showRepository = false, onDelete }) => {
  const navigate = useNavigate();
  const formattedDate = format(new Date(review.createdAt), 'dd MMM yyyy');
  const heading = showRepository && review.repository
    ? review.repository.fullName
    : review.user?.username || 'Anonymous';

  const confirmDelete = () => {
    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => onDelete(review.id) },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.ratingCircle}>
          <Text fontWeight="bold" fontSize="subheading" style={styles.ratingText}>
            {review.rating}
          </Text>
        </View>
        <View style={styles.content}>
          <Text fontWeight="bold" fontSize="subheading">
            {heading}
          </Text>
          <Text color="textSecondary">{formattedDate}</Text>
          {review.text ? <Text>{review.text}</Text> : null}
        </View>
      </View>

      {showRepository && (
        <View style={styles.actions}>
          <Pressable
            style={styles.viewButton}
            onPress={() => navigate(`/repositories/${review.repositoryId}`)}
          >
            <Text fontWeight="bold" style={styles.buttonText}>
              View repository
            </Text>
          </Pressable>
          {onDelete && (
            <Pressable style={styles.deleteButton} onPress={confirmDelete}>
              <Text fontWeight="bold" style={styles.buttonText}>
                Delete review
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
};

export default ReviewItem;
