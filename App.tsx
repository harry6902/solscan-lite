import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { WalletScanner } from "./src/WalletScanner";
import { Footer } from "./src/Footer";
import { SwapPage } from "./src/SwapPage";



const Stack=createNativeStackNavigator();
export default function App() {
 
return (
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="WalletScreen" component={WalletScanner} options={{headerShown: false}} />
    <Stack.Screen name="SwapPage" component={SwapPage} options={{headerShown:false}} />
  </Stack.Navigator>
</NavigationContainer>
   
);
}
