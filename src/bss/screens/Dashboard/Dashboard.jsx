import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Modal,
  Image,
  Platform,
} from 'react-native';
import { styles } from './styles';
import { useIsFocused, useNavigation } from '@react-navigation/native';

import { getApi, postApi } from '../../services/apiMethods';
import { ENDPOINTS } from '../../services/endpoints';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../../constants/colors';
import CommonTextInput from '../../components/CommonTextInput';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';
import { Images } from '../../constants/images';

const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Pending');
  const navigation = useNavigation();
  const [requestCount, setRequestCount] = useState();
  const [pendingList, setPendingList] = useState([]);
  const [pendingMasterList, setPendingMasterList] = useState([]);
  const [approvedList, setApprovedList] = useState([]);

  const [rejectedList, setRejectedList] = useState([]);

  const [returnedList, setReturnedList] = useState([]);
  const [userData, setUserdata] = useState('');

  const [loading, setLoading] = useState(false);
  //const PAGE_SIZE = 40;

  // const [pageNo, setPageNo] = useState(0);
  // const [hasMore, setHasMore] = useState(true);
  // const [loadingMore, setLoadingMore] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);

  const [noteNumber, setNoteNumber] = useState('');
  const [initiatorName, setInitiatorName] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const [showDatePicker, setShowDatePicker] = useState(false);

  // iOS ke liye temporary date
  const [tempIOSDate, setTempIOSDate] = useState(new Date());

  // iOS modal/picker visibility
  const [iosDatePickerVisible, setIosDatePickerVisible] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      getProfileData();
      //setPageNo(0);
    }
  }, [isFocused]);

  useEffect(() => {
    if (userData?.userId && isFocused) {
      getDashboardCount();
      onTabChange('Pending');
    }
  }, [userData, isFocused]);

  const getProfileData = async () => {
    const profile = await AsyncStorage.getItem('userProfile');

    const parsedProfile = JSON.parse(profile);

    console.log('parsedProfile', parsedProfile);
    setUserdata(parsedProfile?.data);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');

      await AsyncStorage.removeItem('userData');

      await AsyncStorage.removeItem('userProfile');

      onLogout();
      //navigation.replace('Login');
    } catch (error) {
      console.log('Logout Error:', error);
    }
  };

  const getRequestList = async (endpoint, page = 0, append = false, tab) => {
    try {
      //page === 0 ? setLoading(true) : setLoadingMore(true);
      setLoading(true);

      const body = {
        approverId: userData.userId,
        // pageNo: page,
        // pageSize: PAGE_SIZE,
        pageNo: 0,
        pageSize: 5000,
      };
      console.log('data___+++', body);

      const response = await postApi(endpoint, body);

      if (response.success) {
        console.log('data___+++', response?.data);
        console.log('data___', endpoint);
        const apiData =
          tab == 'Return'
            ? response.data.data?.content
            : response.data.content || [];

        const formattedData = apiData.map(item => ({
          id: item.user_nfa_detials_id?.toString() || Math.random().toString(),

          noteNo: item.bvc_code,
          initiator: item.initiater_name,
          date: item.created_on
            ? new Date(item.created_on)
                .toLocaleDateString('en-GB')
                .replace(/\//g, '-')
            : '',
          amount: item.basic_order_value,
          status: item.status,
          fullData: item,
        }));

        switch (tab) {
          case 'Pending':
            const updatedPending = append
              ? [...pendingList, ...formattedData]
              : formattedData;

            setPendingList(updatedPending);
            setPendingMasterList(updatedPending);

            break;

          case 'Approved':
            setApprovedList(prev =>
              append ? [...prev, ...formattedData] : formattedData,
            );
            break;

          case 'Rejected':
            setRejectedList(prev =>
              append ? [...prev, ...formattedData] : formattedData,
            );
            break;

          case 'Return':
            setReturnedList(prev =>
              append ? [...prev, ...formattedData] : formattedData,
            );
            break;
        }

        if (tab == 'Return') {
          //setHasMore(!response.data.data.last);
        } else {
          //setHasMore(!response.data.last);
        }
      }
    } finally {
      setLoading(false);
      //setLoadingMore(false);
    }
  };

  const onTabChange = tab => {
    setActiveTab(tab);

    //setPageNo(0);

    //setHasMore(true);

    let endpoint = '';

    switch (tab) {
      case 'Pending':
        endpoint = ENDPOINTS.PENDING_LIST;
        break;

      case 'Approved':
        endpoint = ENDPOINTS.APPROVED_LIST;
        break;

      case 'Rejected':
        endpoint = ENDPOINTS.REJECTED_LIST;
        break;

      case 'Return':
        endpoint = ENDPOINTS.RETURNED_LIST;
        break;
    }

    getRequestList(endpoint, 0, false, tab);
  };

  const getDashboardCount = async () => {
    const body = {
      approverId: userData?.userId,
    };

    const response = await postApi(ENDPOINTS.DASHBOARD_COUNT, body);

    console.log('Dashboard Count Response:', response);

    if (response.success) {
      const apiData = response.data;

      setRequestCount({
        totalReqHistory: apiData?.totalReqHistory || 0,

        totalReqMyTask: apiData?.totalReqMyTask || 0,

        totalReqReturned: apiData?.totalReqReturned || 0,

        totalReqRejected: apiData?.totalReqRejected || 0,
      });
    } else {
      console.log('Dashboard Count Error:', response.error);
    }
  };

  // const loadMore = () => {
  //   if (loadingMore || !hasMore) return;

  //   const nextPage = pageNo + 1;

  //   setPageNo(nextPage);

  //   let endpoint = '';

  //   switch (activeTab) {
  //     case 'Pending':
  //       endpoint = ENDPOINTS.PENDING_LIST;
  //       break;

  //     case 'Approved':
  //       endpoint = ENDPOINTS.APPROVED_LIST;
  //       break;

  //     case 'Rejected':
  //       endpoint = ENDPOINTS.REJECTED_LIST;
  //       break;

  //     case 'Return':
  //       endpoint = ENDPOINTS.RETURNED_LIST;
  //       break;
  //   }

  //   getRequestList(endpoint, nextPage, true, activeTab);
  // };

  const applyFilter = () => {
    let data = [...pendingMasterList];

    if (noteNumber.trim()) {
      data = data.filter(item =>
        item.noteNo?.toLowerCase().includes(noteNumber.toLowerCase()),
      );
    }

    if (initiatorName.trim()) {
      data = data.filter(item =>
        item.initiator?.toLowerCase().includes(initiatorName.toLowerCase()),
      );
    }

    if (selectedDate.trim()) {
      data = data.filter(item => item.date?.includes(selectedDate));
    }

    setPendingList(data);
    setFilterVisible(false);
  };

  const getCurrentData = () => {
    switch (activeTab) {
      case 'Approved':
        return approvedList;

      case 'Rejected':
        return rejectedList;

      case 'Return':
        return returnedList;

      default:
        return pendingList;
    }
  };

  const tabs = [
    {
      title: 'Pending',
      count: requestCount?.totalReqMyTask || 0,
    },

    {
      title: 'Approved',
      count: requestCount?.totalReqHistory || 0,
    },

    {
      title: 'Rejected',
      count: requestCount?.totalReqRejected || 0,
    },
    {
      title: 'Return',
      count: requestCount?.totalReqReturned || 0,
    },
  ];
  const getPickerDate = () => {
    if (!selectedDate) return new Date();

    const [day, month, year] = selectedDate.split('-');

    return new Date(Number(year), Number(month) - 1, Number(day));
  };
  const formatDate = date => {
    if (!date) return '';

    const day = String(date.getDate()).padStart(2, '0');

    const month = String(date.getMonth() + 1).padStart(2, '0');

    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };
  const openDatePicker = () => {
    // ======================================================
    // ANDROID
    // ======================================================

    if (Platform.OS === 'android') {
      try {
        DateTimePickerAndroid.open({
          value: getPickerDate(),
          mode: 'date',
          display: 'default',

          // IMPORTANT:
          // Android DateTimePickerAndroid ke liye onChange use karo
          onChange: (event, date) => {
            console.log('Android Date Picker Event:', event);

            console.log('Android Selected Date:', date);

            // User ne OK / Done press kiya
            if (event?.type === 'set' && date) {
              const formattedDate = formatDate(date);

              console.log('Formatted Android Date:', formattedDate);

              // Actual selected date set karo
              setSelectedDate(formattedDate);

              // Filter dobara open karo
              setTimeout(() => {
                setFilterVisible(true);
              }, 300);
            }

            // User ne Cancel kiya
            if (event?.type === 'dismissed') {
              setTimeout(() => {
                setFilterVisible(true);
              }, 300);
            }
          },
        });
      } catch (error) {
        console.log('Android Date Picker Error:', error);
      }

      return;
    }

    // ======================================================
    // iOS
    // ======================================================

    setTempIOSDate(getPickerDate());

    setIosDatePickerVisible(true);
  };
  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.header}>
        <View />

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabScrollContainer}
        style={styles.tabScroll}
      >
        <View style={styles.tabContainer}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab.title}
              style={[styles.tab, activeTab === tab.title && styles.activeTab]}
              onPress={() => onTabChange(tab.title)}
            >
              <Text
                style={[
                  styles.tabTitle,
                  activeTab === tab.title && styles.activeText,
                ]}
              >
                {tab.title}
              </Text>

              <View style={styles.countContainer}>
                <Text style={styles.countText}>{tab.count}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      {/* DOTS */}
      <View style={styles.dotsContainer}>
        {tabs.map((tab, index) => (
          <View
            key={index}
            style={[styles.dot, activeTab === tab.title && styles.activeDot]}
          />
        ))}
      </View>
      {activeTab === 'Pending' && (
        <View style={styles.filterContainerBox}>
          <TouchableOpacity
            onPress={() => setFilterVisible(true)}
            style={styles.filterContainer}
          >
            <Image style={styles.filterIcon} source={Images.filter} />
          </TouchableOpacity>
        </View>
      )}

      {/* List */}
      {loading ? (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            marginTop: -100,
          }}
        >
          <ActivityIndicator size={'large'} color={COLORS.primary} />
        </View>
      ) : getCurrentData().length > 0 ? (
        <FlatList
          style={{ flex: 1 }}
          data={getCurrentData()}
          extraData={activeTab}
          keyExtractor={(item, index) => item?.id || index.toString()}
          //onEndReached={loadMore}
          //onEndReachedThreshold={0.5}
          // ListFooterComponent={
          //   loadingMore ? (
          //     <ActivityIndicator size="small" color={COLORS.primary} />
          //   ) : null
          // }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.contentContainer,
            getCurrentData()?.length === 0 && styles.emptyContainer,
          ]}
          // ListEmptyComponent={() => (
          //   <View style={styles.emptyWrapper}>
          //     {loading ? (
          //       <ActivityIndicator size={'large'} color={COLORS.primary} />
          //     ) : //  (
          //     //   <>
          //     //     <Text style={styles.emptyIcon}>📭</Text>

          //     //     <Text style={styles.emptyTitle}>No {activeTab} Requests</Text>

          //     //     <Text style={styles.emptySubtitle}>
          //     //       There are no {activeTab.toLowerCase()} requests available
          //     //       right now.
          //     //     </Text>
          //     //   </>
          //     // )
          //     null}
          //   </View>
          // )}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.label}>Note No.</Text>

                <Text style={styles.value}>{item.noteNo}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.row}>
                <Text style={styles.label}>Initiator</Text>

                <Text style={styles.value}>{item.initiator}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.row}>
                <Text style={styles.label}>Creation Date</Text>

                <Text style={styles.value}>{item.date}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.row}>
                <Text style={styles.label}>Amount</Text>

                <Text style={styles.amount}>₹ {item.amount}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.bottomContainer}>
                <Text
                  style={[
                    styles.status,
                    item.status === 'pending' && styles.pending,
                    item.status === 'approved' && styles.approved,
                    item.status === 'rejected' && styles.rejected,
                    item.status === 'concern' && styles.returned,
                  ]}
                >
                  {item.status == 'concern'
                    ? 'Returned'
                    : item.status.charAt(0).toUpperCase() +
                      item?.status.slice(1)}
                </Text>

                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('ViewDetail', {
                      requestDetail: item.fullData,
                    });
                  }}
                  style={styles.actionButton}
                >
                  <Text style={styles.actionText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      ) : (
        <View
          style={{
            paddingHorizontal: 20,
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            marginTop: -100,
          }}
        >
          <Text style={styles.emptyIcon}>📭</Text>

          <Text style={styles.emptyTitle}>No {activeTab} Requests</Text>

          <Text style={styles.emptySubtitle}>
            There are no {activeTab.toLowerCase()} requests available right now.
          </Text>
        </View>
      )}

      {Platform.OS === 'ios' && (
        <Modal
          visible={iosDatePickerVisible}
          transparent
          animationType="slide"
          onRequestClose={() => {
            // Cancel par selectedDate change nahi hogi
            setIosDatePickerVisible(false);

            setTimeout(() => {
              setFilterVisible(true);
            }, 300);
          }}
        >
          <View
            style={{
              flex: 1,
              justifyContent: 'flex-end',
              backgroundColor: 'rgba(0,0,0,0.4)',
            }}
          >
            <View
              style={{
                backgroundColor: '#fff',
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                padding: 20,
                paddingBottom: 30,
              }}
            >
              {/* HEADER */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10,
                }}
              >
                {/* CANCEL */}
                <TouchableOpacity
                  onPress={() => {
                    setIosDatePickerVisible(false);

                    setTimeout(() => {
                      setFilterVisible(true);
                    }, 300);
                  }}
                >
                  <Text
                    style={{
                      color: '#666',
                      fontSize: 16,
                    }}
                  >
                    Cancel
                  </Text>
                </TouchableOpacity>

                {/* TITLE */}
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: '600',
                    color: '#111',
                  }}
                >
                  Select Date
                </Text>

                {/* DONE */}
                <TouchableOpacity
                  onPress={() => {
                    // Temporary date ko final date banao
                    const formattedDate = formatDate(tempIOSDate);

                    setSelectedDate(formattedDate);

                    // Picker close
                    setIosDatePickerVisible(false);

                    // Filter dobara open
                    setTimeout(() => {
                      setFilterVisible(true);
                    }, 300);
                  }}
                >
                  <Text
                    style={{
                      color: COLORS.primary,
                      fontSize: 16,
                      fontWeight: '600',
                    }}
                  >
                    Done
                  </Text>
                </TouchableOpacity>
              </View>

              {/* iOS DATE PICKER */}
              <DateTimePicker
                value={tempIOSDate}
                mode="date"
                display="spinner"
                onValueChange={(event, date) => {
                  // IMPORTANT:
                  // Spinner change par selectedDate change nahi hogi.
                  // Sirf temporary date update hogi.
                  if (date) {
                    setTempIOSDate(date);
                  }
                }}
                style={{
                  width: '100%',
                }}
              />
            </View>
          </View>
        </Modal>
      )}
      <Modal
        visible={filterVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setFilterVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.modalOverlay}
          onPress={() => setFilterVisible(false)}
        >
          <TouchableOpacity activeOpacity={1} style={styles.bottomSheet}>
            <View style={styles.dragLine} />

            <Text style={styles.sheetTitle}>Filter</Text>

            <CommonTextInput
              label="Note Number"
              value={noteNumber}
              onChangeText={setNoteNumber}
              placeholder="Note Number"
            />

            <CommonTextInput
              label="Initiator Name"
              value={initiatorName}
              onChangeText={setInitiatorName}
              placeholder="Initiator Name"
            />

            <View style={{ marginBottom: 18 }}>
              <Text style={styles.label}>Date</Text>

              <TouchableOpacity
                onPress={() => {
                  if (Platform.OS == 'ios') {
                    setFilterVisible(false);
                  }

                  setTimeout(() => {
                    openDatePicker();
                  }, 300);
                }}
                style={[styles.input]}
              >
                <Text style={{ color: '#111' }}>
                  {selectedDate ? selectedDate : 'dd-mm-yyyy'}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.resetBtn}
                onPress={() => {
                  setNoteNumber('');
                  setInitiatorName('');
                  setSelectedDate('');

                  setPendingList(pendingMasterList);

                  setFilterVisible(false);
                }}
              >
                <Text>Reset</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.applyBtn} onPress={applyFilter}>
                <Text style={{ color: '#fff' }}>Apply</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default Dashboard;
