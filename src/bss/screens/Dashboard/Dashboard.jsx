import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { styles } from './styles';
import { useIsFocused, useNavigation } from '@react-navigation/native';

import { getApi, postApi } from '../../services/apiMethods';
import { ENDPOINTS } from '../../services/endpoints';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Pending');
  const navigation = useNavigation();
  const [requestCount, setRequestCount] = useState();
  const [pendingList, setPendingList] = useState([]);
  const [approvedList, setApprovedList] = useState([]);

  const [rejectedList, setRejectedList] = useState([]);

  const [returnedList, setReturnedList] = useState([]);
  const [userData, setUserdata] = useState('');

  const [loading, setLoading] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      getProfileData();
    }
  }, [isFocused]);

  useEffect(() => {
    if (userData?.userId) {
      getDashboardCount();

      getPendingList();
    }
  }, [userData]);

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

  const getPendingList = async () => {
    try {
      setLoading(true);

      const body = {
        approverId: userData?.userId,
        pageNo: 0,
        pageSize: 1000,
      };

      const response = await postApi(ENDPOINTS.PENDING_LIST, body);
      // console.log('Pending List Response:', body);

      // console.log('Pending List Response:', response);

      if (response.success) {
        const apiData = response?.data?.content || [];

        const formattedData = apiData.map(item => ({
          id: item?.user_nfa_detials_id?.toString(),

          noteNo: item?.bvc_code || 'NA',

          initiator: item?.initiater_name || 'NA',

          date: item?.created_on || 'NA',

          amount: item?.basic_order_value || '0',

          status: item?.status || 'pending',

          fullData: item,
        }));

        setPendingList(formattedData);
      } else {
        setPendingList([]);
        console.log(response.error);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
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

  const getApprovedList = async () => {
    try {
      setLoading(true);

      const body = {
        approverId: userData?.userId,
        pageNo: 0,
        pageSize: 1000,
      };

      const response = await postApi(ENDPOINTS.APPROVED_LIST, body);

      console.log('Approved Response:', response);

      if (response.success) {
        const apiData = response?.data?.content || [];

        const formattedData = apiData.map(item => ({
          id: item?.user_nfa_detials_id?.toString(),

          noteNo: item?.bvc_code || 'NA',

          initiator: item?.initiater_name || 'NA',

          date: item?.created_on || 'NA',

          amount: item?.basic_order_value || '0',

          status: item?.status || 'pending',

          fullData: item,
        }));

        setApprovedList(formattedData);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getRejectedList = async () => {
    try {
      setLoading(true);

      const body = {
        approverId: userData?.userId,
        pageNo: 0,
        pageSize: 1000,
      };

      const response = await postApi(ENDPOINTS.REJECTED_LIST, body);

      console.log('Rejected Response:', response);

      if (response.success) {
        const apiData = response?.data?.content || [];

        const formattedData = apiData.map(item => ({
          id: item?.user_nfa_detials_id?.toString(),

          noteNo: item?.bvc_code || 'NA',

          initiator: item?.initiater_name || 'NA',

          date: item?.created_on || 'NA',

          amount: item?.basic_order_value || '0',

          status: item?.status || 'pending',

          fullData: item,
        }));

        setRejectedList(formattedData);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const getReturnedList = async () => {
    try {
      setLoading(true);

      const body = {
        approverId: userData?.userId,
        pageNo: 0,
        pageSize: 1000,
      };

      const response = await postApi(ENDPOINTS.RETURNED_LIST, body);

      console.log('Returned Response:', response);

      if (response.success) {
        const apiData = response?.data?.content || [];

        const formattedData = apiData.map(item => ({
          id: item?.user_nfa_detials_id?.toString(),

          noteNo: item?.bvc_code || 'NA',

          initiator: item?.initiater_name || 'NA',

          date: item?.created_on || 'NA',

          amount: item?.basic_order_value || '0',

          status: item?.status || 'pending',

          fullData: item,
        }));

        setReturnedList(formattedData);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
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
              onPress={() => {
                setActiveTab(tab.title);

                if (tab.title === 'Pending') {
                  getPendingList();
                }

                if (tab.title === 'Approved') {
                  getApprovedList();
                }

                if (tab.title === 'Rejected') {
                  getRejectedList();
                }

                if (tab.title === 'Return') {
                  getReturnedList();
                }
              }}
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

      {/* List */}
      <FlatList
        style={{ flex: 1 }}
        data={getCurrentData()}
        extraData={activeTab}
        keyExtractor={(item, index) => item?.id || index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          getCurrentData()?.length === 0 && styles.emptyContainer,
        ]}
        ListEmptyComponent={() => (
          <View style={styles.emptyWrapper}>
            <Text style={styles.emptyIcon}>📭</Text>

            <Text style={styles.emptyTitle}>No {activeTab} Requests</Text>

            <Text style={styles.emptySubtitle}>
              There are no {activeTab.toLowerCase()} requests available right
              now.
            </Text>
          </View>
        )}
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
                  : item.status.charAt(0).toUpperCase() + item?.status.slice(1)}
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
    </View>
  );
};

export default Dashboard;
