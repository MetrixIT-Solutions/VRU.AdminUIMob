# VRU Partners - Mobile Wrapper App

V Reserve U Partners - Mobile Wrapper App for V Reserve U Partners Web Application

# Getting Started

Clone an existing Git repository with the following command:

1. cd ../workspace/VRU/Fronted/
2. Clone the repo using following git command: `git clone https://github.com/MetrixIT-Solutions/VRU.AdminUIMob.git`
3. Go to the appropriate directory to start the App: `cd VRU.AdminUIMob`
4. Node Version >=v20.18.0
5. Run `yarn` or `npm install` to install dependencies

Push an existing Git repository with the following command:

```
cd existing_repo
git remote add origin https://github.com/MetrixIT-Solutions/VRU.AdminUIMob.git
git branch -M main
git push -uf origin main
```

## Step 1: Start the Metro Server

First, you will need to start **Metro**, the JavaScript _bundler_ that ships _with_ React Native.
To start Metro, run the following command from the _root_ of your React Native project:

```bash
# using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Start your Application

Let Metro Bundler run in its _own_ terminal. Open a _new_ terminal from the _root_ of your React Native project. Run the following command to start your _Android_ or _iOS_ app:

### For Android

```bash
# using npm
npm run android (or) react-native run-android (or) npx react-native run-android

# OR using Yarn
yarn android
```
Clear Android Runtime:
adb uninstall "com.skillworksit.vrupartners"
adb reverse tcp:8081 tcp:8081
adb reverse tcp:5037 tcp:5037
cd android
./gradlew clean

#### Generate APK:
Generate 'vrupartners-wrapper-app.keystore' file in the path ../VRU.AdminUIMob/android/app using Following command:
keytool -genkey -v -keystore vrupartners-wrapper-app.keystore -alias vrupartners-wrapper-app -keyalg RSA -keysize 2048 -validity 10000

1) npx react-native run-android --mode=release
2) APK Path: android/app/build/outputs/apk/release/app-release.apk

#### Generate Play Store Build:
Generate 'vrupartners-wrapper-app.keystore' file in the path ../VRU.AdminUIMob/android/app using Following command:
keytool -genkey -v -keystore vrupartners-wrapper-app.keystore -alias vrupartners-wrapper-app -keyalg RSA -keysize 2048 -validity 10000

Enter keystore password: swit@VRU2025
Re-enter new password: swit@VRU2025
What is your first and last name?
  [Unknown]:  Ashok Shetty
What is the name of your organizational unit?
  [Unknown]:  Skillworks IT Solutions
What is the name of your organization?
  [Unknown]:  SkillworksIT Solutions Pvt Ltd         
What is the name of your City or Locality?
  [Unknown]:  Hyderabad
What is the name of your State or Province?
  [Unknown]:  Telangana
What is the two-letter country code for this unit?
  [Unknown]:  IN
Is CN=Ashok Shetty, OU=Skillworks IT Solutions, O=SkillworksIT Solutions Pvt Ltd, L=Hyderabad, ST=Telangana, C=IN correct?
  [no]:  Y

Generating 2,048 bit RSA key pair and self-signed certificate (SHA256withRSA) with a validity of 10,000 days
	for: CN=Ashok Shetty, OU=Skillworks IT Solutions, O=SkillworksIT Solutions Pvt Ltd, L=Hyderabad, ST=Telangana, C=IN
[Storing vrupartners-wrapper-app.keystore]


Play Store Build Commands:
1) cd android
2) ./gradlew bundleRelease
3) AAB Path: android/app/build/outputs/bundle/release/app-release.aab

### For iOS

```bash
# using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up _correctly_, you should see your new app running in your _Android Emulator_ or _iOS Simulator_ shortly provided you have set up your emulator/simulator correctly.

This is one way to run your app — you can also run it directly from within Android Studio and Xcode respectively.

# License

#### Copyright (C) Skillworks IT Solutions - All Rights Reserved
#### Unauthorized copying of this file, via any medium is strictly prohibited
#### Proprietary and confidential
#### Written by Skillworks IT <contact@skillworksit.com>, Oct 2025