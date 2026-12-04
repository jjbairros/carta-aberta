import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Linking,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { FONTS, RADII } from '../theme/tokens';
import { useApp } from '../context/AppContext';
import { GenderKey, getApiBaseUrl, MaritalStatusKey } from '../services/authService';
import { PersonaKey } from '../data/ministryContent';

function formatWhatsappBR(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export const ProfileModal: React.FC = () => {
  const { colors, isDark, fontScale, toggleTheme, setFontScale } = useTheme();
  const {
    persona,
    userName,
    userEmail,
    userProvider,
    userAvatarUrl,
    userGender,
    userMaritalStatus,
    userWhatsapp,
    userWhatsappOptIn,
    userCity,
    profileModalOpen,
    setProfileModalOpen,
    setPersona,
    saveUserProfile,
    setNotificationsModalOpen,
    replaySplash,
    logout,
  } = useApp();

  const [name, setName] = useState(userName);
  const [avatarUrl, setAvatarUrl] = useState(userAvatarUrl);
  const [gender, setGender] = useState<GenderKey>(userGender);
  const [maritalStatus, setMaritalStatus] = useState<MaritalStatusKey>(userMaritalStatus);
  const [whatsapp, setWhatsapp] = useState(userWhatsapp);
  const [whatsappOptIn, setWhatsappOptIn] = useState(userWhatsappOptIn);
  const [city, setCity] = useState(userCity);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (profileModalOpen) {
      setName(userName);
      setAvatarUrl(userAvatarUrl);
      setGender(userGender);
      setMaritalStatus(userMaritalStatus);
      setWhatsapp(userWhatsapp);
      setWhatsappOptIn(userWhatsappOptIn);
      setCity(userCity);
      setSavedNotice(null);
    }
  }, [
    profileModalOpen,
    userName,
    userAvatarUrl,
    userGender,
    userMaritalStatus,
    userWhatsapp,
    userWhatsappOptIn,
    userCity,
  ]);

  const initials = (name || userEmail || 'CA')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase())
    .join('');

  const handlePickPhotoWeb = () => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') {
      Alert.alert(
        'Foto de perfil',
        'No aplicativo instalado, sua foto é sincronizada automaticamente ao entrar com Google ou Facebook.'
      );
      return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new window.Image();
        img.onload = () => {
          const size = 256;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          setAvatarUrl(dataUrl);
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const handleSelectGender = (g: GenderKey) => {
    setGender(g);
    // Ajusta automaticamente a trilha de acordo com o sexo (se não estiver em Casal)
    if (maritalStatus !== 'casado') {
      if (g === 'feminino') setPersona('elas');
      if (g === 'masculino') setPersona('eles');
    }
  };

  const handleSelectMarital = (m: MaritalStatusKey) => {
    setMaritalStatus(m);
    if (m === 'casado') {
      setPersona('casal');
    } else if (gender === 'feminino') {
      setPersona('elas');
    } else if (gender === 'masculino') {
      setPersona('eles');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setSavedNotice(null);
    try {
      await saveUserProfile({
        name: name.trim(),
        avatarUrl,
        gender,
        maritalStatus,
        whatsapp: whatsapp.trim(),
        whatsappOptIn,
        city: city.trim(),
      });
      setSavedNotice('Perfil salvo com sucesso ✨');
    } catch (err: any) {
      Alert.alert('Erro ao salvar', err?.message || 'Tente novamente em instantes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      visible={profileModalOpen}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={() => setProfileModalOpen(false)}
    >
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.bgCanvas }]}>
        <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
          <Pressable onPress={() => setProfileModalOpen(false)} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
            <Text style={[styles.backText, { color: colors.textPrimary }]}>Voltar</Text>
          </Pressable>
          <Text style={[styles.headerLabel, { color: colors.textMuted }]}>PERFIL &amp; AJUSTES</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* FOTO DE PERFIL */}
          <View style={styles.avatarBlock}>
            <Pressable onPress={handlePickPhotoWeb} style={styles.avatarWrap}>
              {avatarUrl ? (
                <Image source={{ uri: avatarUrl }} style={styles.avatarImg} />
              ) : (
                <View style={[styles.avatarFallback, { backgroundColor: '#171A1F' }]}>
                  <Text style={styles.avatarInitials}>{initials || 'CA'}</Text>
                </View>
              )}
              <View style={[styles.camBadge, { backgroundColor: colors.brandPrimary }]}>
                <Ionicons name="camera-outline" size={14} color={colors.onBrandPrimary} />
              </View>
            </Pressable>

            <Text style={[styles.displayName, { color: colors.textPrimary }]}>
              {name || 'Seu perfil'}
            </Text>
            {userEmail ? (
              <Text style={[styles.emailMeta, { color: colors.textSecondary }]}>
                {userEmail} · {userProvider === 'google' ? 'Google' : userProvider === 'facebook' ? 'Facebook' : 'E-mail'}
              </Text>
            ) : null}

            <View style={styles.photoActions}>
              <Pressable onPress={handlePickPhotoWeb}>
                <Text style={[styles.linkText, { color: colors.brandPrimary }]}>
                  📷 Alterar foto
                </Text>
              </Pressable>
              {avatarUrl ? (
                <Pressable onPress={() => setAvatarUrl('')}>
                  <Text style={[styles.linkText, { color: colors.textMuted }]}>Remover</Text>
                </Pressable>
              ) : null}
            </View>
          </View>

          {savedNotice && (
            <View
              style={[
                styles.savedBox,
                { backgroundColor: colors.tracks.vigilia.bg, borderColor: colors.tracks.vigilia.fg },
              ]}
            >
              <Text style={[styles.savedText, { color: colors.tracks.vigilia.fg }]}>
                {savedNotice}
              </Text>
            </View>
          )}

          {/* DADOS DO PERFIL */}
          <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>SEUS DADOS</Text>

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Nome</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Seu nome completo"
            placeholderTextColor={colors.textMuted}
            style={[
              styles.input,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle, color: colors.textPrimary },
            ]}
          />

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            Sexo (ajusta automaticamente sua trilha)
          </Text>
          <View style={styles.choiceRow}>
            {(
              [
                { key: 'masculino', label: '👨 Masculino' },
                { key: 'feminino', label: '👩 Feminino' },
              ] as { key: GenderKey; label: string }[]
            ).map(opt => {
              const active = gender === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => handleSelectGender(opt.key)}
                  style={[
                    styles.choiceBtn,
                    {
                      backgroundColor: active ? colors.brandPrimarySoft : colors.bgSurface,
                      borderColor: active ? colors.brandPrimary : colors.borderSubtle,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      { color: active ? colors.brandPrimary : colors.textPrimary },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Estado civil</Text>
          <View style={styles.choiceRow}>
            {(
              [
                { key: 'solteiro', label: 'Solteiro(a)' },
                { key: 'noivo', label: 'Noivo(a)' },
                { key: 'casado', label: '💑 Casado(a)' },
              ] as { key: MaritalStatusKey; label: string }[]
            ).map(opt => {
              const active = maritalStatus === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => handleSelectMarital(opt.key)}
                  style={[
                    styles.choiceBtn,
                    {
                      backgroundColor: active ? colors.brandPrimarySoft : colors.bgSurface,
                      borderColor: active ? colors.brandPrimary : colors.borderSubtle,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      { color: active ? colors.brandPrimary : colors.textPrimary },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>
            WhatsApp (DDD + número)
          </Text>
          <TextInput
            value={whatsapp}
            onChangeText={t => setWhatsapp(formatWhatsappBR(t))}
            placeholder="(11) 99999-9999"
            placeholderTextColor={colors.textMuted}
            keyboardType="phone-pad"
            style={[
              styles.input,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle, color: colors.textPrimary },
            ]}
          />

          <View style={[styles.switchRow, { borderBottomColor: colors.borderSubtle }]}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
                💬 Receber avisos no WhatsApp
              </Text>
              <Text style={[styles.settingSub, { color: colors.textSecondary }]}>
                Lives de oração, Quarta Vigília e palavras especiais
              </Text>
            </View>
            <Switch value={whatsappOptIn} onValueChange={setWhatsappOptIn} />
          </View>

          <Text style={[styles.fieldLabel, { color: colors.textSecondary, marginTop: 12 }]}>
            Cidade / Estado (opcional)
          </Text>
          <TextInput
            value={city}
            onChangeText={setCity}
            placeholder="Ex.: Campinas, SP"
            placeholderTextColor={colors.textMuted}
            style={[
              styles.input,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle, color: colors.textPrimary },
            ]}
          />

          <Pressable
            onPress={handleSave}
            disabled={saving}
            style={[styles.primaryBtn, { backgroundColor: colors.textPrimary }]}
          >
            {saving ? (
              <ActivityIndicator color={colors.bgCanvas} />
            ) : (
              <Text style={[styles.primaryBtnText, { color: colors.bgCanvas }]}>
                Salvar perfil ✨
              </Text>
            )}
          </Pressable>

          <View style={[styles.hairline, { backgroundColor: colors.borderSubtle }]} />

          {/* CONFIGURAÇÕES DO APP */}
          <Text style={[styles.blockLabel, { color: colors.textSecondary }]}>CONFIGURAÇÕES</Text>

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Trilha na Home</Text>
          <View style={styles.choiceRow}>
            {(
              [
                { key: 'eles', label: '👨 Eles' },
                { key: 'elas', label: '👩 Elas' },
                { key: 'casal', label: '💑 Casal' },
              ] as { key: PersonaKey; label: string }[]
            ).map(opt => {
              const active = persona === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => setPersona(opt.key)}
                  style={[
                    styles.choiceBtn,
                    {
                      backgroundColor: active ? colors.brandPrimarySoft : colors.bgSurface,
                      borderColor: active ? colors.brandPrimary : colors.borderSubtle,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.choiceText,
                      { color: active ? colors.brandPrimary : colors.textPrimary },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}>
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
              Tamanho da letra bíblica
            </Text>
            <View style={styles.scaleGroup}>
              {[
                { label: 'A-', val: 0.92 },
                { label: 'A', val: 1 },
                { label: 'A+', val: 1.16 },
              ].map(opt => {
                const active = Math.abs(fontScale - opt.val) < 0.04;
                return (
                  <Pressable
                    key={opt.label}
                    onPress={() => setFontScale(opt.val)}
                    style={[
                      styles.scaleBtn,
                      { borderColor: active ? colors.brandPrimary : colors.borderSubtle },
                    ]}
                  >
                    <Text
                      style={{
                        fontFamily: FONTS.uiSemi,
                        fontSize: 12,
                        color: active ? colors.brandPrimary : colors.textSecondary,
                      }}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <Pressable
            onPress={toggleTheme}
            style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
          >
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
              {isDark ? '☀️ Mudar para Tema Pergaminho' : '🌙 Mudar para Tema Quarta Vigília'}
            </Text>
            <Text style={[styles.linkText, { color: colors.brandPrimary }]}>Trocar</Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setProfileModalOpen(false);
              setNotificationsModalOpen(true);
            }}
            style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
          >
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
              🔔 Central de Notificações
            </Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </Pressable>

          <Pressable
            onPress={() => {
              setProfileModalOpen(false);
              replaySplash();
            }}
            style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
          >
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
              ✨ Rever animação de abertura
            </Text>
            <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
          </Pressable>

          <Pressable
            onPress={() => Linking.openURL(`${getApiBaseUrl()}/privacidade.html`).catch(() => {})}
            style={[styles.settingRow, { borderBottomColor: colors.borderSubtle }]}
          >
            <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>
              📄 Política de Privacidade
            </Text>
            <Ionicons name="open-outline" size={16} color={colors.textMuted} />
          </Pressable>

          <Pressable
            onPress={() => {
              setProfileModalOpen(false);
              logout();
            }}
            style={[styles.settingRow, { borderBottomWidth: 0, marginTop: 6 }]}
          >
            <Text style={[styles.logoutText, { color: colors.liveRed }]}>Sair do aplicativo</Text>
            <Ionicons name="log-out-outline" size={18} color={colors.liveRed} />
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  backText: { fontFamily: FONTS.uiMedium, fontSize: 13.5 },
  headerLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.4 },
  content: { paddingHorizontal: 24, paddingTop: 22, paddingBottom: 48 },
  avatarBlock: { alignItems: 'center', marginBottom: 22 },
  avatarWrap: { position: 'relative', marginBottom: 10 },
  avatarImg: { width: 88, height: 88, borderRadius: 44 },
  avatarFallback: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#CFA562',
  },
  avatarInitials: { fontFamily: FONTS.display, fontSize: 30, color: '#DFB97B' },
  camBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  displayName: { fontFamily: FONTS.display, fontSize: 25 },
  emailMeta: { fontFamily: FONTS.uiRegular, fontSize: 12, marginTop: 2 },
  photoActions: { flexDirection: 'row', gap: 18, marginTop: 10 },
  linkText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  savedBox: {
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: 11,
    marginBottom: 16,
    alignItems: 'center',
  },
  savedText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  blockLabel: { fontFamily: FONTS.uiBold, fontSize: 10.5, letterSpacing: 1.4, marginBottom: 10 },
  fieldLabel: { fontFamily: FONTS.uiSemi, fontSize: 12, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: FONTS.uiRegular,
    fontSize: 14,
    marginBottom: 14,
  },
  choiceRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  choiceBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: RADII.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  choiceText: { fontFamily: FONTS.uiSemi, fontSize: 12.5 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  primaryBtn: {
    marginTop: 6,
    paddingVertical: 14,
    borderRadius: RADII.pill,
    alignItems: 'center',
  },
  primaryBtnText: { fontFamily: FONTS.uiSemi, fontSize: 14 },
  hairline: { height: 1, marginVertical: 24 },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  settingLabel: { fontFamily: FONTS.uiRegular, fontSize: 13.5 },
  settingSub: { fontFamily: FONTS.uiRegular, fontSize: 11.5, marginTop: 2 },
  scaleGroup: { flexDirection: 'row', gap: 6 },
  scaleBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: RADII.pill, borderWidth: 1 },
  logoutText: { fontFamily: FONTS.uiSemi, fontSize: 14 },
});
