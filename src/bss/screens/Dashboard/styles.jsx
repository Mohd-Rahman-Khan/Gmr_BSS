import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 18,
    paddingTop: 18,
  },

  /* ================================================= */
  /* HEADER */
  /* ================================================= */

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 30,
  },

  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  logoutButton: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    elevation: 2,
  },

  logoutText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },

  /* ================================================= */
  /* TABS */
  /* ================================================= */

  tabScroll: {
    flexGrow: 0,
    marginBottom: 20,
  },

  tabScrollContainer: {
    paddingRight: 10,
  },

  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  tab: {
    width: 115,
    height: 100,
    backgroundColor: COLORS.white,
    marginRight: 14,
    borderRadius: 22,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 2,
  },

  activeTab: {
    backgroundColor: COLORS.primary,
    transform: [{ scale: 1.03 }],
    elevation: 4,
  },

  tabTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  activeText: {
    color: COLORS.white,
  },

  countContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  countText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },

  /* ================================================= */
  /* LIST */
  /* ================================================= */

  contentContainer: {
    paddingBottom: 100,
  },

  emptyContainer: {
    flexGrow: 1,
  },

  /* ================================================= */
  /* CARD */
  /* ================================================= */

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 14,
  },

  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },

  value: {
    flex: 1,
    textAlign: 'right',
    marginLeft: 10,
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },

  amount: {
    fontSize: 18,
    color: COLORS.primary,
    fontWeight: '800',
  },

  /* ================================================= */
  /* STATUS */
  /* ================================================= */

  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },

  status: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    fontWeight: '700',
    fontSize: 13,
    overflow: 'hidden',
    color: COLORS.white,
  },

  pending: {
    backgroundColor: COLORS.warning,
  },

  approved: {
    backgroundColor: COLORS.success,
  },

  rejected: {
    backgroundColor: COLORS.danger,
  },

  returned: {
    backgroundColor: '#8B5CF6',
  },

  /* ================================================= */
  /* BUTTON */
  /* ================================================= */

  actionButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 12,
    elevation: 2,
  },

  actionText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },

  /* ================================================= */
  /* EMPTY UI */
  /* ================================================= */

  emptyWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // marginTop: 120,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    fontSize: 64,
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },

  emptySubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    //marginTop: 12,
    marginBottom: 18,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 4,
  },

  activeDot: {
    width: 24,
    backgroundColor: COLORS.primary,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
  },

  dragLine: {
    width: 60,
    height: 5,
    backgroundColor: '#ccc',
    alignSelf: 'center',
    borderRadius: 5,
    marginBottom: 20,
  },

  sheetTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  resetBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
  },

  applyBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  filterContainerBox: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  filterContainer: {
    height: 40,
    width: 40,
    backgroundColor: COLORS.primary,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIcon: {
    height: 15,
    width: 15,
    tintColor: 'white',
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 15,
    color: '#111',
  },
});
