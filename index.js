import React, { useState } from 'react';
import { registerRootComponent } from 'expo';
import { ScrollView, Text, TextInput, Pressable, View, Share, StyleSheet } from 'react-native';

const tones = {
  Friendly: (n, a, i) => `Hi ${n} 😊 A small reminder about ${a} for ${i}. Thank you!`,
  Funny: (n, a, i) => `${n}, my wallet misses you 😂 ${a} for ${i} is still on holiday. Please send it home!`,
  Firm: (n, a, i) => `Hello ${n}. ${a} for ${i} is still unpaid. Kindly pay this week.`,
};

function App() {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [item, setItem] = useState('');
  const [tone, setTone] = useState('Friendly');

  const ready = name.trim() && amount.trim() && item.trim();
  const message = ready ? tones[tone](name.trim(), amount.trim(), item.trim()) : '';

  const send = () => Share.share({ message: `${message}\n\nSent with PayNudge` });

  return (
    <ScrollView style={s.screen} contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
      <Text style={s.title}>PayNudge 💸</Text>
      <TextInput style={s.input} placeholder="Who owes you?" value={name} onChangeText={setName} />
      <TextInput style={s.input} placeholder="Amount (e.g. 5,000)" value={amount} onChangeText={setAmount} />
      <TextInput style={s.input} placeholder="What for?" value={item} onChangeText={setItem} />

      <View style={s.row}>
        {Object.keys(tones).map((t) => (
          <Pressable key={t} onPress={() => setTone(t)} style={[s.chip, tone === t && s.active]}>
            <Text style={s.chipText}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={s.preview}>{message || 'Fill all three boxes to see your message.'}</Text>

      <Pressable disabled={!ready} onPress={send} style={[s.button, !ready && s.off]}>
        <Text style={s.buttonText}>Share reminder</Text>
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0f172a' },
  body: { padding: 24, paddingTop: 64, gap: 14 },
  title: { color: '#fff', fontSize: 30, fontWeight: 'bold' },
  input: { backgroundColor: '#fff', color: '#000', borderRadius: 10, padding: 14 },
  row: { flexDirection: 'row', gap: 8 },
  chip: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, backgroundColor: '#334155' },
  active: { backgroundColor: '#2563eb' },
  chipText: { color: '#fff' },
  preview: { color: '#e2e8f0', fontSize: 17, lineHeight: 25 },
  button: { backgroundColor: '#16a34a', padding: 16, borderRadius: 12, alignItems: 'center' },
  off: { opacity: 0.4 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

registerRootComponent(App);
