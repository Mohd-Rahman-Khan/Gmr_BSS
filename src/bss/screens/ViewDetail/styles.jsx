// styles.js

import { StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 16,
  },

  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 20,
    elevation: 3,
  },

  /* Stepper */

  stepperContainer: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 6,
  },
  stepCard: {
    width: 220,
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    padding: 18,
    marginRight: 18,
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  activeConnector: {
    backgroundColor: '#10B981',
  },
  stepCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    zIndex: 2,
  },
  connectorLine: {
    position: 'absolute',
    top: 46,
    right: -20,
    width: 20,
    height: 4,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
    zIndex: -1,
  },

  lineContainer: {
    position: 'absolute',
    top: 22,
    left: '18%',
    right: '18%',
    height: 3,
    zIndex: -1,
  },

  line: {
    height: 3,
    width: '100%',
    backgroundColor: '#D1D5DB',
    position: 'absolute',
  },

  activeLine: {
    height: 3,
    backgroundColor: '#F59E0B',
    position: 'absolute',
  },

  circle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  completedCircle: {
    backgroundColor: '#10B981',
  },

  activeCircle: {
    backgroundColor: '#F59E0B',
  },
  stepLevel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
    textTransform: 'capitalize',
  },

  circleText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  level: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
  },

  activeLevelText: {
    color: '#F59E0B',
  },
  activeLevel: {
    color: '#F59E0B',
  },
  stepName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  stepCompany: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 14,
  },
  statusBadge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#D1D5DB',
  },
  completedBadge: {
    backgroundColor: '#DCFCE7',
  },

  pendingBadge: {
    backgroundColor: '#FEF3C7',
  },

  badgeText: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
    color: '#111827',
  },
  company: {
    textAlign: 'center',
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
  },

  user: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginTop: 4,
  },

  /* Form */

  formContainer: {
    marginTop: 10,
  },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 14,
  },

  approveBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
  },

  rejectBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#EF4444',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  returnBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'blue',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
  },

  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },

  rejectText: {
    color: '#EF4444',
    fontWeight: '700',
    fontSize: 15,
  },
  returnText: {
    color: 'blue',
    fontWeight: '700',
    fontSize: 15,
  },

  /* Details */

  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 20,
    marginTop: 20,
    elevation: 4,
    marginBottom: 80,
  },

  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  detailsItem: {
    width: '48%',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 18,
  },

  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  column: {
    width: '48%',
  },

  fieldBox: {
    marginBottom: 18,
  },

  detailsLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },

  detailsValue: {
    fontSize: 14,
    color: '#555',
    lineHeight: 22,
  },
  stepperScroll: {
    paddingBottom: 10,
  },

  dynamicStepperContainer: {
    flexDirection: 'row',
    position: 'relative',
    paddingVertical: 10,
  },

  horizontalLine: {
    position: 'absolute',
    top: 33,
    left: 60,
    right: 60,
    height: 3,
    backgroundColor: '#D1D5DB',
  },

  stepWrapper: {
    width: 180,
    alignItems: 'center',
    marginRight: 25,
  },

  stepStatus: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'capitalize',
  },

  completedText: {
    color: '#10B981',
  },

  pendingText: {
    color: '#F59E0B',
  },
});
