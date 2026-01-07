// app/(tabs)/index.tsx
import { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  TextInput,
  Alert,
} from "react-native";

// TODO: replace with your real events data or import from a local file
const events = [
  { id: "1", title: "Sample event 1" },
  { id: "2", title: "Sample event 2" },
];

type Event = {
  id: string;
  title: string;
};

export default function HomeScreen() {
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(events);
  const [isLoading, setIsLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "register">("signin");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const renderEvent = ({ item }: { item: Event }) => {
    const isFavorite = favorites.includes(item.id);

    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
          <Text style={styles.favoriteText}>{isFavorite ? "♥" : "♡"}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const handleAuthSubmit = () => {
    if (!authEmail) return;
    setUser({ email: authEmail });
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setShowAccountMenu(false);
    setUser(null);
    setAuthEmail("");
    setAuthPassword("");
    setAuthMode("signin");
    Alert.alert("Logged out", "You have been logged out successfully.");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Hero */}
      <View style={styles.hero}>
        <Image
          source={require("../../assets/images/hype1.png")} // put hype1.png in /assets
          style={styles.heroLogo}
          resizeMode="contain"
        />

        {user ? (
          <TouchableOpacity
            style={styles.heroAccountPill}
            onPress={() => setShowAccountMenu((p) => !p)}
          >
            <View style={styles.heroAccountAvatar}>
              <Text style={styles.heroAccountAvatarText}>
                {user.email?.charAt(0)?.toUpperCase() || "U"}
              </Text>
            </View>
            <View>
              <Text style={styles.heroAccountLabel}>Signed in</Text>
              <Text style={styles.heroAccountEmail}>{user.email}</Text>
            </View>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.heroSignInBtn}
            onPress={() => {
              setAuthMode("signin");
              setShowAuthModal(true);
            }}
          >
            <Text style={styles.heroSignInText}>Sign in</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.heroTitle}>hype</Text>
        <Text style={styles.heroSubtitle}>
          Second-hand tickets, zero second thoughts.
        </Text>
      </View>

      {/* Events */}
      {isLoading ? (
        <Text style={styles.loadingText}>Loading events…</Text>
      ) : filteredEvents.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyTitle}>No events found</Text>
          <Text style={styles.emptyMessage}>
            Try adjusting your search filters or check back later for new
            events.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          renderItem={renderEvent}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Account menu */}
      {user && showAccountMenu && (
        <View style={styles.accountMenu}>
          <TouchableOpacity
            style={styles.accountMenuItem}
            onPress={() => {
              setShowAccountMenu(false);
              setAuthMode("signin");
              setShowAuthModal(true);
            }}
          >
            <Text style={styles.accountMenuText}>Account</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.accountMenuItem}
            onPress={() => {
              setShowAccountMenu(false);
              setUser(null);
              setAuthEmail("");
              setAuthPassword("");
              setAuthMode("signin");
              setShowAuthModal(true);
            }}
          >
            <Text style={styles.accountMenuText}>Switch account</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.accountMenuItem}
            onPress={handleLogout}
          >
            <Text style={styles.accountMenuText}>Log out</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Auth modal */}
      <Modal
        visible={showAuthModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAuthModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => setShowAuthModal(false)}
                style={styles.modalBackBtn}
              >
                <Text style={styles.modalBackText}>←</Text>
              </TouchableOpacity>
              <Text style={styles.modalTitle}>
                {authMode === "signin" ? "Sign in" : "Create account"}
              </Text>
            </View>

            <Text style={styles.modalSubtitle}>
              Use your email to {authMode === "signin" ? "sign in" : "register"}
              .
            </Text>

            <View style={styles.modalForm}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                placeholder="you@example.com"
                value={authEmail}
                onChangeText={setAuthEmail}
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                secureTextEntry
                placeholder="••••••••"
                value={authPassword}
                onChangeText={setAuthPassword}
              />

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={handleAuthSubmit}
              >
                <Text style={styles.primaryBtnText}>
                  {authMode === "signin" ? "Sign in" : "Register"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalFooter}>
              <Text style={styles.footerText}>
                {authMode === "signin"
                  ? "Don't have an account?"
                  : "Already have an account?"}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  setAuthMode((m) => (m === "signin" ? "register" : "signin"))
                }
              >
                <Text style={styles.footerLink}>
                  {authMode === "signin" ? "Register now" : "Sign in"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816" },
  hero: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  heroLogo: { width: 40, height: 40, marginBottom: 8 },
  heroTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffffff",
    marginTop: 8,
  },
  heroSubtitle: { fontSize: 14, color: "#cbd5f5", marginTop: 4 },
  heroSignInBtn: {
    alignSelf: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#2563eb",
  },
  heroSignInText: { color: "#ffffff", fontWeight: "600" },
  heroAccountPill: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#111827",
  },
  heroAccountAvatar: {
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: "#4b5563",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  heroAccountAvatarText: { color: "#ffffff", fontWeight: "600" },
  heroAccountLabel: { fontSize: 10, color: "#9ca3af" },
  heroAccountEmail: { fontSize: 12, color: "#e5e7eb" },
  loadingText: {
    textAlign: "center",
    color: "#ffffff",
    marginTop: 24,
  },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  card: {
    backgroundColor: "#111827",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
  favoriteText: { fontSize: 20, color: "#f97316" },
  emptyState: {
    alignItems: "center",
    paddingTop: 32,
    paddingHorizontal: 24,
  },
  emptyEmoji: { fontSize: 32, marginBottom: 8 },
  emptyTitle: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  emptyMessage: { color: "#9ca3af", textAlign: "center" },
  accountMenu: {
    position: "absolute",
    top: 80,
    right: 16,
    backgroundColor: "#111827",
    borderRadius: 8,
    paddingVertical: 8,
    width: 180,
  },
  accountMenuItem: { paddingHorizontal: 12, paddingVertical: 8 },
  accountMenuText: { color: "#e5e7eb" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  modalCard: {
    backgroundColor: "#020617",
    borderRadius: 16,
    padding: 16,
  },
  modalHeader: { flexDirection: "row", alignItems: "center" },
  modalBackBtn: { marginRight: 8 },
  modalBackText: { color: "#e5e7eb", fontSize: 20 },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ffffff",
  },
  modalSubtitle: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 8,
    marginBottom: 16,
  },
  modalForm: { gap: 8 },
  label: { color: "#e5e7eb", fontSize: 12, marginTop: 8 },
  input: {
    borderRadius: 8,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1f2937",
    color: "#e5e7eb",
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 4,
  },
  primaryBtn: {
    marginTop: 16,
    borderRadius: 999,
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    alignItems: "center",
  },
  primaryBtnText: {
    color: "#ffffff",
    fontWeight: "600",
  },
  modalFooter: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  footerText: { color: "#9ca3af", fontSize: 12 },
  footerLink: { color: "#60a5fa", fontSize: 12, fontWeight: "500" },
});


