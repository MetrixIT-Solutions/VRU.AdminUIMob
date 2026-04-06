/**
 * Copyright (C) Skillworks IT Solutions - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Oct 2025
 */

import React, {Component} from 'react';
import { Alert, BackHandler, Dimensions, Image, StyleSheet, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import WebView from 'react-native-webview';

const DEVICE_WIDTH = Dimensions.get('window').width;
const webViewUrl = 'https://partners.vreserveu.com/#/';
// const webViewUrl = 'http://192.168.68.89:4817/#/';

const injectedJavaScript = `(function() {
  const accessToken = window.localStorage.getItem('accessToken');
  const screen = window.localStorage.getItem('screen');
  window.ReactNativeWebView.postMessage(JSON.stringify({ accessToken, screen }));
})();`;

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      currUrl: '',
      data: {},
      canGoBack: false,
    };
    this.webViewRef = React.createRef();
  }

  async componentDidMount() {
    const asData = await AsyncStorage.getItem('data');
    const data = asData ? JSON.parse(asData) : '';
    if(data) {
      this.setState({ data, loading: false });
    } else {
      this.setState({ loading: false });
    }
    // BackHandler.addEventListener("hardwareBackPress", this.handleBackButton);
    this.backHandler = BackHandler.addEventListener("hardwareBackPress", this.handleBackButton);
  }

  componentWillUnmount() {
    // BackHandler.removeEventListener("hardwareBackPress", this.handleBackButton);
    if (this.backHandler && this.backHandler.remove) {
      this.backHandler.remove();
    }
  }

  handleBackButton = () => {
    if (this.state.canGoBack && this.state.currUrl !== webViewUrl) {
      this.webViewRef.current.goBack();
      return true;
    } else {
      Alert.alert("Hello User!", "Are you sure, you want to close the app?", [
        {
          text: "Cancel",
          onPress: () => null,
          style: "cancel"
        },
        { text: "YES", onPress: () => BackHandler.exitApp() }
      ]);
      return true;
    }
  }

  onNavigationStateChange = (navState) => {
    this.setState({
      canGoBack: navState.canGoBack,
      currUrl: navState.url
    });
  }

  onMessage = (payload) => {
    const navState = payload.nativeEvent;
    const data = navState && navState.data ? JSON.parse(payload.nativeEvent.data) : {};
    AsyncStorage.setItem('data', JSON.stringify(data));
    this.setState({
      canGoBack: navState.canGoBack,
      currUrl: navState.url,
      data
    });
  }

  render() {
    const { data, loading } = this.state;
    return (
      loading ?
        <LoadingCmpnt />
      : <View style={styles.appView}>
        <WebView
          source={{ uri: data.accessToken ? (data?.screen ? webViewUrl + data.screen : webViewUrl) : webViewUrl}}
          ref={this.webViewRef}
          injectedJavaScript={injectedJavaScript}
          onMessage={this.onMessage}
          renderLoading={LoadingCmpnt}
          startInLoadingState={true}
        />
      </View>
    );
  }
}

const LoadingCmpnt = () => {
  return (
    <View style={styles.splashScreenView}>
      <View style={styles.imageView}>
        <Image source={require('./imgs/vreserveu-logo.png')} style={styles.logo} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appView: {
    flex: 1,
    fontFamily: 'Montserrat-Regular',
    backgroundColor: 'black',
  },
  splashScreenView: {
    flex: 1,
    fontFamily: 'Montserrat-Regular',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  },
  imageView: {
    width: DEVICE_WIDTH / 1.2,
    height: DEVICE_WIDTH / 1.2
  },
  logo: {
    width: null,
    height: null,
    flex: 1,
    resizeMode: 'contain'
  }
});

export default App;
