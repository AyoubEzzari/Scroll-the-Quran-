import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, Pressable, ScrollView, StyleSheet,
  StatusBar, TextInput, Platform
} from "react-native";
import { useAudioPlayer } from "expo-audio";

// Prototype content only. Replace/extend this sample with a licensed, verified
// Quran text + translation dataset before public release.
const SAMPLE_VERSES = [
  {
    id: "94:5-6",
    surah: "Ash-Sharh",
    reference: "94:5–6",
    theme: "HOPE & PATIENCE",
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    translations: {
      en: "For indeed, with hardship comes ease. Indeed, with hardship comes ease.",
      fr: "À côté de la difficulté est, certes, une facilité. À côté de la difficulté est, certes, une facilité.",
      es: "Ciertamente, junto a la dificultad hay facilidad. Ciertamente, junto a la dificultad hay facilidad.",
      ar: "النص العربي للآيات هو النص الأصلي؛ اختر ترجمة أخرى لعرض المعنى."
    },
    audioUrl: null
  },
  {
    id: "2:286",
    surah: "Al-Baqarah",
    reference: "2:286",
    theme: "STRENGTH & TRUST",
    arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    translations: {
      en: "Allah does not burden a soul beyond what it can bear.",
      fr: "Allah n'impose à aucune âme une charge supérieure à sa capacité.",
      es: "Allah no exige a nadie por encima de sus posibilidades.",
      ar: "النص العربي للآيات هو النص الأصلي؛ اختر ترجمة أخرى لعرض المعنى."
    },
    audioUrl: null
  },
  {
    id: "13:28",
    surah: "Ar-Ra'd",
    reference: "13:28",
    theme: "PEACE & REMEMBRANCE",
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    translations: {
      en: "Surely in the remembrance of Allah do hearts find comfort.",
      fr: "N'est-ce point par l'évocation d'Allah que se tranquillisent les cœurs ?",
      es: "¿Acaso no es con el recuerdo de Allah que se sosiegan los corazones?",
      ar: "النص العربي للآيات هو النص الأصلي؛ اختر ترجمة أخرى لعرض المعنى."
    },
    audioUrl: null
  }
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "es", label: "Español" },
  { code: "ar", label: "العربية" }
];

const TABS = [
  { id: "Home", icon: "⌂" },
  { id: "Quran", icon: "▤" },
  { id: "Listen", icon: "♫" },
  { id: "Saved", icon: "♡" },
  { id: "Settings", icon: "⚙" }
];

