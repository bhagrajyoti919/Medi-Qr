import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';
import UserInfoScreen from '../screens/Profile/UserInfoScreen';
import DoctorInfoScreen from '../screens/Profile/DoctorInfoScreen';
import PatientHistoryScreen from '../screens/Profile/PatientHistoryScreen';
import DiseasePredictorScreen from '../screens/Profile/DiseasePredictorScreen';
import ReportsListScreen from '../screens/Reports/ReportsListScreen';
import ReportDetailScreen from '../screens/Reports/ReportDetailScreen';
import UploadReportScreen from '../screens/Reports/UploadReportScreen';

const Stack = createStackNavigator();

const ProfileStackNavigator = () => (
  <Stack.Navigator screenOptions={{ headerStyle: { elevation: 0, shadowOpacity: 0 }, headerTitleStyle: { fontWeight: '600' } }}>
    <Stack.Screen name="ProfileHome" component={ProfileScreen} options={{ headerShown: false }} />
    <Stack.Screen name="UserInfo" component={UserInfoScreen} options={{ title: 'User Info' }} />
    <Stack.Screen name="DoctorInfo" component={DoctorInfoScreen} options={{ title: 'Doctor Info' }} />
    <Stack.Screen name="PatientHistory" component={PatientHistoryScreen} options={{ title: 'History' }} />
    <Stack.Screen name="DiseasePredictor" component={DiseasePredictorScreen} options={{ title: 'Disease Predictor' }} />
    <Stack.Screen name="Reports" component={ReportsListScreen} options={{ title: 'Medical Reports' }} />
    <Stack.Screen name="ReportDetail" component={ReportDetailScreen} options={{ title: 'Report Detail' }} />
    <Stack.Screen name="UploadReport" component={UploadReportScreen} options={{ title: 'Upload Report' }} />
    <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'Edit Profile' }} />
  </Stack.Navigator>
);

export default ProfileStackNavigator;
