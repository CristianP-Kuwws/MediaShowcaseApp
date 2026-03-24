import { StyleSheet, Dimensions } from 'react-native';
export const styles = StyleSheet.create({
  // ── LAYOUT ──
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  content: {
    flex: 1,
  },
  page: {
  flex: 1,
  backgroundColor: '#ffffff',
},

  // ── HEADER ──
  header: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#000',
  },
  headerTitle: {
    color: '#000000',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  // ── NAVIGATION ──
  menu: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    maxHeight: 70,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  menuContent: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
  },
  menuButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#000000',
    borderRadius: 25,
    alignItems: 'center',
    minWidth: 100,
  },
  menuButtonActive: {
    backgroundColor: '#000000',
  },
  menuButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  menuButtonTextActive: {
    color: 'white',
  },

  // ── SECTION TITLE ──
  sectionTitle: {
    color: '#000000',
    fontSize: 22,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    borderBottomWidth: 3,
    borderBottomColor: '#000000',
    marginBottom: 8,
  },

  // ── SLIDER (Portada) ──
  slide: {
  width: Dimensions.get('window').width,
  height: 260,
  justifyContent: 'flex-end',
  overflow: 'hidden',
},
  slideOverlay: {
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  slideTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
  },
  slideSubtitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    marginTop: 4,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: '#f8f9fa',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: '#000000',
    width: 20,
  },
  coverInfo: {
    padding: 20,
    backgroundColor: 'white',
  },
  coverTitle: {
    color: '#000000',
    fontSize: 22,
    fontWeight: '900',
  },
  coverSubtitle: {
    color: '#666',
    fontSize: 14,
    marginTop: 4,
  },
  coverBadges: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  badge: {
    borderWidth: 2,
    borderColor: '#000000',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600',
  },

  // ── PERSONAJES ──
  charCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  charThumb: {
    width: 90,
    height: 110,
  },
  charCardInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  charName: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '800',
  },
  charRole: {
    color: '#555',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  charDesc: {
    color: '#777',
    fontSize: 12,
    marginTop: 6,
    lineHeight: 18,
  },

  // ── MOMENTOS ──
  momentCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  momentImage: {
    width: '100%',
    height: 180,
  },
  momentInfo: {
    backgroundColor: 'white',
    padding: 14,
  },
  momentTitle: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '800',
  },
  momentDesc: {
    color: '#666',
    fontSize: 13,
    marginTop: 4,
  },
  momentTap: {
    color: '#000000',
    fontSize: 12,
    marginTop: 8,
    fontWeight: '700',
  },

  // ── ACERCA DE ──
  aboutCard: {
    margin: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  aboutTitle: {
    color: '#000000',
    fontSize: 20,
    fontWeight: '900',
  },
  aboutGenre: {
    color: '#555',
    fontSize: 13,
    marginTop: 4,
    fontWeight: '600',
  },
  aboutGrid: {
    marginTop: 16,
    gap: 10,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  aboutLabel: {
    color: '#888',
    fontSize: 13,
  },
  aboutValue: {
    color: '#000000',
    fontSize: 13,
    fontWeight: '600',
  },
  aboutSynopsisTitle: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 16,
    marginBottom: 8,
  },
  aboutSynopsis: {
    color: '#555',
    fontSize: 14,
    lineHeight: 22,
  },

  // ── EN MI VIDA ──
  myLifeText: {
    color: '#444',
    fontSize: 14,
    paddingHorizontal: 20,
    paddingTop: 10,
    lineHeight: 22,
  },
  videoWrapper: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  myLifeDetail: {
    color: '#555',
    fontSize: 14,
    padding: 20,
    lineHeight: 22,
  },

  // ── CONTRÁTAME ──
  hireCard: {
    margin: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  hirePhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#000000',
  },
  hirePhotoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#000000',
  },
  hirePlaceholderText: {
    fontSize: 40,
  },
  hireName: {
    color: '#000000',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 14,
    textAlign: 'center',
  },
  hireDesc: {
    color: '#666',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  hireInfo: {
    width: '100%',
    marginTop: 20,
    gap: 14,
  },
  hireRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  hireIcon: {
    fontSize: 22,
  },
  hireLabel: {
    color: '#999',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  hireValue: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '700',
  },

  // ── MODAL ──
  modalBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
    alignItems: 'stretch', // <-- AGREGA ESTO
  },
  modalCard: {
    width: '100%', // <-- AGREGA ESTO
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 16,
    borderTopWidth: 3,
    borderTopColor: '#000000',
    maxHeight: '85%',
},

modalImage: {
  width: '100%',
  height: 300,
},
modalTitle: {
  color: '#000000',
  fontSize: 22,
  fontWeight: '900',
  paddingHorizontal: 20,
  paddingTop: 16,
},
modalSubtitle: {
  color: '#333333',
  fontSize: 13,
  fontWeight: '700',
  paddingHorizontal: 20,
  marginTop: 4,
  textTransform: 'uppercase',
},
modalText: {
  color: '#222222',
  fontSize: 15,
  lineHeight: 24,
  padding: 20,
},
  slideImage: {
  width: Dimensions.get('window').width,
  height: 260,
  position: 'absolute',
  top: 0,
  left: 0,
  resizeMode: 'cover',
},
  modalClose: {
    margin: 16,
    backgroundColor: '#000000',
    borderRadius: 25,
    padding: 14,
    alignItems: 'center',
  },
  modalCloseText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 15,
  },

  // ── FOOTER ──
  footer: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 14,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  footerText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
  },
  sliderList: {
    height: 260,
    flexGrow: 0,
},
});