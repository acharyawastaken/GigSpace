import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  const categories = ['All Gigs', 'Design', 'Development', 'Writing', 'Marketing', 'Video'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageTitle}>Explore Gigs</Text>
        <Text style={styles.pageSubtitle}>Find student projects & freelance opportunities</Text>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search logo design, React Native, writing..."
            placeholderTextColor="#71717A"
          />
        </View>

        {/* Categories Horizontal Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
          {categories.map((cat, index) => (
            <TouchableOpacity
              key={cat}
              style={[styles.categoryChip, index === 0 && styles.activeCategoryChip]}>
              <Text style={[styles.categoryText, index === 0 && styles.activeCategoryText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Section */}
        <Text style={styles.sectionTitle}>Featured Opportunities</Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Mobile App Wireframing</Text>
            <Text style={styles.priceTag}>₹1,500</Text>
          </View>
          <Text style={styles.cardDesc}>Create 5 screen lo-fi layouts for a campus event discovery app.</Text>
          <View style={styles.cardMeta}>
            <Text style={styles.metaChip}>🎨 UI/UX Design</Text>
            <Text style={styles.metaTime}>2 days left</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Python Web Scraper Script</Text>
            <Text style={styles.priceTag}>₹900</Text>
          </View>
          <Text style={styles.cardDesc}>Extract product pricing data into structured CSV format.</Text>
          <View style={styles.cardMeta}>
            <Text style={styles.metaChip}>💻 Python / Dev</Text>
            <Text style={styles.metaTime}>4 days left</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Blog Article: AI Tools 2026</Text>
            <Text style={styles.priceTag}>₹600</Text>
          </View>
          <Text style={styles.cardDesc}>Write a 1200-word SEO article analyzing modern agentic AI tools.</Text>
          <View style={styles.cardMeta}>
            <Text style={styles.metaChip}>📝 Content Writing</Text>
            <Text style={styles.metaTime}>1 day left</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F13',
  },
  scrollContent: {
    padding: 20,
  },
  pageTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
  },
  pageSubtitle: {
    color: '#A1A1AA',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#18181B',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#27272A',
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 10,
    fontSize: 14,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 13,
  },
  categoriesRow: {
    marginBottom: 24,
  },
  categoryChip: {
    backgroundColor: '#18181B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#27272A',
  },
  activeCategoryChip: {
    backgroundColor: '#3C3489',
    borderColor: '#7F77DD',
  },
  categoryText: {
    color: '#A1A1AA',
    fontSize: 12,
    fontWeight: '600',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  card: {
    backgroundColor: '#18181B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#27272A',
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  priceTag: {
    color: '#1D9E75',
    fontSize: 13,
    fontWeight: '700',
  },
  cardDesc: {
    color: '#9CA3AF',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
  },
  cardMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaChip: {
    color: '#E1F5EE',
    fontSize: 11,
    backgroundColor: '#085041',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  metaTime: {
    color: '#71717A',
    fontSize: 11,
  },
});