export default function App() {
  const [tab, setTab] = useState("Home");
  const [index, setIndex] = useState(0);
  const [language, setLanguage] = useState("en");
  const [saved, setSaved] = useState([]);
  const [query, setQuery] = useState("");
  const [playing, setPlaying] = useState(false);

  const verse = SAMPLE_VERSES[index];
  const player = useAudioPlayer(verse?.audioUrl ?? null);

  const filteredVerses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_VERSES;
    return SAMPLE_VERSES.filter(v =>
      `${v.surah} ${v.reference} ${v.theme}`.toLowerCase().includes(q)
    );
  }, [query]);

  const toggleSaved = (id) => {
    setSaved(current => current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id]);
  };

  const selectVerse = (id) => {
    const next = SAMPLE_VERSES.findIndex(v => v.id === id);
    if (next >= 0) {
      setIndex(next);
      setTab("Home");
      setPlaying(false);
    }
  };

  const playAudio = () => {
    if (!verse?.audioUrl) return;
    if (playing) {
      player.pause();
      setPlaying(false);
    } else {
      player.play();
      setPlaying(true);
    }
  };

  const renderVerseCard = (item, compact = false) => (
    <View key={item.id} style={[styles.verseCard, compact && styles.compactCard]}>
      <Text style={styles.eyebrow}>{item.theme}</Text>
      <Text style={styles.reference}>{item.surah} · {item.reference}</Text>
      <Text style={styles.arabic} accessibilityRole="text">{item.arabic}</Text>
      <View style={styles.rule} />
      <Text style={styles.eyebrow}>TRANSLATION · {LANGUAGES.find(l => l.code === language)?.label}</Text>
      <Text style={styles.translation}>{item.translations[language] || item.translations.en}</Text>
      <View style={styles.actions}>
        <Pressable onPress={() => toggleSaved(item.id)} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>
            {saved.includes(item.id) ? "♥ Saved" : "♡ Save"}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            if (Platform.OS === "web" && navigator?.clipboard) {
              navigator.clipboard.writeText(`${item.arabic}\n${item.surah} ${item.reference}\n${item.translations[language]}`);
            }
          }}
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryButtonText}>Copy</Text>
        </Pressable>
      </View>
    </View>
  );

  const renderHome = () => (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>A MOMENT OF REFLECTION</Text>
        <Text style={styles.heroTitle}>Find peace in every verse.</Text>
        <Text style={styles.muted}>Read slowly. Reflect deeply.</Text>
      </View>
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>Discover the Quran</Text>
        <Text style={styles.counter}>{index + 1} / {SAMPLE_VERSES.length}</Text>
      </View>
      {renderVerseCard(verse)}
      <View style={styles.languageRow}>
        {LANGUAGES.map(lang => (
          <Pressable key={lang.code} onPress={() => setLanguage(lang.code)}
            style={[styles.languageChip, language === lang.code && styles.languageChipActive]}>
            <Text style={[styles.languageText, language === lang.code && styles.languageTextActive]}>{lang.label}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.navigationRow}>
        <Pressable disabled={index === 0} onPress={() => { setIndex(i => i - 1); setPlaying(false); }}
          style={[styles.navButton, index === 0 && styles.disabledButton]}>
          <Text style={styles.navText}>‹ Previous</Text>
        </Pressable>
        <Pressable onPress={() => { setIndex(i => (i + 1) % SAMPLE_VERSES.length); setPlaying(false); }}
          style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Next verse ›</Text>
        </Pressable>
      </View>
      <Text style={styles.disclaimer}>Prototype sample only · Verify Quran text and translations against approved sources before publication.</Text>
    </ScrollView>
  );

  const renderQuran = () => (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Quran library</Text>
      <Text style={styles.muted}>Browse sample verses. Full 114-surah catalogue is the next integration step.</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search Surah or reference"
        placeholderTextColor="#82968A" style={styles.search} />
      {filteredVerses.map(item => (
        <Pressable key={item.id} onPress={() => selectVerse(item.id)} style={styles.listItem}>
          <View>
            <Text style={styles.listTitle}>{item.surah}</Text>
            <Text style={styles.muted}>{item.reference} · {item.theme}</Text>
          </View>
          <Text style={styles.gold}>›</Text>
        </Pressable>
      ))}
    </ScrollView>
  );

  const renderListen = () => (
    <View style={[styles.content, styles.centered]}>
      <Text style={styles.bigIcon}>♫</Text>
      <Text style={styles.sectionTitle}>Listen to the Quran</Text>
      <Text style={[styles.muted, styles.centerText]}>
        Recitation playback is wired into the app. Add a verified recitation audio URL to a verse's audioUrl field to enable playback.
      </Text>
      <View style={styles.playerCard}>
        <Text style={styles.eyebrow}>CURRENT VERSE</Text>
        <Text style={styles.listTitle}>{verse.surah} · {verse.reference}</Text>
        <Pressable onPress={playAudio} disabled={!verse.audioUrl}
          style={[styles.primaryButton, !verse.audioUrl && styles.disabledButton]}>
          <Text style={styles.primaryButtonText}>{verse.audioUrl ? (playing ? "Pause recitation" : "Play recitation") : "Audio source not configured"}</Text>
        </Pressable>
      </View>
      <Text style={styles.disclaimer}>We will only publish audio from a source whose reuse and streaming terms have been checked.</Text>
    </View>
  );

  const renderSaved = () => {
    const items = SAMPLE_VERSES.filter(v => saved.includes(v.id));
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Saved verses</Text>
        {items.length === 0
          ? <Text style={styles.muted}>Your collection starts here. Save a verse from the Home feed.</Text>
          : items.map(item => (
            <Pressable key={item.id} onPress={() => selectVerse(item.id)}>
              {renderVerseCard(item, true)}
            </Pressable>
          ))}
      </ScrollView>
    );
  };

  const renderSettings = () => (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Settings</Text>
      <Text style={styles.eyebrow}>DISPLAY LANGUAGE</Text>
      {LANGUAGES.map(lang => (
        <Pressable key={lang.code} onPress={() => setLanguage(lang.code)} style={styles.listItem}>
          <Text style={styles.listTitle}>{lang.label}</Text>
          <Text style={styles.gold}>{language === lang.code ? "✓" : ""}</Text>
        </Pressable>
      ))}
      <View style={styles.rule} />
      <Text style={styles.listTitle}>Scroll the Quran</Text>
      <Text style={styles.muted}>Version 0.2 prototype · Dark emerald theme · Accounts not required</Text>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View style={styles.logo}><Text style={styles.logoText}>☾</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>Scroll the Quran</Text>
          <Text style={styles.tagline}>A journey through the words of Allah</Text>
        </View>
        <Text style={styles.headerMark}>✧</Text>
      </View>
      <View style={styles.main}>
        {tab === "Home" && renderHome()}
        {tab === "Quran" && renderQuran()}
        {tab === "Listen" && renderListen()}
        {tab === "Saved" && renderSaved()}
        {tab === "Settings" && renderSettings()}
      </View>
      <View style={styles.tabBar}>
        {TABS.map(item => (
          <Pressable key={item.id} onPress={() => setTab(item.id)} style={styles.tab}>
            <Text style={[styles.tabIcon, tab === item.id && styles.tabActive]}>{item.icon}</Text>
            <Text style={[styles.tabLabel, tab === item.id && styles.tabActive]}>{item.id}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0B1712" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 18, paddingVertical: 14, gap: 12, borderBottomWidth: 1, borderBottomColor: "#23392D" },
  logo: { width: 42, height: 42, borderRadius: 13, backgroundColor: "#1B392B", alignItems: "center", justifyContent: "center" },
  logoText: { color: "#E8CB88", fontSize: 26 },
  brand: { color: "#F1D69A", fontSize: 18, fontWeight: "700" },
  tagline: { color: "#91A698", fontSize: 11, marginTop: 2 },
  headerMark: { color: "#E8CB88", fontSize: 23 },
  main: { flex: 1 },
  content: { padding: 18, paddingBottom: 30, gap: 16 },
  hero: { backgroundColor: "#142B20", borderRadius: 20, padding: 20, gap: 8, borderWidth: 1, borderColor: "#294535" },
  heroTitle: { color: "#F4E8CC", fontSize: 25, fontWeight: "700" },
  muted: { color: "#A8B9AD", fontSize: 13, lineHeight: 20 },
  eyebrow: { color: "#D9BB77", fontSize: 10, fontWeight: "800", letterSpacing: 1.2 },
  sectionHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { color: "#F3E8D0", fontSize: 21, fontWeight: "700" },
  counter: { color: "#D9BB77", fontSize: 12 },
  verseCard: { backgroundColor: "#193527", borderRadius: 22, padding: 20, borderWidth: 1, borderColor: "#385640", gap: 14 },
  compactCard: { marginBottom: 4 },
  reference: { color: "#B6C6BA", fontSize: 12 },
  arabic: { color: "#F1D69A", fontSize: 29, lineHeight: 54, textAlign: "center", writingDirection: "rtl", marginVertical: 8 },
  rule: { height: 1, backgroundColor: "#3A5542", marginVertical: 3 },
  translation: { color: "#F3F0E8", fontSize: 17, lineHeight: 26 },
  actions: { flexDirection: "row", gap: 10, marginTop: 2 },
  secondaryButton: { borderWidth: 1, borderColor: "#607A65", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 9 },
  secondaryButtonText: { color: "#E4D5B0", fontSize: 12, fontWeight: "600" },
  languageRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  languageChip: { borderWidth: 1, borderColor: "#3C5645", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  languageChipActive: { backgroundColor: "#D8BB7A", borderColor: "#D8BB7A" },
  languageText: { color: "#B8C7BC", fontSize: 12 },
  languageTextActive: { color: "#14251B", fontWeight: "700" },
  navigationRow: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  navButton: { borderWidth: 1, borderColor: "#526B59", borderRadius: 13, padding: 13, flex: 1, alignItems: "center" },
  navText: { color: "#E6D7B7", fontWeight: "600" },
  primaryButton: { backgroundColor: "#D9BB77", borderRadius: 13, padding: 13, alignItems: "center", flex: 1 },
  primaryButtonText: { color: "#17271D", fontWeight: "800", fontSize: 13 },
  disabledButton: { opacity: 0.42 },
  disclaimer: { color: "#83978A", fontSize: 10, lineHeight: 15 },
  tabBar: { flexDirection: "row", backgroundColor: "#101F17", borderTopWidth: 1, borderTopColor: "#263D30", paddingTop: 9, paddingBottom: Platform.OS === "ios" ? 8 : 12 },
  tab: { flex: 1, alignItems: "center", gap: 3 },
  tabIcon: { color: "#82998A", fontSize: 20 },
  tabLabel: { color: "#82998A", fontSize: 9 },
  tabActive: { color: "#E8CB88", fontWeight: "800" },
  search: { backgroundColor: "#14291E", color: "#F5F0E5", borderColor: "#3B5645", borderWidth: 1, borderRadius: 12, padding: 13 },
  listItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#14291E", borderWidth: 1, borderColor: "#2D4938", borderRadius: 13, padding: 15 },
  listTitle: { color: "#F1E6CF", fontSize: 15, fontWeight: "600" },
  gold: { color: "#E8CB88", fontSize: 20 },
  centered: { flexGrow: 1, justifyContent: "center", alignItems: "stretch" },
  centerText: { textAlign: "center" },
  bigIcon: { color: "#E8CB88", fontSize: 48, textAlign: "center" },
  playerCard: { backgroundColor: "#193527", borderColor: "#385640", borderWidth: 1, borderRadius: 18, padding: 18, gap: 14, marginTop: 10 },
});
