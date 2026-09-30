import AsyncStorage from '@react-native-async-storage/async-storage';

export const BASE_URL = 'http://10.100.3.64:8762/api';
//export const BASE_URL = 'https://10.100.12.108:8762/api';
//export const BASE_URL = 'https://bss.gmrgroup.in/api';

const apiClient = async ({
  endpoint,
  method = 'GET',
  body = null,
  headers = {},
}) => {
  try {
    const token = await AsyncStorage.getItem('token');
    // const token =
    //   'Bearer eyJhbGciOiJIUzUxMiJ9.eyJSb2xlIjoiYXBwcm92ZXIsRGFzaGJvYXJkVXNlcixCU1MiLCJzdWIiOiIwMDA3OTU3MjEiLCJleHAiOjE3Nzg2NTUyODAsImlhdCI6MTc3ODY1MzQ4MH0.o5Yh8JTeSQqBlCFQd0UocJ5rtw5UoMC8t0L4oHfB4sqsSImqefbGQ27ub--cnrOsf1TXhy2RwvKlETQ5tji3DQ';

    const config = {
      method,

      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',

        ...(token && {
          Authorization: `Bearer ${token}`,
        }),

        ...headers,
      },
    };

    if (body) {
      config.body = JSON.stringify(body);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        error: data,
      };
    }
    return {
      success: true,
      status: response.status,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

export default apiClient;
