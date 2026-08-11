import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brandTitle}>GigSpace</Text>
            <Text style={styles.brandSubtitle}>Student Freelance Marketplace</Text>
          </View>
          <View style={styles.avatarChip}>
            <Text style={styles.avatarText}>S</Text>
          </View>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroBadge}>ESCROW SECURED</Text>
          <Text style={styles.heroTitle}>Post Gigs, Bid Smart, Get Paid</Text>
          <Text style={styles.heroDesc}>
            Connecting clients & student freelancers with 90/10 split Razorpay escrow payments.
          </Text>
          <View style={styles.heroButtons}>
            <TouchableOpacity style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Browse Gigs</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn}>
              <Text style={styles.secondaryBtnText}>Post a Gig</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sample Gigs List */}
        <Text style={styles.sectionHeading}>Recent Gigs</Text>

        <View style={styles.gigCard}>
          <View style={styles.gigHeader}>
            <Text style={styles.gigTitle}>Logo Design for Cafe</Text>
            <Text style={styles.budgetChip}>₹800–₹1,200</Text>
          </View>
          <Text style={styles.gigDesc}>
            Need a minimal modern logo for my chai cafe in Bangalore. Simple cup motif required.
          </Text>
          <View style={styles.gigFooter}>
            <Text style={styles.gigTag}>Design</Text>
            <Text style={styles.gigMeta}>3 days left · 4 bids</Text>
          </View>
        </View>

        <View style={styles.gigCard}>
          <View style={styles.gigHeader}>
            <Text style={styles.gigTitle}>React Native Landing Page</Text>
            <Text style={styles.budgetChip}>₹2,500–₹4,000</Text>
          </View>
          <Text style={styles.gigDesc}>
            Build responsive screen layouts matching provided Figma design components.
          </Text>
          <View style={styles.gigFooter}>
            <Text style={styles.gigTag}>Dev</Text>
            <Text style={styles.gigMeta}>7 days left · 2 bids</Text>
          </View>
        </View>

        <View style={styles.gigCard}>
          <View style={styles.gigHeader}>
            <Text style={styles.gigTitle}>10 Social Media Posts</Text>
            <Text style={styles.budgetChip}>₹500–₹700</Text>
          </View>
          <Text style={styles.gigDesc}>
            Create graphics and captions for Instagram campaign focused on campus events.
          </Text>
          <View style={styles.gigFooter}>
            <Text style={styles.gigTag}>Content</Text>
            <Text style={styles.gigMeta}>5 days left · 3 bids</Text>
          </View>
        </View>

        {/* Stack Info */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>⚡ Tech Stack & Ownership</Text>
          <Text style={styles.infoItem}>• Sameera: Auth, Gigs, Bids, Escrow Payments</Text>
          <Text style={styles.infoItem}>• Pranav: Real-time Chat, Profiles, Ratings</Text>
          <Text style={styles.infoItem}>• Mobile Client: React Native + Expo (SDK 57)</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  brandTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    color: '#8E8E93',
    fontSize: 13,
    marginTop: 2,
  },
  avatarChip: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EEEDFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#3C3489',
    fontWeight: '700',
    fontSize: 16,
  },
  heroCard: {
    backgroundColor: '#1C1C24',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#3C3489',
    marginBottom: 24,
  },
  heroBadge: {
    color: '#7F77DD',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  heroDesc: {
    color: '#A1A1AA',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 16,
  },
  heroButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  primaryBtn: {
    backgroundColor: '#3C3489',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  secondaryBtn: {
    backgroundColor: '#E1F5EE',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  secondaryBtnText: {
    color: '#085041',
    fontWeight: '600',
    fontSize: 13,
  },
  sectionHeading: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  gigCard: {
    backgroundColor: '#18181B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#27272A',
    marginBottom: 12,
  },
  gigHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  gigTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  budgetChip: {
    color: '#1D9E75',
    fontSize: 12,
    fontWeight: '700',
    backgroundColor: '#E1F5EE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },
  gigDesc: {
    color: '#9CA3AF',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 10,
  },
  gigFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gigTag: {
    color: '#D4D4D8',
    fontSize: 11,
    backgroundColor: '#27272A',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  gigMeta: {
    color: '#71717A',
    fontSize: 11,
  },
  infoBox: {
    backgroundColor: '#12121A',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#3F3F46',
    marginTop: 12,
    marginBottom: 20,
  },
  infoTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  infoItem: {
    color: '#A1A1AA',
    fontSize: 12,
    marginBottom: 4,
  },
});
