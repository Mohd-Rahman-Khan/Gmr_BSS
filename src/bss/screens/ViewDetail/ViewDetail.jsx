import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { styles } from './styles';

import CommonTextInput from '../../components/CommonTextInput';
import Dropdown from '../../components/Dropdown';
import { getApi, postApi, putApi } from '../../services/apiMethods';
import { ENDPOINTS } from '../../services/endpoints';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BASE_URL } from '../../services/apiClient';
import { COLORS } from '../../constants/colors';

const ViewDetail = ({ route, navigation }) => {
  const requestDetail = route?.params?.requestDetail;
  const [comment, setComment] = useState('');
  const [company, setCompany] = useState('');
  const [costCenter, setCostCenter] = useState('');

  // Change level here
  const [approverList, setApproverList] = useState([]);

  const [currentLevel, setCurrentLevel] = useState(1);
  const [requestDetailData, setRequestDetailData] = useState(null);
  const [companyList, setCompanyList] = useState([]);
  const [approveLoading, setApproveLoading] = useState(false);
  const [userData, setUserdata] = useState('');
  const [canTakeAction, setcanTakeAction] = useState(false);
  const [approverListLoader, setApproverListLoader] = useState(false);

  useEffect(() => {
    if (userData) {
      getUserStatus();
      getRequestDetails();
      getCompanyList();
    }
  }, [userData]);

  useEffect(() => {
    getProfileData();
  }, []);

  const getProfileData = async () => {
    const profile = await AsyncStorage.getItem('userProfile');

    const parsedProfile = JSON.parse(profile);
    console.log('parsedProfile', parsedProfile);
    setUserdata(parsedProfile?.data);
  };

  const getCompanyList = async () => {
    try {
      const response = await getApi(ENDPOINTS.GET_COMPANY_LIST);

      console.log('Company List Response:', response);

      if (response.success) {
        const apiData = response?.data?.data || [];

        const formattedCompanies = apiData.map(item => ({
          label: item?.compName,
          value: item?.id,
        }));

        setCompanyList(formattedCompanies);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getRequestDetails = async () => {
    try {
      const body = {
        bvcCode: requestDetail?.bvc_code,
      };

      const response = await postApi(ENDPOINTS.REQUEST_DETAILS, body);

      console.log('Request Detail Response:', response);
      //console.log('Request Detail Response:', body);

      if (response.success) {
        console.log('Request Detail Response:', response);
        const apiData = response?.data?.[0];
        console.log('------', apiData);

        setRequestDetailData(apiData);
      } else {
        console.log('Request Detail Response:', 'else');
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getUserStatus = async () => {
    setApproverListLoader(true);
    try {
      const endpoint =
        `${ENDPOINTS.GET_USER_STATUS}` +
        `?bvcCode=${requestDetail?.bvc_code}` +
        `&userId=${requestDetail?.initiater_user_id}`;

      const response = await getApi(endpoint);

      console.log('User Status Response:', response);

      if (response.success) {
        const apiData = response?.data?.data;

        const approvers = apiData?.approverInfoList;

        setApproverList(approvers);

        const activeIndex = approvers.findIndex(
          item => item?.status?.toLowerCase() === 'pending',
        );

        setCurrentLevel(
          activeIndex !== -1 ? activeIndex + 1 : approvers.length,
        );

        const pendingApprover = approvers?.find(
          item => item?.status?.toLowerCase() === 'pending',
        );

        // const canTakeAction =
        //   pendingApprover?.userLevel === userData?.userLevel;
        const canTakeAction = userData?.userLevel?.includes(
          pendingApprover?.userLevel,
        );

        // console.log('canTakeAction', userData?.userLevel);
        // console.log('canTakeAction', pendingApprover?.userLevel);
        // console.log('canTakeAction', canTakeAction);
        setcanTakeAction(canTakeAction);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setApproverListLoader(false);
    }
  };

  const handleApprove = async status => {
    let message = status == 'concern' ? 'Return' : status;
    setApproveLoading(true);
    try {
      const body = {
        comment: comment,

        notify: '',

        prNumber: '',

        approvalAttachment: '',

        approvalAttachmentsNames: [],

        companyName: '',

        costCenter: costCenter,

        modifiedOn: '',

        status: status,

        initiaterId: Number(requestDetail?.initiater_user_id),

        appproverId: Number(userData?.userId),

        deptCode: requestDetailData?.dept_code,

        bvcCode: requestDetail?.bvc_code,

        finalApprover: 'No',
      };

      //console.log('Approve Request Body:', body);
      console.log('Approve Request Body:', body);

      const response = await putApi(ENDPOINTS.APPROVE_REQUEST, body);

      console.log('Approve Request Body:', response);

      if (response.success) {
        if (status == 'approved') {
          await createNfaRequest();
        }

        alert(message + ' Successfully');

        // getUserStatus();
        // getRequestDetails();
        navigation.goBack('');
      } else {
        alert(response?.error?.message || 'Something went wrong');
      }
    } catch (error) {
      console.log(error);

      alert('Approval Failed');
    } finally {
      setApproveLoading(false);
    }
  };
  const createNfaRequest = async () => {
    console.log('NFA API Response:', requestDetailData);

    try {
      const token = await AsyncStorage.getItem('token');

      const formData = new FormData();

      formData.append('expenseType', requestDetailData?.expense_type);

      //formData.append('companyCode', requestDetailData?.company_code || '');

      formData.append('budgetType', requestDetailData?.budget_type);

      formData.append('budgetAmount', requestDetailData?.budget_amount);

      formData.append(
        'budgetLineDescription',
        requestDetailData?.budget_line_description,
      );

      // const fromDate = new Date(
      //   requestDetailData?.from_service_period.replace(' ', 'T'),
      // );

      // const toDate = new Date(
      //   requestDetailData?.to_service_period.replace(' ', 'T'),
      // );

      // console.log(fromDate);
      // console.log(toDate);

      // formData.append('fromServicePeriod', fromDate);
      // formData.append('toServicePeriod', toDate);
      formData.append('basicOrderValue', requestDetailData?.basic_order_value);

      formData.append('gst', requestDetailData?.gst);

      formData.append('amount', requestDetailData?.budget_amount);

      formData.append('fullDescription', requestDetailData?.full_description);

      //formData.append('highlights', requestDetailData?.highlights || '');

      // formData.append(
      //   'specificationMadeBy',
      //   requestDetailData?.specification_made_by || '',
      // );

      //formData.append('firstAdditionalInformation', '');

      //formData.append('secondAdditionalInformation', '');

      //formData.append('thirdAdditionalInformation', '');

      formData.append('initiaterId', requestDetailData?.initiater_user_id);

      formData.append('deptCode', requestDetailData?.dept_code);

      formData.append('bvcCode', requestDetailData?.bvc_code);

      console.log('NFA Request Data:', requestDetailData);

      const response = await fetch(`${BASE_URL}${ENDPOINTS.NFA_REQUEST}`, {
        method: 'POST',

        headers: {
          Accept: 'application/json',

          Authorization: `Bearer ${token}`,
        },

        body: formData,
      });

      const data = await response.json();

      console.log('NFA API Response:', data);
      console.log('NFA API Response:', formData);

      return data;
    } catch (error) {
      console.log('NFA API Error:', error);
    }
  };
  const formatDate = dateString => {
    if (!dateString) return 'NA';

    const date = new Date(dateString);

    const day = date.getDate();

    const month = date.getMonth() + 1;

    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Heading */}
      <Text style={styles.heading}>
        Approval Process - {requestDetail?.bvc_code}
      </Text>

      {approverListLoader ? (
        <View>
          <ActivityIndicator color={COLORS.primary} size={'large'} />
        </View>
      ) : (
        <View style={styles.card}>
          {approverList?.length > 0 ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.stepperScroll}
            >
              <View style={styles.stepperContainer}>
                {approverList?.map((item, index) => {
                  const status = item?.status?.toLowerCase();

                  const isCompleted = status === 'approved';

                  const isActive = status === 'pending';

                  return (
                    <View key={index} style={styles.stepCard}>
                      {index !== approverList.length - 1 && (
                        <View
                          style={[
                            styles.connectorLine,

                            isCompleted && styles.activeConnector,
                          ]}
                        />
                      )}

                      <View
                        style={[
                          styles.stepCircle,

                          isCompleted && styles.completedCircle,

                          isActive && styles.activeCircle,
                        ]}
                      >
                        <Text style={styles.circleText}>
                          {isCompleted ? '✓' : index + 1}
                        </Text>
                      </View>

                      <Text
                        style={[
                          styles.stepLevel,
                          isActive && styles.activeLevel,
                        ]}
                      >
                        {item?.userLevel}
                      </Text>

                      <Text numberOfLines={2} style={styles.stepName}>
                        {item?.approverName}
                      </Text>

                      <Text numberOfLines={2} style={styles.stepCompany}>
                        {item?.initiatorCompanyName}
                      </Text>

                      <View
                        style={[
                          styles.statusBadge,

                          isCompleted && styles.completedBadge,

                          isActive && styles.pendingBadge,
                        ]}
                      >
                        <Text style={styles.badgeText}>{item?.status}</Text>
                      </View>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
          ) : (
            <Text
              style={{
                fontSize: 15,
                color: COLORS.textSecondary,
                textAlign: 'center',
                lineHeight: 24,
              }}
            >
              Approver List is not available.
            </Text>
          )}

          {/* Form */}
          {canTakeAction && currentLevel === 1 ? (
            <View style={styles.formContainer}>
              <Dropdown
                label="Company Name"
                placeholder="Select Company"
                value={company}
                onChange={setCompany}
                options={companyList}
              />

              <CommonTextInput
                label="Cost Center"
                placeholder="Enter Cost Center"
                value={costCenter}
                onChangeText={setCostCenter}
              />
              <CommonTextInput
                label="Comment"
                placeholder="Enter Comment"
                value={comment}
                onChangeText={setComment}
                multiline
              />
            </View>
          ) : (
            canTakeAction && (
              <View style={styles.formContainer}>
                <CommonTextInput
                  label="Comment"
                  placeholder="Enter Comment"
                  value={comment}
                  onChangeText={setComment}
                  multiline
                />
              </View>
            )
          )}

          {canTakeAction && (
            <View style={styles.buttonRow}>
              <TouchableOpacity
                disabled={approveLoading}
                style={styles.approveBtn}
                onPress={() => {
                  handleApprove('approved');
                }}
              >
                <Text style={styles.btnText}>
                  {approveLoading ? 'Approving...' : 'Approve'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  handleApprove('rejected');
                }}
                style={styles.rejectBtn}
              >
                <Text style={styles.rejectText}>Reject</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  handleApprove('concern');
                }}
                style={styles.returnBtn}
              >
                <Text style={styles.returnText}>Return</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* Details Card */}
      <View style={styles.detailsCard}>
        <View style={styles.detailsRow}>
          <View style={styles.detailsItem}>
            <Text style={styles.detailsLabel}>Initiator Name:</Text>

            <Text style={styles.detailsValue}>
              {requestDetailData?.initiater_name || 'NA'}
            </Text>
          </View>

          <View style={styles.detailsItem}>
            <Text style={styles.detailsLabel}>Department Name:</Text>

            <Text style={styles.detailsValue}>
              {requestDetailData?.dept_name || 'NA'}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailsGrid}>
          <View style={styles.column}>
            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Nature:</Text>
              <Text style={styles.detailsValue}>
                {requestDetailData?.nature || 'NA'}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Company:</Text>
              <Text style={styles.detailsValue}>
                {requestDetailData?.company_name}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Budget Type:</Text>
              <Text style={styles.detailsValue}>
                {requestDetailData?.budget_type}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Budget Line Description:</Text>

              <Text style={styles.detailsValue}>
                {requestDetailData?.budget_line_description}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>
                Full Description of Goods and Services:
              </Text>

              <Text style={styles.detailsValue}>
                {requestDetailData?.full_description}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Service Period From:</Text>

              <Text style={styles.detailsValue}>
                {formatDate(requestDetailData?.from_service_period)}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Basic Order Value:</Text>

              <Text style={styles.detailsValue}>
                {requestDetailData?.basic_order_value}
              </Text>
            </View>
          </View>

          <View style={styles.column}>
            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Expense Type:</Text>

              <Text style={styles.detailsValue}>
                {requestDetailData?.expense_type}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>
                Budget as per Business Plan:
              </Text>

              <Text style={styles.detailsValue}>
                {requestDetailData?.budget_amount}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>To:</Text>

              <Text style={styles.detailsValue}>
                {formatDate(requestDetailData?.to_service_period)}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>GST:</Text>

              <Text style={styles.detailsValue}>{requestDetailData?.gst}</Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Invoice Term:</Text>
              <Text style={styles.detailsValue}>
                {requestDetailData?.invoice_term}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Dep Name:</Text>

              <Text style={styles.detailsValue}>
                {requestDetailData?.dept_name}
              </Text>
            </View>

            <View style={styles.fieldBox}>
              <Text style={styles.detailsLabel}>Highlights:</Text>

              <Text style={styles.detailsValue}>
                {requestDetailData?.highlights}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default ViewDetail;
