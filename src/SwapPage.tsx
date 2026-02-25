import { 
    Text,
    View,
    StyleSheet,
    ScrollView

} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Footer } from "./Footer";


export function SwapPage({navigation}:any){


    return (
       <SafeAreaView style={s.safe}>
           <ScrollView style={s.scroll}>
        <View> 
            <Text style={{color:"white"}}>
                Namaste anna2
            </Text>

        </View>
        </ScrollView>
        <Footer navigation={navigation} />
        </SafeAreaView>
    )
}


const s=StyleSheet.create({

    safe:{
        flex:1,
        backgroundColor: '#000000',
     
    
      },
      scroll:{
       
        padding: 20,
         backgroundColor: '#000000'
        
        
      },
})