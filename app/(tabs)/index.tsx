import Suggestion from '../../components/cards/suggestion';
import UpcomingEvents from '../../components/cards/upcomingEvents';
import UpcomingEventDetail from '../pages/upcomingEventDetail';
import { useAuth } from '../../contexts/auth-context';
import { faBell } from '@fortawesome/free-regular-svg-icons';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { useState } from 'react';
import { TextInput as RNTextInput, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../constants/theme';

export default function HomeScreen() {
  const { user, signOut } = useAuth();
  const [searchInput, setSearchInput] = useState('');
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTextContainer}>
            <Text style={styles.locationLabel}>Find events near</Text>
            <Text style={styles.locationText}>Navi Mumbai</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton} onPress={() => { }}>
            <FontAwesomeIcon
              icon={faBell as any}
              size={24}
              color={Colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar Section */}
        <View style={styles.searchContainer}>
          <FontAwesomeIcon
            icon={faSearch as any}
            size={18}
            color={Colors.primary}
            style={styles.searchIcon}
          />
          <RNTextInput
            placeholder="Search events, organizers and more"
            value={searchInput}
            onChangeText={setSearchInput}
            style={styles.searchInput}
            placeholderTextColor="rgba(33, 6, 91, 0.3)"
          />
        </View>


        {/* Upcoming events */}
        <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={styles.welcomeText}>Upcoming events</Text>
          <Button onPress={() => { navigation.navigate('UpcomingEventDetail') }}>See All</Button>
        </View>
        <UpcomingEvents />

        {/* Suggestions for you */}
        <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={styles.welcomeText}>Suggestions for you</Text>
          <Button>See All</Button>
        </View>
        <Suggestion />
        {/* Who to follow */}

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTextContainer: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 14,
    color: Colors.primary,
    marginBottom: 4,
  },
  locationText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.secondary,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.searchBar,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 32,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.primary
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 16,
  },
  emailText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  logoutButton: {
    marginTop: 16,
    borderColor: Colors.primary,
  },
});
