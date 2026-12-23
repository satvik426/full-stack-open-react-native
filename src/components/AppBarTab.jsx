import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';
import Text from './Text';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  text: {
    color: '#ffffff',
  },
});

const AppBarTab = ({ title, to, onPress }) => {
  if (to) {
    return (
      <Link to={to} style={styles.tab}>
        <Text fontWeight="bold" fontSize="subheading" style={styles.text}>
          {title}
        </Text>
      </Link>
    );
  }

  return (
    <Pressable onPress={onPress} style={styles.tab}>
      <Text fontWeight="bold" fontSize="subheading" style={styles.text}>
        {title}
      </Text>
    </Pressable>
  );
};

export default AppBarTab;
